# PageLift

Two browser bookmarks (bookmarklets) that convert web page content to Markdown – for pasting into AI tools without screenshots or manual copying.

| | |
| --- | --- |
| **Type** | Bookmarklet (JavaScript bookmark), no installation |
| **Files** | `pagelift.html` (both bookmarks and the instructions) |
| **Demo** | [YouTube](https://youtu.be/ZfrnxHyMSZY) |
| **Browser** | Edge, Chrome |
| **Status** | Tested on a sample site; not yet tested on a real SharePoint site |
| **Version** | 2026-12-05 |

## What it is for

Internal pages (SharePoint and similar) cannot be sent to AI tools as a link because they sit behind a login. PageLift runs directly in the signed-in browser, reads the rendered page and saves it as clean text with its structure preserved.

## Demo video

[![Watch the PageLift and SiteLift demo on YouTube](https://img.youtube.com/vi/ZfrnxHyMSZY/hqdefault.jpg)](https://youtu.be/ZfrnxHyMSZY)

[Watch the demo on YouTube](https://youtu.be/ZfrnxHyMSZY) – a short walkthrough of both bookmarks.

## What it contains

| Bookmark | What it does | Output |
| --- | --- | --- |
| **PageLift** | Converts the current page (or only the selected part) | A `.md` file in Downloads + content on the clipboard |
| **SiteLift** | Walks through the site's menu items and converts every page | One `.md` file in Downloads |

Converted: headings, paragraphs, bold and italics, links, numbered and bulleted lists (including nested ones), tables, quotes, code blocks. Images are replaced by `[image: …]` if they have a description. Navigation, buttons, forms and hidden elements are left out.

## Installation

1. Open `pagelift.html` in the browser.
2. Show the favourites bar (`Ctrl+Shift+B`).
3. Drag the **PageLift** and **SiteLift** buttons onto the bar.

If dragging does not work: create a bookmark by hand and paste the code from the bottom of the file into its URL field. If bookmarks do not work at all: `F12` → Sources → Snippets → New snippet → paste the "Snippet code" → `Ctrl+Enter`.

When updating to a new version, delete the old bookmark and drag the new one – it does not update itself.

## Usage

### PageLift

1. Open the page and let it load. On long pages, scroll to the bottom so all content is loaded.
2. Click the **PageLift** bookmark.
3. A green message in the top right confirms the number of characters. The file is in Downloads and the content is also on the clipboard.

If you select part of the page with the mouse first, only that part is converted.

File name: `page-title-YYYY-MM-DD.md`.

### SiteLift

1. Open the site's home page, where the menu is visible.
2. Click the **SiteLift** bookmark. A list of links found in the menu appears.
3. Untick the ones you do not want and click **Start**.
4. Pages load one by one in the background. Keep the tab open and in the foreground.
5. When it finishes, the file is downloaded. From the panel you can download it again or copy it to the clipboard.

Options in the panel:

- **Use all links on the page, not just the menu** – use this when the menu is not found or is incomplete.
- **Also add new menu items found on subpages** – on by default; adds pages that appear in the menu one level deeper.

The **Stop and save** button ends the run and saves whatever has been collected so far.

File name: `site-address-YYYY-MM-DD.md`. The file starts with a list of the pages processed and a list of those that failed to load.

## Limitations

- **Same address only:** SiteLift only walks pages on the same domain as the starting page.
- **Limit:** at most 200 pages per run.
- **Speed:** an estimated 5–10 s per SharePoint page; each page is given at most 30 s to load.
- **Skipped:** files (PDF, Word, Excel, PowerPoint, images, ZIP…) and sign-out links. System pages (`/_layouts/`) are unticked in the list by default.
- **Fly-out menus:** items that are only rendered on mouse hover do not appear in the list. Expand them first, or use the "all links on the page" option.
- **Content loaded on scroll:** SiteLift scrolls each page itself; PageLift does not – scroll down by hand there.
- **File contents and embedded apps** (Power BI, embedded documents, videos) are not converted.

## Troubleshooting

| Problem | What to try |
| --- | --- |
| Nothing happens when the bookmark is clicked | Company policy may block bookmarks that contain code → use a Snippet in DevTools (`F12`) |
| "Automatic copy failed" window | `Ctrl+A`, `Ctrl+C` in the window, then Close; the file in Downloads is fine |
| The file was not downloaded | Check whether the browser blocks downloads for that site |
| SiteLift: every page "cannot be loaded in a frame" | The site forbids loading its pages in a frame; it cannot be walked this way |
| SiteLift: the list is empty or short | Tick "Use all links on the page" |
| Part of the page is missing from the output | The content did not load in time – try again; with PageLift, scroll down first |
| SiteLift stops or the tab crashes | Note the address shown in the panel when it happened and how many pages were done |

## Security and data

- Everything runs locally in the browser. The tool sends nothing to any server and installs nothing.
- It reads only what you already have access to in the browser; it only loads pages and changes nothing.
- SiteLift loads pages in an isolated frame, so a loaded page cannot redirect the window, open dialogs or start downloads.
- The output is an ordinary file in Downloads and the clipboard content – what happens to it next is up to the user. Before pasting internal content into an AI tool, check that it is permitted for that tool and that type of data.

## Technical notes

- Plain JavaScript with no libraries; all the code is stored in the bookmark URL (PageLift about 9 kB, SiteLift about 16 kB).
- The main content of a page is looked up in this order: `#spPageCanvasContent`, `contentScrollRegion`, `pageContent`, `main`, `[role=main]`, classic SharePoint (`#contentBox`, `#DeltaPlaceHolderMain`), `article`, otherwise the whole `body`.
- SiteLift loads each page into a new sandboxed `iframe` on the same domain, waits for the text length to settle, scrolls the page and then converts it. Pages with the same final address (redirects) are saved only once.
- The interface is built without `innerHTML`, so it also works on sites with a strict Trusted Types policy.

## History

| Date | Change |
| --- | --- |
| 2026-12-02 | First version: single page to clipboard, whole site to a `.md` file |
| 2026-12-04 | Single-page bookmark also saves a `.md` file |
| 2026-12-04 | Renamed to PageLift (bookmarks PageLift and SiteLift) |
| 2026-12-05 | SiteLift: pages load in an isolated frame, with a new frame for each page |
| 2026-12-05 | Whole app and documentation translated to English |
| 2026-12-05 | Demo video added to `pagelift.html` and the README |
| 2026-12-05 | Demo video now links to YouTube |

## Building from source

The bookmark code lives in `src/` (`core.js` is the shared converter, `grab.js` is PageLift, `site.js` is SiteLift). After changing it, regenerate the page with:

```
node src/build.js
```

This rewrites `pagelift.html` with both bookmarks. No dependencies are needed beyond Node.js.

## License

[MIT](LICENSE) – Copyright (c) 2026 Pavla Novotná (Allegorise)
