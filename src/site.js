var MAX=200,BAD=/sign.?out|log.?out|logoff|signoff|[?&](download|delete|remove)=/i,EXT=/\.(pdf|docx?|xlsx?|xlsm|pptx?|zip|png|jpe?g|gif|svg|mp4|msg|csv|txt|one|vsdx?)$/i,
NAV='nav a[href],[role="navigation"] a[href],[role="menubar"] a[href],[role="menu"] a[href],[role="tree"] a[href],[data-automationid="SiteHeader"] a[href],.ms-Nav a[href],.ms-HorizontalNav a[href],#sideNavBox a[href],.ms-core-listMenu-root a[href]';
function key(u){return (u.origin+u.pathname.replace(/\/+$/,'')+u.search).toLowerCase();}
function links(doc,sel){var out=[],seen={};[].forEach.call(doc.querySelectorAll(sel),function(a){
 if(a.closest('#__pg_panel'))return;var u;try{u=new URL(a.getAttribute('href'),doc.baseURI);}catch(e){return;}
 if(!/^https?:$/.test(u.protocol)||u.origin!==location.origin||BAD.test(u.href)||EXT.test(u.pathname))return;
 var k=key(u);if(seen[k])return;seen[k]=1;
 out.push({url:u.origin+u.pathname+u.search,key:k,label:(a.textContent||'').replace(/\s+/g,' ').trim()||u.pathname,on:!/\/_layouts\//i.test(u.pathname)});});return out;}
function el(t,css,text){var e=D.createElement(t);if(css)e.style.cssText=css;if(text!=null)e.textContent=text;return e;}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
var old=D.getElementById('__pg_panel');if(old)old.remove();
var here=key(new URL(location.href)),first={title:D.title.trim(),url:location.href,md:PG(D).page()};
var wrap=el('div','position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.55);font:14px/1.4 Segoe UI,Arial,sans-serif;color:#111');wrap.id='__pg_panel';
var FCSS='position:absolute;left:0;top:0;width:100%;height:100%;border:0;background:#fff;opacity:.35',frame=el('span','display:none');
var box=el('div','position:absolute;top:24px;right:24px;width:440px;max-width:92vw;max-height:88vh;display:flex;flex-direction:column;gap:10px;background:#fff;border-radius:10px;padding:16px;box-shadow:0 8px 32px rgba(0,0,0,.4)');
var BTN='cursor:pointer;padding:8px 14px;border-radius:6px;border:0;background:#0460a9;color:#fff;font:600 14px Segoe UI,Arial,sans-serif',BTN2=BTN+';background:#666';
var head=el('div','font-weight:700;font-size:16px','SiteLift'),info=el('div',''),listEl=el('div','overflow:auto;flex:1;min-height:60px;border:1px solid #ccc;border-radius:6px;padding:6px'),opts=el('div',''),bar=el('div','display:flex;gap:8px;flex-wrap:wrap');
[head,info,opts,listEl,bar].forEach(function(x){box.appendChild(x);});wrap.appendChild(frame);wrap.appendChild(box);D.body.appendChild(wrap);
function chk(label,on){var l=el('label','display:block;cursor:pointer'),c=el('input','margin-right:6px;vertical-align:middle');c.type='checkbox';c.checked=on;l.appendChild(c);l.appendChild(D.createTextNode(label));return {l:l,c:c};}
function btn(label,css,fn){var b=el('button',css,label);b.type='button';b.onclick=fn;bar.appendChild(b);return b;}
var cAll=chk('Use all links on the page, not just the menu',false),cFollow=chk('Also add new menu items found on subpages',true);opts.appendChild(cAll.l);opts.appendChild(cFollow.l);
var items=[];
function fill(){items=links(D,cAll.c.checked?'a[href]':NAV).filter(function(x){return x.key!==here;});
 if(!items.length&&!cAll.c.checked){cAll.c.checked=true;return fill();}
 listEl.textContent='';items.forEach(function(it){var r=chk(it.label+'  ('+decodeURIComponent(new URL(it.url).pathname)+')',it.on);r.l.style.cssText+=';font-size:12px;padding:2px 0;word-break:break-all';it.c=r.c;listEl.appendChild(r.l);});
 info.textContent='Current page + '+items.length+' links found. Untick the ones you do not want.';}
cAll.c.onchange=fill;fill();
var stop=false,pages=[],fails=[],out='';
async function grab(url){
 var nf=el('iframe',FCSS);nf.setAttribute('sandbox','allow-same-origin allow-scripts');wrap.replaceChild(nf,frame);frame=nf;
 await new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error('timeout'));},30000);frame.onload=function(){clearTimeout(t);res();};frame.src=url;});
 var doc,last=-1,stable=0,t0=Date.now();
 while(Date.now()-t0<20000){await sleep(500);try{doc=frame.contentDocument;}catch(e){doc=null;}
  if(!doc||!doc.body)throw new Error('page cannot be loaded in a frame');
  var len=doc.body.innerText.length;if(len===last&&len>0){if(++stable>=3)break;}else stable=0;last=len;}
 var sc=doc.querySelector('[data-automation-id="contentScrollRegion"]')||doc.scrollingElement||doc.body;
 for(var i=0;i<40&&sc.scrollTop+sc.clientHeight<sc.scrollHeight-5;i++){sc.scrollTop+=800;await sleep(150);}
 if(i){await sleep(1200);sc.scrollTop=0;}
 doc=frame.contentDocument;
 return {title:(doc.title||'').trim()||url,url:frame.contentWindow.location.href,md:PG(doc).page(),nav:cFollow.c.checked?links(doc,NAV):[]};}
