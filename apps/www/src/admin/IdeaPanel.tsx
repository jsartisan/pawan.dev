'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@appsmithorg/kite-ui/components/button';
import { Card } from '@appsmithorg/kite-ui/components/card';
import { Icon } from '@appsmithorg/kite-ui/components/icon';
import { Input } from '@appsmithorg/kite-ui/components/input';
import { Skeleton } from '@appsmithorg/kite-ui/components/skeleton';
import {
  useConfig,
  useDocumentEvents,
  useDocumentInfo,
  useForm,
} from '@payloadcms/ui';
import { LightbulbIcon, SparklesIcon, XIcon } from 'lucide-react';
import type { Block } from 'payload';
import { layoutBlocks } from '@/payload/blocks';
import {
  SECTION_FILL_TIMEOUT_MS,
  blockHasField,
  fetchBrandContext,
  serializeFields,
} from './blockFill';
import {
  OPEN_DRAFT_REQUEST,
  OPEN_DRAFT_RESPONSE,
  PAGE_IDEAS_CONTEXT_REQUEST,
  PAGE_IDEAS_CONTEXT_RESPONSE,
  PAGE_IDEAS_REQUEST,
  PAGE_IDEAS_RESPONSE,
  PAGE_PLAN_REQUEST,
  PAGE_PLAN_RESPONSE,
} from './bridgeProtocol';
import {
  PAGE_TYPES,
  buildSectionBriefs,
  isCreateMode,
  isPagePlan,
  planFieldWrites,
  queueSectionBriefs,
  resetSectionBriefs,
  type PageType,
} from './pageFill';
import {
  collectExistingPages,
  contentCollectionSlugs,
  designSamplePages,
  ideaForDraftGeneration,
  pageSummaries,
  takeSavedIdeaUse,
  useMarkForSavedPage,
  type SavedIdeaUse,
} from './ideaPanelFlow';
import { requestFromParent } from './parentRpc';
import { SECTION_FILL_PENDING_EVENT } from './SectionAutofill';

// "Start from an idea" — the first thing on the Create new Page screen.
//
// The editor picks an idea (one they type, or one Kite suggested for this site)
// and a page type; this panel asks the platform to plan the page, writes the
// title, slug and SEO into the open form, and appends the planned sections.
// Each of those rows is then filled by the one existing filler
// (SectionAutofill), which reads the brief this panel left for it. Nothing is
// written server-side: the editor's own Save creates the page.
//
// It renders only on the create screen, only when the parent says the feature
// is on for this team, and only fills the form inside a draft — on Main it
// offers to open one and reopen this screen there with the same idea.

// Suggesting runs live web research plus two model calls, so it gets a window
// of its own rather than the fill timeout.
const SUGGEST_TIMEOUT_MS = 120_000;

// One existing page goes along as the voice reference. Its whole layout would
// dominate the request, so only the opening sections travel.
const VOICE_SAMPLE_SECTIONS = 6;

const COPY = {
  heading: 'Start from an idea',
  blurb:
    'Kite fills in the title, the sections and the SEO. Change anything you like before you save.',
  mainBlurb:
    'Kite writes new pages inside a draft, so your live site does not change until you merge.',
  ideaLabel: 'What should this page be about?',
  ideaPlaceholder: 'Pricing questions buyers ask before they book a call',
  typeLabel: 'Page type',
  generate: 'Generate page',
  generating: 'Writing the page…',
  suggest: 'Suggest ideas',
  suggesting: 'Looking for ideas…',
  openDraft: 'Open a draft',
  openingDraft: 'Opening a draft…',
  ideasHeading: 'Ideas for this site',
  ideasEmpty: 'No ideas saved yet. Type one above, or ask Kite for a few.',
  dismiss: (title: string) => `Remove "${title}"`,
  ideasFailed: 'Could not load your saved ideas.',
  suggestFailed: 'Kite could not think of any ideas right now. Try again.',
  planFailed: 'Could not plan this page. Try again.',
  draftFailed: 'Could not open a draft. Try again.',
  needIdea: 'Type an idea first, or pick one below.',
  generated:
    'Kite is writing the sections now. Save once you are happy with them. Kite does not add the page to your navigation, so do that in Site Settings.',
} as const;

const TYPE_LABELS: Record<PageType, string> = {
  solution: 'Solution',
  guide: 'Guide',
  faq: 'FAQ',
  custom: 'Custom',
};

