const {test,expect}=require('@playwright/test');
const base=process.env.CS_TEST_URL||'http://127.0.0.1:8000/';
const url=p=>new URL(p,base).href;
const portals=['admin/','portal/leadership/','portal/secretary/','portal/finance/','portal/marketing/','portal/social-media/','portal/designer/','portal/event-management/','portal/lecturer/','portal/member/','admin/super-admin.html','portals/leadership.html','portals/secretary.html','portals/finance.html','portals/marketing.html','portals/social-media.html','portals/designer.html','portals/event-management.html','portals/member.html'];
// Never submit real forms or mutate production records.
test('public website, content and navigation',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const res=await page.goto(url('index.html'));expect(res.status()).toBeLessThan(400);
 for(const id of ['home','about','board','events','membership','gallery','contact'])await expect(page.locator('#'+id)).toBeAttached();
 await expect(page.locator('#board-list .person').first()).toBeVisible({timeout:25000});
 await expect(page.locator('#gallery-list .cs-fg-card').first()).toBeVisible({timeout:25000});
 await expect(page.locator('#gallery-list .cs-fg-card')).toHaveCount(8);
 await expect(page.locator('#cs-pointer-halo,.cs-pointer-halo,#cs-floating-photo-dialog')).toHaveCount(0);
 expect(errors).toEqual([]);
});
test('gallery rotates and has no popup or pause',async({page})=>{
 await page.goto(url('index.html'));
 const img=page.locator('#gallery-list .cs-fg-card img').first();await expect(img).toBeVisible({timeout:25000});
 const first=await img.getAttribute('src');await expect.poll(()=>img.getAttribute('src'),{timeout:11000}).not.toBe(first);
 await img.click({force:true,timeout:5000});await expect(page.locator('#cs-floating-photo-dialog[open]')).toHaveCount(0);
 await expect(page.locator('#cs-gallery-controls').getByRole('button',{name:/pause/i})).toHaveCount(0);
});
test('AI input has no autocomplete and closes cleanly',async({page})=>{
 await page.goto(url('index.html'));await page.locator('#cs-ai-launch').click();
 const input=page.locator('#cs-ai-question');await expect(input).toHaveAttribute('autocomplete','off');await input.fill('local test only');
 await page.locator('#cs-ai-close').click();await page.locator('#cs-ai-launch').click();await expect(input).toHaveValue('');
});
test('login and registration forms render',async({page})=>{
 for(const path of ['login.html','register.html','login/','register/']){await page.goto(url(path));await expect(page.locator('#live-root input[type=password]')).toBeVisible({timeout:25000});}
});
for(const path of portals)test('anonymous portal guard: '+path,async({page})=>{
 const res=await page.goto(url(path));expect(res.status()).toBeLessThan(400);
 await expect(page).toHaveURL(/\/login\/(?:[?#].*)?$/,{timeout:25000});
 await expect(page.locator('#live-root input[type=password]')).toBeVisible({timeout:25000});
});
test('anonymous CMS cannot edit',async({page})=>{
 await page.goto(url('admin/public-content.html'));await expect(page.locator('#status')).toContainText(/sign in|restricted/i,{timeout:25000});await expect(page.locator('#editor')).toBeHidden();
});
test('mobile public layout has no horizontal overflow',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(url('index.html'));await expect(page.locator('#board-list .person').first()).toBeVisible({timeout:25000});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
 await page.locator('#menu').click();await expect(page.locator('#links')).toBeVisible();
});

test('registration shows and clears inline validation without submitting',async({page})=>{
 await page.goto(url('register/'));const email=page.locator('#live-root input[name=email]');await expect(email).toBeVisible({timeout:25000});await email.fill('invalid');await email.blur();await expect(email).toHaveAttribute('aria-invalid','true');await expect(page.locator('.cs-field-error').filter({hasText:'Enter a valid email address.'})).toBeVisible();await email.fill('example@example.com');await expect(email).toHaveAttribute('aria-invalid','false');const password=page.locator('#live-root input[name=password]');await password.fill('short');await password.blur();await expect(password).toHaveAttribute('aria-invalid','true');await password.fill('longer-example');await expect(password).toHaveAttribute('aria-invalid','false');
});
