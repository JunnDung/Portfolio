// Run against the same local preview as test:carousel (CHROMIUM_PATH is optional).
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
const errors = [];
async function open(width,height,more={}) {
  const p = await browser.newPage({viewport:{width,height},...more});
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.BASE_URL || 'http://127.0.0.1:4207');
  await p.locator('#projects article').first().waitFor();
  await p.evaluate(()=>document.fonts.ready);
  return p;
}
const current = p=>p.locator('#projects article[aria-current=true]');
async function verify(p,i) {
  await p.waitForFunction(i=>document.querySelector('#projects article[aria-current=true]')===document.querySelectorAll('#projects article')[i],i,{timeout:4000}).catch(async err=>{throw new Error('expected demo '+(i+1)+', actual '+await p.locator('#projects button[aria-current=step]').getAttribute('aria-label')+'; '+JSON.stringify(await p.evaluate(()=>({y:scrollY,top:document.querySelector('[data-project-track]').getBoundingClientRect().top,height:document.querySelector('[data-project-track]').offsetHeight})))+': '+err.message);});
  await p.waitForTimeout(430);
  const g=await current(p).evaluate(e=>{
    const r=e.getBoundingClientRect(),s=e.parentElement.parentElement.getBoundingClientRect();
    const tail=e.querySelector('article > div > div:last-child')?.getBoundingClientRect();
    const clipped=e.closest('[data-project-track="deck"]') && tail && tail.bottom>r.bottom+2;
    const playing=[...document.querySelectorAll('.project-preview-frame[data-playing=true]')];
    return {clipped, left:r.left,right:r.right,top:r.top,bottom:r.bottom,view:[s.left,s.right],playing:playing.every(el=>e.contains(el)),pageWidth:document.documentElement.scrollWidth,client:document.documentElement.clientWidth};
  });
  assert.ok(g.left>=g.view[0]-1.5 && g.right<=g.view[1]+1.5,'whole selected card at rest: '+JSON.stringify(g));
  assert.ok(!g.clipped,'footer links fit card: '+JSON.stringify(g));
  assert.ok(g.playing && g.pageWidth<=g.client+1,'active demo and width: '+JSON.stringify(g));
}
async function position(p) {
  await p.evaluate(()=>{const el=document.querySelector('#projects article').closest('[data-project-track]') || document.querySelector('#projects').children[1];let y=el.getBoundingClientRect().top+scrollY;if(window.__lenis)window.__lenis.scrollTo(y,{immediate:true});else scrollTo(0,y);});
  await p.waitForTimeout(120);
}
try {
  for(const [w,h] of [[1920,917],[1366,768]]) {
    const p=await open(w,h);await position(p);await verify(p,0);
    await p.mouse.move(w*.55,h*.6);
    for(let i=1;i<6;i++){for(const delta of [800,110,65,36,15]) await p.mouse.wheel(0,delta);await verify(p,i);}
    const y=await p.evaluate(()=>scrollY);await p.mouse.wheel(0,520);
    await p.waitForFunction(y=>scrollY>y+240,y,{timeout:5000});
    await p.getByRole('button',{name:'View slide 6 of 6'}).evaluate(el=>el.click());
    await p.waitForTimeout(450);
    for(let i=4;i>=0;i--){await p.mouse.wheel(0,-710);await verify(p,i);}
    const start=await p.evaluate(()=>scrollY);await p.mouse.wheel(0,-450);await p.waitForFunction(y=>scrollY<y-150,start);
    await position(p);await p.keyboard.press('ArrowRight');await verify(p,1);
    await p.getByRole('tab').nth(2).click();await verify(p,0);
    assert.equal(await p.locator('#projects article').count(),1);
    assert.equal(await p.getByRole('button',{name:'Next featured project'}).isDisabled(),true);
    console.log('PASS '+w+'x'+h+' forward/back 1..6, momentum, both exit boundaries, keys, filter');await p.close();
  }
  for(const [w,h] of [[390,844],[320,568],[350,740],[430,932]]) {
    const p=await open(w,h,{hasTouch:true,isMobile:true});
    const c=await p.context().newCDPSession(p);
    await position(p);await verify(p,0);
    const y=Math.round(h*.63),x=Math.round(w*.7);
    async function swipe(dx,dy) {
      await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
      for(let s=1;s<=9;s++){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*s/9,y:y+dy*s/9}]});await p.waitForTimeout(32);}
      await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(450);
    }
    await swipe(-Math.round(w*.46),0);await verify(p,1);
    const before=await p.evaluate(()=>scrollY);await swipe(0,-Math.round(h*.48));
    assert.ok(await p.evaluate(y=>scrollY>y+40,before),'vertical swipe scrolls document');
    const cards=p.locator('#projects article');
    const index=await current(p).evaluate(n=>[...n.parentElement.children].indexOf(n));
    assert.ok(index>=1 && index<=3,'vertical swipe reads adjacent demo(s)');
    const last=await cards.last().locator('h3').textContent();await p.getByRole('button',{name:'View slide 6 of 6'}).evaluate(el=>el.click());await verify(p,5);
    await current(p).getByRole('button').first().click();
    assert.equal(await p.getByRole('dialog').getByRole('heading').textContent(),last);
    await p.getByRole('button',{name:'Close demo preview'}).click();
    console.log('PASS '+w+'x'+h+' horizontal + vertical touch, full last demo and page width');await p.close();
  }
  const p=await open(768,900,{reducedMotion:'reduce'});await position(p);await p.getByRole('button',{name:'Next featured project'}).click();await verify(p,1);
  assert.equal(await p.locator('.project-preview-frame[data-playing=true]').count(),0);
  assert.deepEqual(errors,[]);console.log('PASS reduced motion, no page errors');
} finally {await browser.close();}