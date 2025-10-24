---
title: 你好，Next.js 博客！
date: 2025-10-24
tags: [nextjs, markdown, 博客]
category: 随笔
excerpt: 这是一篇示例文章，演示 Markdown 渲染与代码高亮。
cover: /cover/hello.jpg
---

## 开始使用

这是 **Markdown** 内容，支持 [GFM](https://github.com/github/markdown-formats)。

```ts
export function hello(name: string) {
  console.log(`Hello, ${name}!`)
}


---
title: Hello World
date: 2025-10-24
tags: [Next.js, 博客]
category: 建站记录
excerpt: 这是我的第一篇文章，用 Markdown 写作，自动代码高亮与阅读时长。
cover:
---

# Hello World

欢迎来到我的博客！这是用 **Next.js 16 + Tailwind + remark/rehype** 搭建的内容系统。

```ts
export const sum = (a: number, b: number) => a + b
console.log(sum(1, 2))
