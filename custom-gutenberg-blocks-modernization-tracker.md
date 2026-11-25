# Custom Gutenberg Blocks --- Modernization Tracker

*Last updated: 24 November 2026*

## 1. Project purpose

Modernize the existing WordPress custom-block plugin incrementally.
Improve maintainability, editor experience, frontend behavior,
performance, and compatibility with current WordPress/Gutenberg
versions.

**Important constraint:** Preserve existing content. Do not casually
change block names, attribute names/types/defaults, saved markup, or
rendering behavior. If a breaking change is necessary, plan a migration
or backward-compatible implementation first.

## 2. Current plugin structure

``` text
my-custom-blocks/
├── build/
│   ├── accordion/
│   │   ├── block.json
│   │   ├── index-rtl.css
│   │   ├── index.asset.php
│   │   ├── index.css
│   │   ├── index.css.map
│   │   ├── index.js
│   │   ├── index.js.map
│   │   ├── style-index-rtl.css
│   │   ├── style-index.css
│   │   ├── style-index.css.map
│   │   ├── view.asset.php
│   │   └── view.js
│   ├── accordion-item/
│   │   ├── block.json
│   │   ├── index.asset.php
│   │   ├── index.js
│   │   └── index.js.map
│   └── blocks-manifest.php
├── src/
│   ├── accordion/
│   │   ├── constants/
│   │   │   └── index.js
│   │   ├── block.json
│   │   ├── edit.js
│   │   ├── editor.scss
│   │   ├── index.js
│   │   ├── save.js
│   │   ├── style.scss
│   │   └── view.js
│   └── accordion-item/
│       ├── block.json
│       ├── edit.js
│       ├── index.js
│       └── save.js
├── .editorconfig
├── .gitignore
├── my-custom-blocks.php
├── my-custom-blocks.zip
├── package-lock.json
├── package.json
└── readme.txt
```

`src/` is the editable source. `build/` contains generated files used by
WordPress. Prefer editing source files and rebuilding rather than
manually editing generated build files.

## 3. Current blocks

-   **Accordion parent:** `custom-blocks/accordion`
-   **Accordion item child:** `custom-blocks/accordion-item`

The parent block declares `allowedBlocks` for the child block and
provides context values including heading tag, icon settings, icon type,
and icon colors.

## 4. Known implementation details

### Parent block metadata (`src/accordion/block.json`)

The supplied metadata includes:

-   `apiVersion`: 3
-   `version`: 3.2.0
-   Attributes for font sizes, heading tag, text/background colors,
    header/content padding, border radius, accordion gap, content
    spacing, custom/default icons, icon type/color/size, and whether
    multiple items may be open.
-   `providesContext` for `headingTag`, `defaultAccordionIcons`,
    `customAccordionIcons`, `iconType`, and `iconColor`.
-   `supports.html`: false
-   `supports.inserter`: true
-   Editor and frontend styles/scripts, plus a PHP render file.

**Validation note:** The metadata was pasted into chat with escaped
characters/entities. Check the actual file before assuming those
characters exist in the source. In particular, the `viewScript` path
should be a valid JSON string such as `file:./view.js`, not contain an
invalid JSON escape such as `\.`.

### Plugin registration (`my-custom-blocks.php`)

The supplied PHP uses the WordPress metadata collection registration API
when available:

-   `wp_register_block_types_from_metadata_collection()` for newer
    WordPress versions.
-   `wp_register_block_metadata_collection()` and
    `register_block_type()` as a fallback.

No registration defect has been established so far. Revisit only if
later evidence points to registration or build-manifest problems.

## 5. Issue already resolved

**Symptom:** Gutenberg showed "The response is not a valid JSON
response" when saving a post containing the custom block.

**Evidence:** The failed REST request returned an Apache HTML 404 page
rather than JSON.

**Resolution:** Saving Settings → Permalinks refreshed WordPress rewrite
rules. Both `/wp-json/` and `/?rest_route=/` then worked, and the post
containing the custom block saved successfully.

**Conclusion:** This incident was a local WordPress rewrite/REST routing
issue. It was not evidence of a defect in the accordion block. No
block-code change was needed to resolve it.

## 6. Modernization goals

Review and improve these areas one at a time:

1.  Block architecture and registration.
2.  `block.json` metadata and attribute design.
3.  React components, hooks, state, and editor behavior.
4.  Inspector controls and overall editing experience.
5.  Parent/child block relationships and context.
6.  Saved markup and backward compatibility.
7.  Dynamic PHP rendering and frontend output.
8.  Frontend JavaScript behavior and accessibility.
9.  CSS organization, responsive behavior, and editor/frontend
    consistency.
10. Asset loading and performance.
11. Build tooling, scripts, linting, and developer workflow.
12. Documentation and release/versioning practices.

