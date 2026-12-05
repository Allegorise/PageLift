const fs=require('fs');const rd=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const mk=tail=>'javascript:'+encodeURIComponent(('(function(){\n'+rd('core.js')+rd(tail)+'})();').split('\n').map(l=>l.trim()).filter(Boolean).join('\n'));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const g=mk('grab.js'),s=mk('site.js');
const blk=(id,h)=>`<textarea id="${id}" readonly>${esc(h)}</textarea>
<p><button onclick="navigator.clipboard.writeText(document.getElementById('${id}').value)">Copy bookmark code</button>
<button onclick="navigator.clipboard.writeText(decodeURIComponent(document.getElementById('${id}').value.slice(11)))">Copy Snippet code</button></p>`;
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>PageLift</title>
<style>body{font:16px/1.5 Segoe UI,Arial,sans-serif;max-width:720px;margin:40px auto;padding:0 16px;color:#222}
a.bm{display:inline-block;padding:12px 22px;background:#0460a9;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;cursor:grab;margin-right:12px}
video{width:100%;border-radius:8px;background:#000;display:block}.nv{display:none;padding:10px 14px;background:#fff4e5;border-radius:6px}textarea{width:100%;height:90px;font:12px Consolas,monospace}code{background:#eee;padding:1px 5px;border-radius:3px}</style></head><body>
<h1>PageLift</h1>
<p>Converts web page content to Markdown. Nothing to install and nothing is sent anywhere – everything runs in your browser.</p>
<h2>Demo video</h2>
<p>A short walkthrough of both bookmarks: PageLift saving a single page and SiteLift exporting a whole site.</p>
<video controls preload="metadata" src="PageLift_SiteLift_demo.mp4" onerror="this.style.display='none';document.getElementById('nv').style.display='block'"></video>
<p id="nv" class="nv">The video did not load. Keep <code>PageLift_SiteLift_demo.mp4</code> in the same folder as this page, or <a href="PageLift_SiteLift_demo.mp4">open the file directly</a>.</p>
<h2>1. Install</h2>
<p>Show the favourites bar (<code>Ctrl+Shift+B</code>) and drag both buttons onto it:</p>
<p><a class="bm" href="${esc(g)}">📋 PageLift</a><a class="bm" href="${esc(s)}">🗂️ SiteLift</a></p>
<h2>2. PageLift – one page to a .md file</h2>
<ol><li>Open the page and let it load (on long pages, scroll to the bottom first).</li>
<li>Click <b>PageLift</b>. A <code>.md</code> file is saved to Downloads and the content is also on the clipboard (<code>Ctrl+V</code> into your AI tool).</li></ol>
<p>Tip: if you select part of the page with the mouse first, only that part is saved.</p>
<h2>3. SiteLift – a whole site to a .md file</h2>
<ol><li>Open the site's home page (where the menu is visible).</li>
<li>Click <b>SiteLift</b>. A list of menu links appears – untick the ones you do not want.</li>
<li>Click <b>Start</b>. Pages load one by one in the background (about 5–10 s per page). Keep the tab open and in the foreground.</li>
<li>When it finishes, one <code>.md</code> file is saved to Downloads. You can also copy it to the clipboard.</li></ol>
<p>The limit is ${200} pages per run. Links to files (PDF, Word, Excel…) and sign-out links are skipped.</p>
<h2>Fallback if dragging does not work</h2>
<p>Create a new bookmark by hand and paste the code into its URL field. Or: F12 → Sources → Snippets → New snippet → paste the Snippet code → Ctrl+Enter.</p>
<h3>PageLift</h3>${blk('t1',g)}
<h3>SiteLift</h3>${blk('t2',s)}
</body></html>`;
fs.writeFileSync(__dirname+'/../pagelift.html',html);console.log(g.length,s.length);
