## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## 中文内容写作规范

适用于 `src/content/` 下的文章与讨论稿。参考范文：`src/content/blog/zh/为什么经济涨了十几倍，A股却几乎原地不动.md`。目标是"人写的文章"，不是模型输出的大纲。

### 小标题

- **标题是这一节内容的概括，不是这一节里的某句话。** 不要直接把段落里的结论句、数据句、解释句搬上来当标题。
  - 反例：`从 3842 到 3455，它一直在买`（数据叙事句，属于正文）
  - 正例：`国家队的进场是一个缓慢的过程`（概括这一节在讲什么）
  - 反例：`涨不动，是因为它不负责拉`（口语因果句）
  - 正例：`国家队真正的作用`
- 标题要有概括力，能让人只看标题就知道这一节的主题；落到具体数字、具体动作、具体因果的句子，是正文，不是标题。
- 用名词短语或短命题，不用"名词：判断"的标签式写法。
  - 反例：`美国：回购是主流，但也有公司不这么做`
  - 正例：`在美国，回购是主流，但也有公司不这么做`
- 标题要推进内容，不重复上一句。同一个短句不得出现两次。
- 不用"先把 X 说清楚""关于 X""X 的几点说明"这类自我指令式标题；直接写这一节实际讲什么，如 `分红与回购注销，是两回事`。

### 正文

- 不写元话语：不谈论"接下来要讲什么""这段话怎么看""不要管它说什么"，直接进入内容。
- 语域统一：全篇书面语。不把口语碎片、成语式判断、讲义提纲三种语域拼在一起。
- 靠语义衔接，不靠重复和冒号分区。段落之间用"其实""不过""这也解释了""话说回来"等软连接；允许省略与指代。
- 不做"半口语半提纲"：要么自然成段，要么书面成句，不在"尽量自然"和"结构化输出"之间摇摆。
- 判断句要有连接词和语气过渡，避免信息块硬并列。
- 慎用成语：成语有语料上的惯用对象和语境，不能只按字面硬套。写完要问"这个成语平时是用来形容这类事物的吗"；拿不准就换成直白表述。
  - 反例：`在美国，回购是主流，但也不是铁板一块`（"铁板一块"形容利益共同体、党同伐异的关系，不形容两种并存方式）
  - 正例：`在美国，回购是主流，但也有公司不这么做`

### 落笔前自检

- [ ] 小标题有没有重复短句、标签式冒号、指令式开头？
- [ ] 有没有元话语（"先把…说清楚""看一下…"）？
- [ ] 语域是否统一，有没有口语碎片混进书面段落？
- [ ] 段落靠语义流动，还是靠重复/冒号硬切？
- [ ] 有没有成语是按字面硬套、不符合惯用语境的？
- [ ] 读起来是文章，还是清单？

## Commit workflow

- Stage only the intended changes and review them with `git diff --cached` before committing.
- Agents must create commits non-interactively; do not start the czg prompt.
- Follow the czg configuration when composing the message: use `:emoji: type(scope): subject`, with an optional scope and optional `!` before the colon for breaking changes.
- Keep the emoji at the left of the header. Use czg's default mapping: `feat` → `:sparkles:`, `fix` → `:bug:`, `docs` → `:memo:`, `style` → `:lipstick:`, `refactor` → `:recycle:`, `perf` → `:zap:`, `test` → `:white_check_mark:`, `build` → `:package:`, `ci` → `:ferris_wheel:`, `chore` → `:hammer:`, and `revert` → `:rewind:`.
- Write a short, imperative, lower-case subject without a trailing period. Example: `:sparkles: feat(map): add activity heatmap`.
- Let Lefthook run normally: `pre-commit` formats supported staged files with Biome and re-stages the fixes, while `commit-msg` uses Commitlint and `@commitlint/config-conventional` to validate the final message.
- Never bypass hooks with `--no-verify`. Run the checks relevant to the changed files before committing.
