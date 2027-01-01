import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const paths=['/','/about','/services','/pricing','/blog','/faq','/contact','/register','/appointment','/gallery','/community','/conferences','/privacy-policy','/terms','/login','/signup','/forgot-password','/reset-password','/experience','/trust'];
for (const route of paths) test(`route ${route}: no external traffic, no active intake`,async({page})=>{
 const requests=[],errors=[];
 page.on('request',r=>{if(!r.url().startsWith('data:') && !r.url().startsWith('blob:') && new URL(r.url()).origin!==new URL(test.info().project.use.baseURL).origin)requests.push(r.url());});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(route); await expect(page.getByRole('main')).toBeVisible();
 await expect(page.getByLabel('Site notice')).toBeVisible();
 // Walk the whole page so lazy-loaded media below the fold is requested too.
 await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}});
 await page.waitForTimeout(1100);
 expect(errors).toEqual([]);expect(requests).toEqual([]);
 expect(await page.locator('form').count()).toBe(0);
 // The practice does not exist: no link may reach a phone, a chat, a mailbox or a profile of somebody else.
 expect(await page.locator('a[href^="tel:"],a[href^="sms:"],a[href^="mailto:"],a[href*="wa.me"],a[href*="whatsapp"],a[href*="facebook.com"],a[href*="instagram.com"],a[href*="linkedin.com"]').count()).toBe(0);
 expect(await page.locator('input:enabled,textarea:enabled').count()).toBe(0);
});
test('patient workflow: deny role, hold, erase, reset and export',async({page})=>{
 await page.goto('/experience');await expect(page.getByRole('heading',{name:'Explore a safer patient journey'})).toBeVisible();
 await page.getByRole('button',{name:'Request sample erasure'}).click();await expect(page.getByRole('status')).toContainText('Erasure deferred');
 await page.getByLabel('View as').selectOption('receptionist');
 await page.getByRole('button',{name:'Export sample FHIR JSON'}).click();await expect(page.getByRole('status')).toContainText('Access denied');
 await page.getByLabel('View as').selectOption('admin');await page.getByRole('button',{name:'Toggle sample legal hold'}).click();
 await page.getByLabel('View as').selectOption('patient');await page.getByRole('button',{name:'Request sample erasure'}).click();
 await expect(page.getByRole('status')).toContainText('erased');
 await page.getByRole('button',{name:'Reset example'}).click();
 const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Export sample FHIR JSON'}).click();
 const download=await downloadPromise;expect(download.suggestedFilename()).toBe('sample-patient.fhir.json');
 expect(await page.evaluate(()=>Object.keys(localStorage))).not.toContain('eds-appointments');
 await page.reload();await expect(page.getByText('Legal hold:')).toContainText('Active');
});
for(const route of ['/experience','/trust']) test(`${route}: accessible new content and responsive layout`,async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(route);await page.waitForTimeout(1100);
 const results=await new AxeBuilder({page}).include('#main-content').analyze();expect(results.violations).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
});
for(const language of ['en','bn']) test(`headline ${language}: no letter is cut off`,async({page})=>{
 await page.addInitScript(value=>localStorage.setItem('eds-language',value),language);
 await page.goto('/');await expect.poll(()=>page.locator('.hero-word').count()).toBeGreaterThan(1);
 // Each word slides in inside a frame that hides what sticks out. Compare the frame with the drawn letters, until the words stand still.
 const cut=()=>page.locator('.hero-word').evaluateAll(words=>{
  const pen=document.createElement('canvas').getContext('2d');
  return words.filter(word=>{
   const style=getComputedStyle(word),frame=word.parentElement.getBoundingClientRect(),mark=document.createElement('i');
   mark.style.cssText='display:inline-block;width:0;height:0';word.append(mark);const baseline=mark.getBoundingClientRect().bottom;mark.remove();
   pen.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;const ink=pen.measureText(word.textContent);
   return baseline-ink.actualBoundingBoxAscent<frame.top-0.5||baseline+ink.actualBoundingBoxDescent>frame.bottom+0.5;
  }).map(word=>word.textContent);
 });
 await expect.poll(cut).toEqual([]);
});
// Words that stand outside the phone screen. Only what a finger can scroll sideways is left out. A card that a fast scroll has
// skipped slides in when it is seen, so the first one found is brought to the middle of the screen before the next look.
const cutWords=()=>{const cut=[...document.querySelectorAll('main *')].filter(element=>{
 if(![...element.childNodes].some(node=>node.nodeType===3&&node.textContent.trim())||element.closest('[aria-hidden=true],svg'))return false;
 for(let parent=element;parent&&parent.tagName!=='MAIN';parent=parent.parentElement)if(/auto|scroll/.test(getComputedStyle(parent).overflowX))return false;
 const words=document.createRange();words.selectNodeContents(element);const box=words.getBoundingClientRect();
 return box.width>0&&(box.right>innerWidth+1||box.left<-1);
});cut[0]?.scrollIntoView({block:'center'});return cut.map(element=>element.textContent.trim().slice(0,40));};
for(const language of ['en','bn']) test(`phone, ${language}: no page is wider than the screen and no word is cut at the side`,async({page})=>{
 test.setTimeout(180_000);
 await page.addInitScript(value=>localStorage.setItem('eds-language',value),language);
 await page.setViewportSize({width:390,height:844});
 const width=()=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
 for(const route of [...paths,'/services/dental-implants','/blog/clear-aligners-vs-metal-braces']){
  await page.goto(route);await expect(page.getByRole('main').getByRole('heading').first()).toBeVisible();await page.waitForTimeout(300);
  expect(await width(),`${route}, cards still waiting`).toBeLessThanOrEqual(0);
  await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}});
  await expect.poll(()=>page.evaluate(cutWords),{message:route,timeout:15_000}).toEqual([]);
  expect(await width(),route).toBeLessThanOrEqual(0);
 }
 // The search above must be able to find something: push one heading out of the screen.
 await page.getByRole('main').getByRole('heading').first().evaluate(heading=>{heading.style.transform='translateX(200px)';});
 await expect.poll(async()=>(await page.evaluate(cutWords)).length).toBeGreaterThan(0);
});
test('protected routes do not open a clinical portal',async({page})=>{
 await page.goto('/admin');await expect(page).toHaveURL(/\/login$/);
 await page.goto('/dashboard');await expect(page).toHaveURL(/\/login$/);
});