// The platform's saved idea, exactly as the page-ideas API stores it.
type PageIdea = {
  id: string;
  title: string;
  page_type: PageType;
  target_questions?: string[];
  rationale?: string | null;
  evidence?: { url: string; title?: string; excerpt?: string }[];
  source?: 'user' | 'suggested';
  status?: 'new' | 'used' | 'dismissed';
  generated_slug?: string | null;
};

type PanelContext = {
  enabled: boolean;
  isDraft: boolean;
  idea: PageIdea | null;
};

type SitePatterns = {
  pages: {
    title: string;
    slug: string;
    sections: { blockType: string; background: string | null }[];
  }[];
  blockTypes: string[];
  collections: string[];
};

type CmsPage = {
  title?: string;
  slug?: string;
  layout?: { blockType?: string; background?: string | null }[];
};

function isIdeaArray(value: unknown): value is PageIdea[] {
  return (
    Array.isArray(value) &&
    value.every(
      (v) =>
        typeof v === 'object' &&
        v !== null &&
        typeof (v as PageIdea).id === 'string' &&
        typeof (v as PageIdea).title === 'string',
    )
  );
}

// What the site already publishes: the pages, the sections each one is built
// from, and the surfaces they sit on. This is the empirical design of the site,
// and the planner copies it rather than inventing a shape of its own.
async function fetchSitePages(): Promise<CmsPage[] | null> {
  // The duplicate and slug guarantees are only as good as this list. One
  // response page is not the site: walk every page up to the backend cap.
  // A failed request is not an empty site — the caller must not plan or
  // suggest from the pages that happened to load first.
  const collected = await collectExistingPages(async (page, limit) => {
    try {
      const res = await fetch(
        `/cms-api/pages?depth=0&limit=${limit}&page=${page}&sort=-updatedAt`,
      );
      if (!res.ok) return null;
      const data = (await res.json()) as {
        docs?: CmsPage[];
        hasNextPage?: boolean;
      };
      // A body with no page list is a failed request, not an empty site.
      if (!Array.isArray(data?.docs)) return null;
      return { docs: data.docs, hasNextPage: data?.hasNextPage };
    } catch {
      return null;
    }
  });
  return collected.ok ? collected.pages : null;
}

