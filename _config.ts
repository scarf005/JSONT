import lume from "@lumeland/lume"

import jsx from "@lumeland/plugin-jsx"
import relative_urls from "@lumeland/plugin-relative-urls"
import lumeCms from "@lumeland/plugin-cms"

import cms from "./_cms.ts"
import { shiki } from "./_shiki.ts"

const site = lume()

site
  .copy("style.css")
  .ignore("README.md")
  .data("layout", "layout.tsx")

site
  .use(jsx())
  .use(relative_urls())
  .use(lumeCms({ cms }))
  .use(shiki({ langs: ["jsonc"], theme: "material-theme-lighter" }))

export default site