## 7. Working agreement

-   Work incrementally; do not rewrite the plugin wholesale.
-   Explain the reason for each proposed change.
-   Distinguish confirmed problems from possible improvements.
-   Preserve existing behavior unless a change is explicitly agreed.
-   When changing code, identify the exact file and provide a focused
    patch or complete replacement as appropriate.
-   Check how a change affects both the editor and frontend.
-   Rebuild with the project's existing npm scripts after source
    changes.
-   Test existing saved accordion content, not just newly inserted
    blocks.
-   Do not edit generated `build/` output by hand unless there is a
    specific reason.
-   Keep this tracker updated as decisions, changes, and tests are
    completed.

## 8. Progress checklist

### Initial setup

-   [x] Inspect and record plugin folder structure.
-   [x] Identify parent and child block names.
-   [x] Record the REST API / permalink issue and its resolution.
-   [ ] Inspect `package.json` and identify the exact build tooling and
    scripts.
-   [ ] Confirm WordPress, Gutenberg/editor, Node.js, and npm versions.

### Accordion parent block

-   [ ] Review `src/accordion/block.json`.
-   [ ] Review `src/accordion/index.js`.
-   [ ] Review `src/accordion/edit.js`.
-   [ ] Review `src/accordion/save.js`.
-   [ ] Review `src/accordion/view.js`.
-   [ ] Review `src/accordion/constants/index.js`.
-   [ ] Review `src/accordion/editor.scss` and `style.scss`.
-   [ ] Review PHP render template and its output.

### Accordion item child block

-   [ ] Review `src/accordion-item/block.json`.
-   [ ] Review `src/accordion-item/index.js`.
-   [ ] Review `src/accordion-item/edit.js`.
-   [ ] Review `src/accordion-item/save.js`.
-   [ ] Verify parent/child context and allowed-block behavior.

### Verification

-   [ ] Test inserting a new accordion and accordion item.
-   [ ] Test editing and saving existing accordion content.
-   [ ] Test frontend rendering.
-   [ ] Test keyboard interaction and accessibility.
-   [ ] Test responsive layouts.
-   [ ] Check browser console and PHP logs.
-   [ ] Confirm generated build output and production asset loading.

## 9. Next step

Share `package.json` first. We will check the current scripts,
dependencies, and build setup before reviewing individual block files.
Then start with the accordion parent's `index.js` and `edit.js`,
followed by its save/render behavior and child block.

## 10. Decision log

  -----------------------------------------------------------------------
  Date                                Decision / finding
  ----------------------------------- -----------------------------------
  2026-11-24                          Permalink save refreshed local
                                      rewrite rules and fixed the REST
                                      API 404; no block code change was
                                      required.

  2026-11-24                          Modernization will be incremental,
                                      with existing saved content
                                      compatibility treated as a
                                      priority.
  -----------------------------------------------------------------------


## 11. Build tooling and package.json review

### Supplied package configuration

- Package name: `my-custom-blocks`
- Package version: `0.1.0`
- Build tooling: `@wordpress/scripts` `^37.2.0`
- Direct package dependency: `@wordpress/block-editor` `^20.1.0`
- Scripts:
  - `build`: `wp-scripts build --blocks-manifest`
  - `start`: `wp-scripts start --blocks-manifest`
  - `format`: `wp-scripts format`
  - `lint:css`: `wp-scripts lint-style`
  - `lint:js`: `wp-scripts lint-js`
  - `packages-update`: `wp-scripts packages-update`
  - `plugin-zip`: `wp-scripts plugin-zip`

### Initial assessment

- Keep the existing build, start, formatting, linting, package-update, and ZIP scripts for now.
- The `--blocks-manifest` option aligns with the plugin's PHP metadata-collection registration approach.
- Do not upgrade package versions or remove dependencies until imports, lockfile versions, and the actual build are inspected.
- `@wordpress/block-editor` is likely needed by editor source code if imported there. Whether it belongs in `dependencies` or `devDependencies` should be decided after reviewing the build and packaging workflow; do not change it yet.
- The npm package version (`0.1.0`) differs from the plugin header/block metadata version (`3.2.0`). This is not automatically a runtime problem, but aligning project versioning would make releases easier to maintain.

### Pending checks

- [ ] Inspect `package-lock.json` to identify the exact installed/resolved versions.
- [ ] Inspect imports in the source files to confirm which `@wordpress/*` packages are used.
- [ ] Run and record the current lint/build results before making changes.
- [ ] Decide whether package versioning should align with the plugin's `3.2.0` release version.

### Next files to inspect

Start with `src/accordion/index.js`, then `src/accordion/edit.js`. Also request `src/accordion-item/index.js` and `src/accordion-item/edit.js` when reviewing parent/child registration and editor behavior.
