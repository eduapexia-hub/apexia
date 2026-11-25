import sys
from playwright.sync_api import sync_playwright
pages=["/jobs/","/jobs/exams/","/jobs/sites/","/jobs/exam/wbcs/","/jobs/authority/bankura-gov-in/","/jobs/posts/","/jobs/notices/"]
js="""()=>{const out=[];document.querySelectorAll('a,button,input,select,summary,[role=button]').forEach(el=>{
 if(el.closest('.jb-skip,.vh'))return; const r=el.getBoundingClientRect(); if(!r.width&&!r.height)return;
 if(r.width<24||r.height<24){const p=el.parentElement; const inl=getComputedStyle(el).display.startsWith('inline')&&!!el.closest('p,li,td,dd');
 out.push({t:el.textContent.trim().slice(0,40),w:Math.round(r.width),h:Math.round(r.height),inline:inl,href:el.getAttribute('href')});}});return out;}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="chromium")
    for w in (360,1280):
        ctx=b.new_context(viewport={"width":w,"height":800}); pg=ctx.new_page()
        for path in pages:
            pg.goto("http://localhost:8790"+path); res=pg.evaluate(js)
            for r in res: print(w,path,r)
    b.close()
