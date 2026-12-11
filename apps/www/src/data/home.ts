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
  projectsHeading: 'Projects',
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
  ] satisfies Project[],
};
