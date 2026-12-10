import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://silencer-1984.github.io/blog/",
    title: "金融笔记",
    description: "关于金融学、阅读与经验的个人笔记。",
    author: "Silencer",
    profile: "https://github.com/Silencer-1984",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 8,
    perIndex: 8,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: false,
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/Silencer-1984" },
  ],
  shareLinks: [],
});
