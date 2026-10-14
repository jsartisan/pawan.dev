// Contract for the panel decisions that do not touch the form:
//   - the existing-page list the plan and suggestion steps compare against
//     is the whole site, up to the backend cap, not the first response page;
//   - a title typed inside an already-open draft is saved before it is
//     planned, and the id that create returned is the one marked used;
//   - the collections sent to the planner are the site's own content types.
//     Payload registers its bookkeeping collections on every site and the
//     client config strips the `admin.hidden` flag that marks them, so a
//     filter that only knows `users` and `pages` reports four content types
//     on a site that has none — and "has collections" is exactly the gate the
//     planner uses to decide a collection-backed block is buildable.
//
// The template ships no unit-test runner, so this is a self-contained tsx
// script (run in CI by nextjs-template-code-quality.yml). Exits non-zero on
// any failure.
//
// Run locally: pnpm exec tsx src/admin/ideaPanelFlow.test.ts

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  DESIGN_SAMPLE_PAGE_LIMIT,
  EXISTING_PAGE_CAP,
  NON_CONTENT_COLLECTIONS,
  PAGE_FETCH_PAGE_SIZE,
  collectExistingPages,
  contentCollectionSlugs,
  designSamplePages,
  ideaForDraftGeneration,
  pageSummaries,
  takeSavedIdeaUse,
  useMarkForSavedPage,
  type ExistingPagesResult,
  type PageBatch,
} from './ideaPanelFlow';

let failures = 0;

function check(name: string, ok: boolean, detail = ''): void {
  if (ok) {
    console.log(`  ok  ${name}`);
  } else {
    failures++;
    console.error(`  FAIL ${name}${detail ? `\n        ${detail}` : ''}`);
  }
}

type Page = { title: string; slug: string };

function listedPages<T>(result: ExistingPagesResult<T>): T[] | null {
  return result.ok ? result.pages : null;
}

function pages(from: number, count: number): Page[] {
  return Array.from({ length: count }, (_, index) => {
    const n = from + index;
    return { title: `Page ${n}`, slug: `page-${n}` };
  });
}

// --- A duplicate past the first response page ------------------------------
{
  console.log('pages past the first response page still count');
  const first = pages(0, PAGE_FETCH_PAGE_SIZE);
  const duplicate: Page = { title: 'Pricing FAQ', slug: 'pricing-faq' };
  const fetchPage = async (page: number): Promise<PageBatch<Page> | null> => {
    if (page === 1) return { docs: first, hasNextPage: true };
    if (page === 2) return { docs: [duplicate], hasNextPage: false };
    return { docs: [], hasNextPage: false };
  };

  const collected = listedPages(await collectExistingPages(fetchPage));
  const summaries = pageSummaries(collected ?? []);
  const sample = designSamplePages(collected ?? []);

  check(
    'the walk continues past the first page',
    collected !== null && collected.length === PAGE_FETCH_PAGE_SIZE + 1,
  );
  check(
    'a slug on the second page is in the list the plan compares against',
    summaries.some((page) => page.slug === 'pricing-faq'),
  );
  check(
    'the design sample stays the newest page of pages',
    sample.length === DESIGN_SAMPLE_PAGE_LIMIT &&
      !sample.some((page) => page.slug === 'pricing-faq'),
  );
}

// --- The backend cap, not an unbounded walk --------------------------------
{
  console.log('\nthe list stops at the backend cap');
  const fetchPage = async (page: number): Promise<PageBatch<Page>> => ({
    docs: pages((page - 1) * PAGE_FETCH_PAGE_SIZE, PAGE_FETCH_PAGE_SIZE),
    hasNextPage: true,
  });
  const collected = listedPages(await collectExistingPages(fetchPage));
  check(
    'five hundred pages, and no more',
    collected !== null && collected.length === EXISTING_PAGE_CAP,
  );
  check(
    'the page just past the cap is not sent',
    collected !== null &&
      !pageSummaries(collected).some((page) => page.slug === 'page-500'),
  );
}

// --- A failed page is not the end of the site ------------------------------
{
  console.log('\na failed later page is not sent as a complete list');
  const first = pages(0, PAGE_FETCH_PAGE_SIZE);
  const fetchPage = async (page: number): Promise<PageBatch<Page> | null> => {
    if (page === 1) return { docs: first, hasNextPage: true };
    return null;
  };
  const failed = await collectExistingPages(fetchPage);
  const sent = listedPages(failed);
  check(
    'page one succeeding and page two failing is a failure',
    failed.ok === false,
  );
  check(
    'the prefix loaded before the failure is not available to send',
    sent === null,
  );

  const exhausted = listedPages(
    await collectExistingPages(async () => ({ docs: [], hasNextPage: false })),
  );
  check(
    'an empty successful page is the whole site',
    exhausted !== null && exhausted.length === 0,
  );
}

