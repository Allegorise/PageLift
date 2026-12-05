try{
 var pg=PG(D),sel=window.getSelection(),src,body;
 if(sel&&!sel.isCollapsed&&sel.toString().trim().length>20){src=D.createElement('div');src.appendChild(sel.getRangeAt(0).cloneContents());src.style.cssText='position:fixed;left:-99999px;top:0';D.body.appendChild(src);body=pg.clean(pg.node(src));src.remove();}
 else body=pg.page();
 var md='# '+D.title.trim()+'\n\nSource: '+location.href+'\n\n---\n\n'+body+'\n';
 var name=(D.title.trim()||location.hostname).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-+|-+$/g,'').slice(0,60)||'page';
 var a=D.createElement('a'),u=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));a.href=u;a.download=name+'-'+new Date().toISOString().slice(0,10)+'.md';D.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},5000);
 copy(md);
}catch(err){toast('PageLift error: '+err.message,false);}
