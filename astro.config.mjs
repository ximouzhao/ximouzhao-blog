import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

function rehypeIgnoreMermaidInSearch() {
  return (tree) => {
    const visit = (node) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'element' && node.tagName === 'pre') {
        const lang = node.properties?.['data-language'] || node.properties?.dataLanguage;
        if (lang === 'mermaid') {
          node.properties = node.properties || {};
          node.properties['data-pagefind-ignore'] = '';
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) visit(child);
      }
    };
    visit(tree);
  };
}

export default defineConfig({
  site: 'https://ximouzhao.com',
  output: 'static',
  trailingSlash: 'never',
  redirects: {
    '/article/redis-standalone-to-cluster': '/series/redis',
  },
  integrations: [
    mdx(),
    react(),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeIgnoreMermaidInSearch],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: false,
    },
  },
});