function build(){var d=new Date().toISOString().slice(0,10),s='# '+location.hostname+' – export '+d+'\n\nPages: '+pages.length+'\n\n';
 pages.forEach(function(p,i){s+=(i+1)+'. '+p.title+' – '+p.url+'\n';});
 if(fails.length){s+='\nFailed to load:\n';fails.forEach(function(f){s+='- '+f+'\n';});}
 pages.forEach(function(p){s+='\n\n---\n\n# '+p.title+'\n\nSource: '+p.url+'\n\n'+p.md;});return s+'\n';}
function save(){var a=el('a'),u=URL.createObjectURL(new Blob([out],{type:'text/markdown;charset=utf-8'}));a.href=u;a.download=location.hostname.replace(/[^a-z0-9.-]/gi,'_')+'-'+new Date().toISOString().slice(0,10)+'.md';D.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},5000);}
async function run(){
 var queue=items.filter(function(x){return x.c.checked;}),seen={},got={};seen[here]=1;got[here]=1;queue.forEach(function(q){seen[q.key]=1;});
 pages=[first];opts.style.display='none';listEl.style.display='none';bar.textContent='';
 btn('Stop and save',BTN2,function(){stop=true;});
 for(var i=0;i<queue.length&&!stop&&pages.length<MAX;i++){var q=queue[i];info.textContent='Loading '+(i+1)+' / '+queue.length+': '+q.label+' – '+q.url;
  try{var r=await grab(q.url),k=key(new URL(r.url));
   if(got[k])continue;got[k]=1;
   if(r.md.length>0)pages.push(r);
   r.nav.forEach(function(n){if(!seen[n.key]&&n.on){seen[n.key]=1;queue.push(n);}});
  }catch(e){fails.push(q.url+' ('+e.message+')');}}
 var sp=el('span','display:none');wrap.replaceChild(sp,frame);frame=sp;out=build();save();
 info.textContent='Done: '+pages.length+' pages, '+out.length+' characters'+(fails.length?', '+fails.length+' failed to load':'')+'. The file is in your Downloads folder.';
 bar.textContent='';btn('Download again',BTN,save);btn('Copy to clipboard',BTN,function(){copy(out);});btn('Close',BTN2,function(){wrap.remove();});}
btn('Start',BTN,function(){run().catch(function(e){info.textContent='Error: '+e.message;});});btn('Close',BTN2,function(){wrap.remove();});