export const IdeaPanel = () => {
  const { id } = useDocumentInfo();
  const { addFieldRow, dispatchFields, getDataByPath, setModified } = useForm();
  const { config } = useConfig();

  // Create mode only. On an existing page the form already has its content, and
  // generating over it would replace what the editor came here to edit.
  const isCreate = isCreateMode(id);

  const [context, setContext] = useState<PanelContext | null>(null);
  const [contextSettled, setContextSettled] = useState(false);
  const [ideas, setIdeas] = useState<PageIdea[]>([]);
  const [ideaText, setIdeaText] = useState('');
  const [pageType, setPageType] = useState<PageType>('solution');
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null);
  const [busy, setBusy] = useState<
    'ideas' | 'suggest' | 'plan' | 'draft' | null
  >(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Sections are still being written. The same signal SaveControls holds Save
  // on, so Generate cannot be pressed again while a run is in flight: a second
  // press would reset the briefs out from under the first, append another full
  // set of sections, and rewrite the title, slug and SEO.
  const [fillPending, setFillPending] = useState(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // The idea a generated page came from, held until that page is really saved.
  const pendingUsed = useRef<SavedIdeaUse | null>(null);
  // Payload reports a successful submit here, for a create as well as an
  // update, and it does so before the route transition to the new document —
  // so this panel is still mounted to see its own Save land.
  const { mostRecentUpdate } = useDocumentEvents();
  useEffect(
    function recordTheIdeaOncePageIsSaved() {
      const record = takeSavedIdeaUse(pendingUsed.current, mostRecentUpdate);
      if (!record) return;
      pendingUsed.current = null;
      // Posted synchronously, so it is on its way even though the create view
      // is about to be replaced by the saved page's edit view. Nothing here
      // waits for the answer.
      void requestFromParent(
        PAGE_IDEAS_REQUEST,
        PAGE_IDEAS_RESPONSE,
        record,
        SECTION_FILL_TIMEOUT_MS,
      );
    },
    [mostRecentUpdate],
  );

  useEffect(function followSectionFills() {
    const onFillPending = (event: Event) => {
      setFillPending((event as CustomEvent<boolean>).detail);
    };
    window.addEventListener(SECTION_FILL_PENDING_EVENT, onFillPending);
    return () =>
      window.removeEventListener(SECTION_FILL_PENDING_EVENT, onFillPending);
  }, []);

  // The briefs are module state, so an abandoned run outlives this form:
  // generate, leave without saving, come back to Create, add a section by hand,
  // and it would be written from the abandoned page. They belong to the form
  // that queued them and go with it.
  useEffect(
    function dropBriefsWithTheForm() {
      if (!isCreate) return;
      return () => resetSectionBriefs();
    },
    [isCreate],
  );

  const blockSchemas = useMemo(
    () =>
      (layoutBlocks as Block[]).map((block) => ({
        blockType: block.slug,
        fields: serializeFields(block.fields),
      })),
    [],
  );

  // Exactly what this build can render. A plan naming anything else is refused
  // outright rather than appended as a row nothing will ever fill.
  const knownBlockTypes = useMemo(
    () => new Set((layoutBlocks as Block[]).map((block) => block.slug)),
    [],
  );

  // Content types this site actually has. A block that lists a collection
  // cannot be planned onto a site without one, so the planner is told which
  // exist — and told nothing where there are none, which is the gate it reads.
  const collections = useMemo(
    () => contentCollectionSlugs(config.collections),
    [config.collections],
  );

  const loadIdeas = useCallback(async () => {
    const reply = await requestFromParent(
      PAGE_IDEAS_REQUEST,
      PAGE_IDEAS_RESPONSE,
      { op: 'list' },
      SECTION_FILL_TIMEOUT_MS,
    );
    if (!mounted.current) return;
    if (!reply || reply.error || !isIdeaArray(reply.ideas)) {
      setError(COPY.ideasFailed);
      return;
    }
    setIdeas(reply.ideas);
  }, []);

  // One context request on mount: the flag, Main vs draft, and the idea a
  // draft hop carried over.
  useEffect(
    function loadPanelContext() {
      if (!isCreate) return;
      let cancelled = false;
      void (async () => {
        const reply = await requestFromParent(
          PAGE_IDEAS_CONTEXT_REQUEST,
          PAGE_IDEAS_CONTEXT_RESPONSE,
          {},
          SECTION_FILL_TIMEOUT_MS,
        );
        if (cancelled || !mounted.current) return;
        setContextSettled(true);
        // No answer at all (a standalone admin tab, a content tab that went
        // away): there is no platform to generate through, so the panel stays
        // out of the way rather than offering a button that cannot work.
        if (!reply || reply.error || reply.enabled !== true) return;
        const carried = (reply.idea ?? null) as PageIdea | null;
        setContext({
          enabled: true,
          isDraft: reply.isDraft === true,
          idea: carried,
        });
        if (carried) {
          setIdeaText(carried.title);
          setSelectedIdeaId(carried.id);
          if (carried.page_type) setPageType(carried.page_type);
        }
        setBusy('ideas');
        await loadIdeas();
        if (mounted.current) setBusy(null);
      })();
      return () => {
        cancelled = true;
      };
    },
    [isCreate, loadIdeas],
  );

  const collectSiteContext = useCallback(async () => {
    const [brandContext, pages] = await Promise.all([
      fetchBrandContext(),
      fetchSitePages(),
    ]);
    // A hole in the list is not a short site. Suggest and plan both refuse
    // to go out without every page the cap allows.
    if (!pages) return null;
    // Titles and slugs for every page. Section shape is a design sample of
    // the newest pages — the prompt trims that itself, and it is not what
    // duplicate detection compares against.
    const existingPages = pageSummaries(pages);
    const sampled = designSamplePages(pages);
    const sitePatterns: SitePatterns = {
      pages: sampled
        .filter((page) => typeof page.slug === 'string')
        .map((page) => ({
          title: page.title ?? '',
          slug: page.slug as string,
          sections: (page.layout ?? [])
            .filter((section) => typeof section.blockType === 'string')
            .map((section) => ({
              blockType: section.blockType as string,
              background: section.background ?? null,
            })),
        })),
      blockTypes: (layoutBlocks as Block[]).map((block) => block.slug),
      collections,
    };
    // The richest existing page is the voice reference: the more sections it
    // has, the more of the site's own writing the planner gets to read.
    const richest = sampled.reduce<CmsPage | null>(
      (best, page) =>
        (page.layout?.length ?? 0) > (best?.layout?.length ?? 0) ? page : best,
      null,
    );
    const pageSample = richest?.layout?.length
      ? {
          title: richest.title ?? '',
          layout: richest.layout.slice(0, VOICE_SAMPLE_SECTIONS),
        }
      : undefined;
    return { brandContext, existingPages, sitePatterns, pageSample };
  }, [collections]);

  // The list is not the only place the chosen idea can come from: after a draft
  // hop the context reply carried it, and if the list then failed to load the
  // plan would go out with no `idea_id` and no evidence, and nothing would ever
  // be marked used.
  const chosenIdea =
    ideas.find((idea) => idea.id === selectedIdeaId) ??
    (context?.idea && context.idea.id === selectedIdeaId ? context.idea : null);
  const ideaTitle = ideaText.trim() || chosenIdea?.title || '';

  /** Persist a typed idea so it has an id before it is used or carried. */
  const persistTypedIdea = useCallback(async (): Promise<PageIdea | null> => {
    const reply = await requestFromParent(
      PAGE_IDEAS_REQUEST,
      PAGE_IDEAS_RESPONSE,
      { op: 'create', title: ideaTitle, pageType },
      SECTION_FILL_TIMEOUT_MS,
    );
    if (!reply || reply.error || !isIdeaArray(reply.ideas)) return null;
    setIdeas(reply.ideas);
    // The platform names the row it just saved. Two ideas can share a title, so
    // matching on one would sometimes carry the wrong idea into the draft.
    const createdId =
      typeof reply.createdId === 'string' ? reply.createdId : null;
    return (
      (createdId
        ? reply.ideas.find((idea) => idea.id === createdId)
        : undefined) ??
      reply.ideas.find((idea) => idea.title === ideaTitle) ??
      null
    );
  }, [ideaTitle, pageType]);

  const handleSuggest = useCallback(async () => {
    setError(null);
    setNotice(null);
    setBusy('suggest');
    try {
      const site = await collectSiteContext();
      if (!mounted.current) return;
      if (!site) {
        setError(COPY.suggestFailed);
        return;
      }
      const { brandContext, existingPages, sitePatterns } = site;
      const reply = await requestFromParent(
        PAGE_IDEAS_REQUEST,
        PAGE_IDEAS_RESPONSE,
        { op: 'suggest', existingPages, brandContext, sitePatterns },
        SUGGEST_TIMEOUT_MS,
      );
      if (!mounted.current) return;
      if (!reply || reply.error || !isIdeaArray(reply.ideas)) {
        setError(COPY.suggestFailed);
        return;
      }
      setIdeas(reply.ideas);
    } finally {
      if (mounted.current) setBusy(null);
    }
  }, [collectSiteContext]);

  const handleDismiss = useCallback(async (ideaId: string) => {
    // Take it off the list first: the row the editor clicked away should go
    // away, and the platform is the record either way.
    setIdeas((current) => current.filter((idea) => idea.id !== ideaId));
    setSelectedIdeaId((current) => (current === ideaId ? null : current));
    const reply = await requestFromParent(
      PAGE_IDEAS_REQUEST,
      PAGE_IDEAS_RESPONSE,
      { op: 'dismiss', ideaId },
      SECTION_FILL_TIMEOUT_MS,
    );
    if (!mounted.current) return;
    if (reply && !reply.error && isIdeaArray(reply.ideas))
      setIdeas(reply.ideas);
  }, []);

  const handleOpenDraft = useCallback(async () => {
    setError(null);
    if (!ideaTitle) {
      setError(COPY.needIdea);
      return;
    }
    setBusy('draft');
    try {
      const idea = chosenIdea ?? (await persistTypedIdea());
      if (!mounted.current) return;
      if (!idea) {
        setError(COPY.draftFailed);
        return;
      }
      const reply = await requestFromParent(
        OPEN_DRAFT_REQUEST,
        OPEN_DRAFT_RESPONSE,
        { title: idea.title, ideaId: idea.id },
        SECTION_FILL_TIMEOUT_MS,
      );
      if (!mounted.current) return;
      // The platform navigates on success, which tears this admin down. Only a
      // failure is ever seen here.
      if (!reply || reply.error) setError(COPY.draftFailed);
    } finally {
      if (mounted.current) setBusy(null);
    }
  }, [chosenIdea, ideaTitle, persistTypedIdea]);

  const handleGenerate = useCallback(async () => {
    setError(null);
    setNotice(null);
    if (!ideaTitle) {
      setError(COPY.needIdea);
      return;
    }
    setBusy('plan');
    // Hold Save for the planning window too. The section fills raise it again
    // as they start, so the success path deliberately does not lower it here.
    window.dispatchEvent(
      new CustomEvent(SECTION_FILL_PENDING_EVENT, { detail: true }),
    );
    const release = () =>
      window.dispatchEvent(
        new CustomEvent(SECTION_FILL_PENDING_EVENT, { detail: false }),
      );
    try {
      // A title typed into this draft has no id yet. Save it before planning
      // so the plan and the post-save used mark share the row create returned.
      // Pages are collected alongside that write; neither depends on the other.
      const [site, generation] = await Promise.all([
        collectSiteContext(),
        ideaForDraftGeneration(chosenIdea, persistTypedIdea),
      ]);
      if (!mounted.current) {
        release();
        return;
      }
      if (!generation || !site) {
        setError(COPY.planFailed);
        release();
        return;
      }
      if (!chosenIdea) setSelectedIdeaId(generation.ideaId);
      const { brandContext, existingPages, sitePatterns, pageSample } = site;
      const reply = await requestFromParent(
        PAGE_PLAN_REQUEST,
        PAGE_PLAN_RESPONSE,
        {
          ideaId: generation.ideaId,
          idea: ideaTitle,
          pageType,
          blockSchemas,
          existingPages,
          brandContext,
          sitePatterns,
          ...(pageSample ? { pageSample } : {}),
        },
        SECTION_FILL_TIMEOUT_MS,
      );
      // Nothing was appended on either of these paths, so the latch has to come
      // back off here: no fill will arrive to take it over.
      if (!mounted.current) {
        release();
        return;
      }
      if (!reply || reply.error || !isPagePlan(reply.plan, knownBlockTypes)) {
        setError(COPY.planFailed);
        release();
        return;
      }
      const plan = reply.plan;

      for (const write of planFieldWrites(plan)) {
        dispatchFields({
          type: 'UPDATE',
          path: write.path,
          value: write.value,
        });
      }

      const blockFor = (blockType: string) =>
        (layoutBlocks as Block[]).find((block) => block.slug === blockType);

      // Only the sections this build can actually render, resolved once so the
      // briefs and the rows stay in lockstep: a brief queued for a section that
      // was never appended would be claimed by the next row instead, and every
      // section after it would lose its own. `isPagePlan` already refuses an
      // unregistered block, so in practice nothing is dropped here — but if
      // anything were, a page with no sections is a failure, not a success.
      const sections = plan.sections.filter((section) =>
        blockFor(section.block_type),
      );
      if (sections.length === 0) {
        setError(COPY.planFailed);
        release();
        return;
      }

      // Every brief is stored BEFORE the first row is appended: the filler
      // reacts to the rows arriving, and a row that lands ahead of its brief
      // would be written without one.
      resetSectionBriefs();
      queueSectionBriefs(
        buildSectionBriefs({ ...plan, sections }, ideaTitle, {
          evidence: generation.evidence,
          supportsBackground: (blockType) => {
            const def = blockFor(blockType);
            return Boolean(def && blockHasField(def, 'background'));
          },
        }),
      );

      const start = ((getDataByPath('layout') as unknown[]) ?? []).length;
      sections.forEach((section, index) => {
        const rowIndex = start + index;
        addFieldRow({
          path: 'layout',
          schemaPath: 'layout',
          rowIndex,
          blockType: section.block_type,
        });
        // The plan owns the page's light/dark rhythm, so the surface is written
        // here rather than left to each section's own fill.
        const def = blockFor(section.block_type);
        if (section.background && def && blockHasField(def, 'background')) {
          dispatchFields({
            type: 'UPDATE',
            path: `layout.${rowIndex}.background`,
            value: section.background,
          });
        }
      });
      setModified(true);
      setNotice(COPY.generated);

      // Marked used only once the editor's Save actually creates the page —
      // Save is the approval in this flow, and an abandoned form must leave the
      // idea on the list rather than point it at a page that never existed.
      pendingUsed.current = useMarkForSavedPage(generation, plan.slug);
    } catch {
      setError(COPY.planFailed);
      release();
    } finally {
      if (mounted.current) setBusy(null);
    }
  }, [
    addFieldRow,
    blockSchemas,
    chosenIdea,
    collectSiteContext,
    dispatchFields,
    knownBlockTypes,
    getDataByPath,
    ideaTitle,
    pageType,
    persistTypedIdea,
    setModified,
  ]);

  if (!isCreate) return null;
  // Nothing at all until the parent has answered — and nothing ever if it said
  // the feature is off here.
  if (!contextSettled) return null;
  if (!context) return null;

  // A run is not over when the plan lands: the sections are still being
  // written, and Generate stays shut until the last one is in.
  const isGenerating = busy === 'plan' || fillPending;
  const isWorking = busy !== null || fillPending;

  return (
    <Card className="mb-3 gap-4 py-5">
      <div className="flex flex-col gap-4 px-5">
        <header className="flex flex-col gap-1.5">
          <span className="text-fg-normal inline-flex items-center gap-2.5 text-base font-semibold">
            <Icon icon={SparklesIcon} size="md" aria-hidden />
            {COPY.heading}
          </span>
          <p className="text-fg-subtle text-sm">
            {context.isDraft ? COPY.blurb : COPY.mainBlurb}
          </p>
        </header>

        <div className="flex flex-col gap-2">
          <label
            className="text-fg-normal text-sm font-medium"
            htmlFor="kite-page-idea"
          >
            {COPY.ideaLabel}
          </label>
          <Input
            id="kite-page-idea"
            value={ideaText}
            disabled={isWorking}
            placeholder={COPY.ideaPlaceholder}
            onChange={(event) => {
              setIdeaText(event.target.value);
              setSelectedIdeaId(null);
            }}
          />
        </div>

        <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
          <legend className="text-fg-normal p-0 text-sm font-medium">
            {COPY.typeLabel}
          </legend>
          <div className="flex flex-wrap gap-2">
            {PAGE_TYPES.map((type) => (
              <Button
                key={type}
                type="button"
                size="sm"
                variant="toggle"
                pressed={type === pageType}
                aria-pressed={type === pageType}
                disabled={isWorking}
                onClick={() => setPageType(type)}
              >
                {TYPE_LABELS[type]}
              </Button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center gap-2">
          {context.isDraft ? (
            <Button
              type="button"
              size="sm"
              disabled={isWorking}
              isPending={isGenerating}
              onClick={() => void handleGenerate()}
            >
              {isGenerating ? COPY.generating : COPY.generate}
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              disabled={isWorking}
              isPending={busy === 'draft'}
              onClick={() => void handleOpenDraft()}
            >
              {busy === 'draft' ? COPY.openingDraft : COPY.openDraft}
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            variant="outline"
            icon={LightbulbIcon}
            disabled={isWorking}
            isPending={busy === 'suggest'}
            onClick={() => void handleSuggest()}
          >
            {busy === 'suggest' ? COPY.suggesting : COPY.suggest}
          </Button>
        </div>

        {error && (
          <p className="text-fg-negative text-sm" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="text-fg-subtle text-sm" role="status">
            {notice}
          </p>
        )}

        <section className="flex flex-col gap-2">
          <h3 className="text-fg-normal m-0 text-sm font-medium">
            {COPY.ideasHeading}
          </h3>
          {busy === 'ideas' || busy === 'suggest' ? (
            <div className="flex flex-col gap-2">
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
              <Skeleton className="h-10" />
            </div>
          ) : ideas.length === 0 ? (
            <p className="text-fg-subtle text-sm">{COPY.ideasEmpty}</p>
          ) : (
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {ideas.map((idea) => (
                <li key={idea.id}>
                  <div
                    className={`border-bd-neutral-subtle flex items-center gap-3 rounded-md border px-3 py-2 ${
                      idea.id === selectedIdeaId ? 'bg-bg-neutral-active' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="flex min-w-0 flex-1 cursor-pointer flex-col items-start gap-0.5 border-0 bg-transparent p-0 text-left"
                      aria-pressed={idea.id === selectedIdeaId}
                      disabled={isWorking}
                      onClick={() => {
                        setSelectedIdeaId(idea.id);
                        setIdeaText(idea.title);
                        if (idea.page_type) setPageType(idea.page_type);
                      }}
                    >
                      <span className="text-fg-normal truncate text-sm font-medium">
                        {idea.title}
                      </span>
                      {idea.rationale && (
                        <span className="text-fg-subtle line-clamp-2 text-xs">
                          {idea.rationale}
                        </span>
                      )}
                    </button>
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="ghost"
                      aria-label={COPY.dismiss(idea.title)}
                      disabled={isWorking}
                      onClick={() => void handleDismiss(idea.id)}
                    >
                      <Icon icon={XIcon} size="sm" aria-hidden />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Card>
  );
};