// --- A typed idea in an open draft -----------------------------------------
{
  console.log('\na typed idea is saved before it is planned');
  const created = {
    id: 'idea-typed',
    evidence: [
      {
        url: 'https://example.com/onboarding',
        excerpt: 'Setup is the objection',
      },
    ],
  };
  let persisted = 0;
  const generation = await ideaForDraftGeneration(null, async () => {
    persisted += 1;
    return created;
  });
  check('create runs when nothing is selected', persisted === 1);
  check(
    'the plan carries the id create returned',
    generation?.ideaId === 'idea-typed',
  );
  check(
    'the plan carries that idea’s evidence',
    generation?.evidence.length === 1 &&
      generation.evidence[0].url === 'https://example.com/onboarding',
  );
  // Save is the approval. The request it posts is produced by the same
  // function the panel stores, so the id create returned is the one used.
  const plannedSlug = 'how-onboarding-works';
  const useRequest = generation
    ? useMarkForSavedPage(generation, plannedSlug)
    : null;
  const posted = takeSavedIdeaUse(useRequest, {
    entitySlug: 'pages',
    operation: 'create',
  });
  check(
    'an update of some other document does not post the mark',
    takeSavedIdeaUse(useRequest, {
      entitySlug: 'pages',
      operation: 'update',
    }) === null,
  );
  check(
    'save posts use for the id create returned and the slug the plan produced',
    posted?.op === 'use' &&
      posted.ideaId === created.id &&
      posted.generatedSlug === plannedSlug,
  );

  let createdAgain = 0;
  const selected = await ideaForDraftGeneration(
    { id: 'idea-saved', evidence: [] },
    async () => {
      createdAgain += 1;
      return null;
    },
  );
  const selectedUse = selected
    ? useMarkForSavedPage(selected, 'already-saved')
    : null;
  check('a selected idea is not created again', createdAgain === 0);
  check(
    'the selected id is the one that is planned',
    selected?.ideaId === 'idea-saved',
  );
  check(
    'save marks the selected idea used, not a new row',
    selectedUse?.op === 'use' &&
      selectedUse.ideaId === 'idea-saved' &&
      selectedUse.generatedSlug === 'already-saved',
  );

  const missing = await ideaForDraftGeneration(null, async () => null);
  check(
    'a typed idea that could not be saved is not planned',
    missing === null,
  );
}

// The mark above is the panel's generate and save path. Rebuilding the
// request in the component, or pointing it at the selected idea, leaves
// that path and this check fails.
{
  console.log('\nthe panel posts the mark those functions produce');
  const panel = readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), 'IdeaPanel.tsx'),
    'utf8',
  );
  const generateAt = panel.indexOf('const handleGenerate');
  const saveAt = panel.indexOf('function recordTheIdeaOncePageIsSaved');
  const generate = panel.slice(
    generateAt,
    panel.indexOf('if (!isCreate) return null'),
  );
  const save = panel.slice(
    saveAt,
    panel.indexOf('function followSectionFills'),
  );
  check(
    'generate stores the mark for the planned idea',
    generate.includes('useMarkForSavedPage(generation, plan.slug)'),
  );
  check(
    'generate does not mark the selected idea',
    !generate.includes('chosenIdea.id'),
  );
  check(
    'save posts the stored mark and does not rebuild it',
    save.includes('takeSavedIdeaUse(pendingUsed.current, mostRecentUpdate)') &&
      save.includes('record,'),
  );
}

// --- The collections the planner is told about ------------------------------
{
  console.log('\nthe site\u2019s content types, out of everything registered');
  // What `useConfig().config.collections` holds on a Kite site that authored
  // two collections of its own: Payload's bookkeeping and the admin's
  // furniture come with the config, and carry no flag in the browser to tell
  // them apart (`admin.hidden` is server-only).
  const registered = [
    { slug: 'pages' },
    { slug: 'users' },
    { slug: 'posts' },
    { slug: 'payload-kv' },
    { slug: 'payload-locked-documents' },
    { slug: 'payload-preferences' },
    { slug: 'payload-migrations' },
    { slug: 'case-studies' },
  ];
  check(
    'only the collections the site authored reach the planner',
    JSON.stringify(contentCollectionSlugs(registered)) ===
      JSON.stringify(['posts', 'case-studies']),
    JSON.stringify(contentCollectionSlugs(registered)),
  );
  check(
    'a site with no content collections reports none',
    contentCollectionSlugs(
      registered.filter((c) => NON_CONTENT_COLLECTIONS.includes(c.slug)),
    ).length === 0,
  );
  check(
    'and so does a config the admin has not handed over yet',
    contentCollectionSlugs(undefined).length === 0,
  );

  const panel = readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), 'IdeaPanel.tsx'),
    'utf8',
  );
  check(
    'the panel builds its list here rather than filtering the config itself',
    panel.includes('contentCollectionSlugs(config.collections)') &&
      !panel.includes("slug !== 'users'"),
  );
}

if (failures > 0) {
  console.error(`\n${failures} failure(s)`);
  process.exit(1);
}
console.log('\nall checks passed');
