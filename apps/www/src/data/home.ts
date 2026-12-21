// Homepage content. Text, links and project cards are authored here and
// rendered by `components/PortfolioHome.tsx`.

export type TextSegment = {
  text: string;
  /** Renders the text inside <em>. */
  emphasis?: boolean;
  /** Renders the text as a link. */
  href?: string;
  /** Opens the link in a new tab. */
  external?: boolean;
};

export type Project = {
  title: string;
  description: string;
  href: string;
  iconUrl: string;
};

export type Experience = {
  role: string;
  company: string;
  /** Company website, opened in a new tab. */
  href?: string;
  period: string;
  description: string;
};

export const home = {
  phoneticName: 'puh · vuhn ku · maar',
  audioUrl: '/sounds/pawan.mp3',
  name: 'पवन कुमार',
  introduction: [
    {
      text: "I'm a frontend developer who loves building for the web. I care about the ",
    },
    { text: 'little details', emphasis: true },
    {
      text: ' that make interfaces feel right — smooth interactions, thoughtful motion, and clean code.',
    },
  ] satisfies TextSegment[],
  contact: [
    { text: 'You can reach me at ' },
    {
      text: '@pawankumar2901',
      href: 'https://x.com/pawankumar2901',
      external: true,
    },
    { text: ' and via ' },
    { text: 'email', href: 'mailto:pawankumar2901@gmail.com' },
    { text: ' or see my code on ' },
    { text: 'GitHub', href: 'https://github.com/jsartisan', external: true },
    { text: '.' },
  ] satisfies TextSegment[],
  experienceHeading: 'Experience',
  experience: [
    {
      role: 'Founding Engineer',
      company: 'Kite, by Appsmith',
      href: 'https://kite.ai',
      period: '2025 — Now',
      description:
        'Building an AI marketing agent: onboarding, the agent chat, Slack approvals, Stripe billing and the free tools growth funnel.',
    },
    {
      role: 'Senior Software Engineer',
      company: 'Appsmith',
      href: 'https://www.appsmith.com',
      period: '2020 — 2025',
      description:
        'Built app theming, enterprise branding, the design system, 30+ widgets for the Anvil layout engine and the frontend for Appsmith AI agents.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Heeko',
      period: '2018 — 2020',
      description:
        'Shipped ecommerce sites and portals for Italic, Notpot and Dashing Group with React, Next.js, GraphQL and Shopify.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Squareboat',
      href: 'https://squareboat.com',
      period: '2015 — 2018',
      description:
        'Built Hackr.io end to end, from the web app to its React Native apps, plus Laravel and React Native apps for clients.',
    },
    {
      role: 'Web Developer',
      company: 'Repindia',
      period: '2014 — 2015',
      description:
        'Where it started: WordPress and hand-written HTML, CSS and JavaScript sites.',
    },
  ] satisfies Experience[],
  projectsHeading: 'Projects',
  writingHeading: 'Writing',
  projects: [
    {
      title: 'Magnus UI',
      description: 'Open source utility-first UI library for React Native.',
      href: 'https://magnus-ui.pawan.dev',
      iconUrl: '/magnus-ui.svg',
    },
    {
      title: 'Taki UI',
      description: 'A UI library similar to shadcn, built with react-aria.',
      href: 'https://taki-ui.pawan.dev',
      iconUrl: '/taki-ui.svg',
    },
    {
      title: 'Frontend Challenges',
      description:
        'A site for frontend interview challenges, built with Next.js.',
      href: 'https://frontend-challenges.pawan.dev',
      iconUrl: '/frontend-challenges.svg',
    },
    {
      title: 'Pokketsync',
      description:
        'A desktop app that syncs one retro game library to all your handhelds.',
      href: 'https://github.com/jsartisan/pokketsync',
      iconUrl: '/pokketsync.svg',
    },
  ] satisfies Project[],
};
