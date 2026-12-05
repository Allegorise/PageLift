var D=document,SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,SVG:1,IFRAME:1,NAV:1,BUTTON:1,INPUT:1,SELECT:1,TEXTAREA:1,TEMPLATE:1};
function PG(d){
var W=d.defaultView||window;
function vis(e){if(e.getAttribute('aria-hidden')==='true'||e.hidden)return false;var s=W.getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden';}
function txt(s){return s.replace(/\s+/g,' ');}
function inl(n){var o='';n.childNodes.forEach(function(c){o+=node(c,true);});return o;}
function cell(c){return inl(c).replace(/\s*\n+\s*/g,' ').replace(/\|/g,'\\|').trim();}
function table(t){var rows=[].slice.call(t.querySelectorAll('tr')).filter(function(r){return r.closest('table')===t;});
 if(!rows.length)return '';var out=[],w=0;
 rows.forEach(function(r){var cs=[].slice.call(r.children).filter(function(c){return /^(TD|TH)$/.test(c.tagName);}).map(cell);w=Math.max(w,cs.length);out.push(cs);});
 var md=out.map(function(cs){while(cs.length<w)cs.push('');return '| '+cs.join(' | ')+' |';});
 md.splice(1,0,'|'+new Array(w+1).join(' --- |'));return '\n\n'+md.join('\n')+'\n\n';}
function list(l,depth){var o='',i=1,ol=l.tagName==='OL';
 [].slice.call(l.children).forEach(function(li){if(li.tagName!=='LI')return;var body='',sub='';
  li.childNodes.forEach(function(c){if(c.nodeType===1&&/^(UL|OL)$/.test(c.tagName))sub+=list(c,depth+1);else body+=node(c,true);});
  body=body.replace(/\s*\n+\s*/g,' ').trim();
  o+=new Array(depth+1).join('  ')+(ol?(i++)+'. ':'- ')+body+'\n'+sub;});
 return o;}
function node(n,inline){
 if(n.nodeType===3)return txt(n.nodeValue);
 if(n.nodeType!==1)return '';
 var t=n.tagName.toUpperCase();
 if(SKIP[t]||!vis(n))return '';
 if(n.id==='__pg_toast'||n.id==='__pg_panel')return '';
 var m=/^H([1-6])$/.exec(t);
 if(m){var h=inl(n).trim();return h?'\n\n'+new Array(+m[1]+1).join('#')+' '+h+'\n\n':'';}
 var role=n.getAttribute('role');
 if(role==='navigation')return '';
 if(role==='heading'){var lv=+n.getAttribute('aria-level')||2,h2=inl(n).trim();return h2?'\n\n'+new Array(lv+1).join('#')+' '+h2+'\n\n':'';}
 switch(t){
  case 'BR':return '\n';
  case 'HR':return '\n\n---\n\n';
  case 'STRONG':case 'B':var b=inl(n).trim();return b?'**'+b+'**':'';
  case 'EM':case 'I':var e=inl(n).trim();return e?'*'+e+'*':'';
  case 'CODE':return n.closest('pre')?n.textContent:'`'+n.textContent+'`';
  case 'PRE':return '\n\n```\n'+n.textContent.replace(/\n$/,'')+'\n```\n\n';
  case 'A':var a=inl(n).trim(),hr=typeof n.href==='string'?n.href:'';if(!a)return '';return (hr&&!/^javascript:/i.test(hr)&&hr.split('#')[0]!==W.location.href.split('#')[0])?'['+a+']('+hr+')':a;
  case 'IMG':var alt=(n.getAttribute('alt')||'').trim();return alt?'[image: '+alt+']':'';
  case 'UL':case 'OL':return '\n\n'+list(n,0)+'\n';
  case 'TABLE':return table(n);
  case 'BLOCKQUOTE':return '\n\n'+inl(n).trim().split('\n').map(function(l){return '> '+l;}).join('\n')+'\n\n';
 }
 var o=inl(n);
 if(inline)return o;
 var disp=W.getComputedStyle(n).display;
 return /^(inline|contents)/.test(disp)?o:'\n\n'+o+'\n\n';}
function clean(s){return s.replace(/[ \t]+\n/g,'\n').replace(/\n[ \t]+(?![-\d ])/g,'\n').replace(/\n{3,}/g,'\n\n').replace(/([^\n \t])[ \t]{2,}/g,'$1 ').trim();}
function root(){var sels=['#spPageCanvasContent','[data-automation-id="contentScrollRegion"]','[data-automation-id="pageContent"]','main','[role="main"]','#contentBox','#DeltaPlaceHolderMain','article'];
 for(var i=0;i<sels.length;i++){var e=d.querySelector(sels[i]);if(e&&e.innerText&&e.innerText.trim().length>50)return e;}return d.body;}
return {node:node,clean:clean,root:root,page:function(){return clean(node(root()));}};
}
function toast(msg,ok){var x=D.getElementById('__pg_toast');if(x)x.remove();x=D.createElement('div');x.id='__pg_toast';x.textContent=msg;
 x.style.cssText='position:fixed;z-index:2147483647;top:16px;right:16px;padding:12px 18px;border-radius:8px;font:14px/1.4 Segoe UI,Arial,sans-serif;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.3);background:'+(ok?'#1a7f37':'#b42318');
 D.body.appendChild(x);setTimeout(function(){x.remove();},3500);}
function fallback(md){var w=D.createElement('div');w.id='__pg_toast';w.style.cssText='position:fixed;z-index:2147483647;inset:5%;background:#fff;border:2px solid #333;border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:8px;font:14px Segoe UI,Arial,sans-serif;color:#000';
 var p=D.createElement('div');p.textContent='Automatic copy failed. Press Ctrl+A, Ctrl+C, then Esc or click Close.';
 var ta=D.createElement('textarea');ta.value=md;ta.style.cssText='flex:1;width:100%;font:12px Consolas,monospace';
 var bt=D.createElement('div');bt.textContent='Close';bt.style.cssText='align-self:flex-end;cursor:pointer;padding:6px 14px;background:#333;color:#fff;border-radius:4px';bt.onclick=function(){w.remove();};
 w.appendChild(p);w.appendChild(ta);w.appendChild(bt);D.body.appendChild(w);ta.focus();ta.select();
 w.addEventListener('keydown',function(e){if(e.key==='Escape')w.remove();});}
function copy(md){function done(){toast('Copied: '+md.length+' characters ('+md.split('\n').length+' lines)',true);}
 function old(){var ta=D.createElement('textarea');ta.value=md;ta.style.cssText='position:fixed;top:0;left:0;opacity:0';D.body.appendChild(ta);ta.select();var ok=false;try{ok=D.execCommand('copy');}catch(e){}ta.remove();ok?done():fallback(md);}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(md).then(done,old);else old();}
