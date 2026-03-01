import { defineConfig } from "vitepress"
import moonbitGrammar from "./syntaxes/moonbit.tmLanguage.json"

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
  themeConfig: {
    nav: [
      { text: "Guide", link: "/guide/overview" },
      { text: "Builder", link: "/guide/script-builder" },
      { text: "S-Expr", link: "/sexp-reference/overview" },
      { text: "API", link: "/api/overview" }
    ],
    sidebar: [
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
        items: [
          { text: "Overview", link: "/api/overview" }
        ]
      }
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/sennenki/reisen" }
    ]
  },
})
