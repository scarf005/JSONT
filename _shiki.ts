import { createHighlighter } from "shiki"

/** Highlight `pre > code.language-*` blocks with shiki and wrap them in `.code-block`. */
export const shiki = (options: { langs: string[]; theme: string }) => (site: Lume.Site) => {
  const highlighter = createHighlighter({ langs: options.langs, themes: [options.theme] })

  site.process([".html"], async (pages) => {
    const shiki = await highlighter

    for (const page of pages) {
      const { document } = page
      if (!document) continue

      for (const code of document.querySelectorAll("pre code[class*=language-]")) {
        const pre = code.parentElement
        const lang = code.getAttribute("class")?.match(/language-(.+)/)?.[1]
        if (!pre || !lang || !code.textContent) continue

        const result = document.createElement("div")
        result.innerHTML = shiki.codeToHtml(code.textContent, { lang, theme: options.theme })
        const resultPre = result.querySelector("pre")
        const resultCode = result.querySelector("pre code")
        if (!resultPre || !resultCode) continue

        code.innerHTML = resultCode.innerHTML
        for (const name of resultPre.getAttributeNames()) {
          pre.setAttribute(name, resultPre.getAttribute(name) ?? "")
        }

        const wrapper = document.createElement("div")
        wrapper.setAttribute("class", "code-block")
        pre.replaceWith(wrapper)
        wrapper.append(pre, document.createElement("footer"))
        wrapper.prepend(document.createElement("header"))
      }
    }
  })
}
