import { defineConfig } from "vitepress"
import moonbitGrammar from "./syntaxes/moonbit.tmLanguage.json"

const navEn = [
  { text: "Guide", link: "/guide/overview" },
  { text: "Builder", link: "/guide/script-builder" },
  { text: "S-Expr", link: "/sexp-reference/overview" },
  { text: "API", link: "/api/overview" }
]

const navZh = [
  { text: "指南", link: "/zh/guide/overview" },
  { text: "Builder", link: "/zh/guide/script-builder" },
  { text: "S-表达式", link: "/zh/sexp-reference/overview" },
  { text: "API", link: "/zh/api/overview" }
]

const navJa = [
  { text: "ガイド", link: "/ja/guide/overview" },
  { text: "Builder", link: "/ja/guide/script-builder" },
  { text: "S式", link: "/ja/sexp-reference/overview" },
  { text: "API", link: "/ja/api/overview" }
]

const sidebarEn = [
  {
    text: "Getting Started",
    items: [
      { text: "Overview", link: "/getting-started/overview" },
      { text: "Install", link: "/getting-started/install" },
      { text: "First Script", link: "/getting-started/first-script" }
    ]
  },
  {
    text: "Guide",
    items: [
      { text: "Overview", link: "/guide/overview" },
      { text: "Script Builder", link: "/guide/script-builder" },
      { text: "Localization", link: "/guide/localization" },
      { text: "AppController Config", link: "/guide/app-controller-config" },
      { text: "Runtime Model", link: "/guide/runtime-model" },
      { text: "Assets", link: "/guide/assets" },
      { text: "Custom Events", link: "/guide/custom-events" }
    ]
  },
  {
    text: "S-Expression Reference",
    items: [
      { text: "Overview", link: "/sexp-reference/overview" },
      { text: "Commands", link: "/sexp-reference/commands" },
      { text: "Built-ins", link: "/sexp-reference/builtins" },
      { text: "Host Functions", link: "/sexp-reference/host-functions" }
    ]
  },
  {
    text: "API",
    items: [{ text: "Overview", link: "/api/overview" }]
  }
]

const sidebarZh = [
  {
    text: "快速开始",
    items: [
      { text: "概览", link: "/zh/getting-started/overview" },
      { text: "安装", link: "/zh/getting-started/install" },
      { text: "第一个脚本", link: "/zh/getting-started/first-script" }
    ]
  },
  {
    text: "指南",
    items: [
      { text: "概览", link: "/zh/guide/overview" },
      { text: "Script Builder", link: "/zh/guide/script-builder" },
      { text: "本地化", link: "/zh/guide/localization" },
      { text: "AppController 配置", link: "/zh/guide/app-controller-config" },
      { text: "运行时模型", link: "/zh/guide/runtime-model" },
      { text: "资源", link: "/zh/guide/assets" },
      { text: "自定义事件", link: "/zh/guide/custom-events" }
    ]
  },
  {
    text: "S-表达式参考",
    items: [
      { text: "概览", link: "/zh/sexp-reference/overview" },
      { text: "命令", link: "/zh/sexp-reference/commands" },
      { text: "内置函数", link: "/zh/sexp-reference/builtins" },
      { text: "宿主函数", link: "/zh/sexp-reference/host-functions" }
    ]
  },
  {
    text: "API",
    items: [{ text: "概览", link: "/zh/api/overview" }]
  }
]

const sidebarJa = [
  {
    text: "はじめに",
    items: [
      { text: "概要", link: "/ja/getting-started/overview" },
      { text: "インストール", link: "/ja/getting-started/install" },
      { text: "最初のスクリプト", link: "/ja/getting-started/first-script" }
    ]
  },
  {
    text: "ガイド",
    items: [
      { text: "概要", link: "/ja/guide/overview" },
      { text: "Script Builder", link: "/ja/guide/script-builder" },
      { text: "ローカライズ", link: "/ja/guide/localization" },
      { text: "AppController 設定", link: "/ja/guide/app-controller-config" },
      { text: "ランタイム", link: "/ja/guide/runtime-model" },
      { text: "アセット", link: "/ja/guide/assets" },
      { text: "カスタムイベント", link: "/ja/guide/custom-events" }
    ]
  },
  {
    text: "S式リファレンス",
    items: [
      { text: "概要", link: "/ja/sexp-reference/overview" },
      { text: "コマンド", link: "/ja/sexp-reference/commands" },
      { text: "組み込み関数", link: "/ja/sexp-reference/builtins" },
      { text: "ホスト関数", link: "/ja/sexp-reference/host-functions" }
    ]
  },
  {
    text: "API",
    items: [{ text: "概要", link: "/ja/api/overview" }]
  }
]

export default defineConfig({
  title: "Reisen",
  description: "Visual novel engine docs",
  cleanUrls: true,
  markdown: {
    languages: [
      {
        ...moonbitGrammar,
        name: "moonbit",
        aliases: ["mbt", "moon"]
      }
    ]
  },
  locales: {
    root: {
      label: "English",
      lang: "en-US",
      themeConfig: {
        nav: navEn,
        sidebar: sidebarEn,
        socialLinks: [{ icon: "github", link: "https://github.com/sennenki/reisen" }]
      }
    },
    zh: {
      label: "简体中文",
      lang: "zh-CN",
      link: "/zh/",
      themeConfig: {
        nav: navZh,
        sidebar: sidebarZh,
        socialLinks: [{ icon: "github", link: "https://github.com/sennenki/reisen" }]
      }
    },
    ja: {
      label: "日本語",
      lang: "ja-JP",
      link: "/ja/",
      themeConfig: {
        nav: navJa,
        sidebar: sidebarJa,
        socialLinks: [{ icon: "github", link: "https://github.com/sennenki/reisen" }]
      }
    }
  },
})
