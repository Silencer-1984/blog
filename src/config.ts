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
  // 关闭主题手写字体：Xiaolai/Excalifont 在 Mac/移动端显示可爱手写风，统一用系统字体
  handwriting: false,
  nav: ['home', 'archive', 'tags', 'about'],
}
