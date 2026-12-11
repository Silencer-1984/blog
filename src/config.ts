export const config = {
  defaultLocale: 'zh',
  locales: ['zh'],
  title: '金融笔记',
  description: {
    default: '关于金融学、阅读与经验的个人笔记。',
    zh: '关于金融学、阅读与经验的个人笔记。',
  },
  favicon: [
    { href: '/blog/favicon.svg', type: 'image/svg+xml' },
    { href: '/blog/favicon.ico' },
  ],

  url: 'https://silencer-1984.github.io',
  author: 'Silencer',
  blog: {
    // A positive integer, or 'all' to show every post.
    perPage: 8,
  } satisfies { perPage: number | 'all' },
  // Excalifont for Latin. Xiaolai, slightly larger, for other scripts.
  handwriting: true,
  nav: ['home', 'archive', 'tags', 'about'],
}
