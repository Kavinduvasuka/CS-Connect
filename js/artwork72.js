import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.95.3';
const db=createClient(window.CSConfig.url,window.CSConfig.key,{auth:{storageKey:'cs-live-auth-v1',storage:sessionStorage}}), $=id=>document.getElementById(id);let root=null, me,role,tab='tasks',busy=false;
const e=(tag,text,parent)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(parent)parent.append(n);return n};
const tell=t=>$('notice').textContent=t;const checked=async p=>{const {data,error}=await p;if(error)throw Error(error.message);return data};
const btn=(p,t,fn)=>{const b=e('button',t,p);b.type='button';b.onclick=()=>run(fn);return b};
async function run(fn){if(busy)return;busy=true;root.parentElement.querySelectorAll('button').forEach(b=>b.disabled=true);try{await fn()}catch(x){tell(x.message)}finally{busy=false;root.parentElement.querySelectorAll('button').forEach(b=>b.disabled=false)}}
function field(p,t,type='text',val=''){const l=e('label',t,p),i=e(type==='textarea'?'textarea':'input',null,l);if(type!=='textarea')i.type=type;i.value=val;return i}
function select(p,t,opts){const s=e('select',null,e('label',t,p));for(const [v,l] of opts){const o=e('option',l,s);o.value=v}return s}
function file(p,t,multi=false){const i=field(p,t,'file');i.multiple=multi;return i}
const nice=s=>s.replaceAll('_',' ').replaceAll('-',' ');
function valid(i){if(!i.value.trim())throw Error('Complete the required fields.');return i.value.trim()}
async function upload(bucket,folder,f){if(!f||f.size>50*1024*1024)throw Error('Select a file under 50 MB.');const path=`${me.id}/${folder}/${crypto.randomUUID()}-${f.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`;await checked(db.storage.from(bucket).upload(path,f,{upsert:false}));return path}
async function download(bucket,path){const blob=await checked(db.storage.from(bucket).download(path)),url=URL.createObjectURL(blob),a=e('a',null,document.body);a.href=url;a.download=path.split('/').pop().replace(/^[0-9a-f-]{36}-/,'');a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function fileRow(p,bucket,path){const r=e('div',null,p);r.className='file';e('span',path.split('/').pop().replace(/^[0-9a-f-]{36}-/,''),r);btn(r,'Download',()=>download(bucket,path));if(/\.(png|jpe?g|webp|pdf)$/i.test(path))btn(r,'Preview / print PDF',async()=>{const blob=await checked(db.storage.from(bucket).download(path)),url=URL.createObjectURL(blob);const d=e('dialog',null,document.body);d.style.cssText='width:min(95vw,950px);max-height:90vh';const close=e('button','Close',d);close.onclick=()=>d.close();if(/\.pdf$/i.test(path)){const a=e('a','Open PDF',d);a.href=url;a.target='_blank';a.rel='noopener'}else{const img=e('img',null,d);img.src=url;img.style.cssText='display:block;width:100%;max-height:70vh;object-fit:contain';const print=e('button','Print / Save as PDF',d);print.onclick=()=>{const w=open('','_blank');if(!w){tell('Allow pop-ups to print.');return}const im=w.document.createElement('img');im.src=url;im.style.maxWidth='100%';w.document.body.append(im);im.onload=()=>w.print()}}d.onclose=()=>{URL.revokeObjectURL(url);d.remove()};d.showModal()})}
async function refresh(){root.replaceChildren();if(tab==='assets')return assets();if(tab==='new')return create();const rows=await checked(db.from('cs_artwork72').select('*').order('created_at',{ascending:false}));const profileIds=[...new Set(rows.flatMap(a=>[a.creator,a.designer]).filter(Boolean))];const profiles=profileIds.length?await checked(db.from('profiles').select('id,full_name,role').in('id',profileIds)):[];const profileMap=new Map(profiles.map(p=>[p.id,p]));const search=field(root,'Search tasks');const list=e('div',null,root);function render(){list.replaceChildren();for(const a of rows.filter(x=>(x.title+' '+x.status).toLowerCase().includes(search.value.toLowerCase())))card(list,a,profileMap.get(a.creator),profileMap.get(a.designer));if(!list.children.length)e('p','No tasks found.',list)}search.oninput=render;render();tell('Workspace ready.')}
async function create(){const people=await checked(db.from('profiles').select('id,full_name').eq('role','designer').eq('status','active').order('full_name'));const f=e('form',null,root);f.onsubmit=x=>x.preventDefault();e('h2','New Design Task',f);const title=field(f,'Design title'),designer=select(f,'Designer',people.map(p=>[p.id,p.full_name])),type=select(f,'Design type',['Poster','Banner','Certificate','Social post','Video','Other'].map(x=>[x,x])),dim=field(f,'Dimensions'),deadline=field(f,'Deadline','datetime-local'),brief=field(f,'Instructions / priority','textarea'),ref=file(f,'Optional reference file');btn(f,'Assign design',async()=>{const row={title:valid(title),designer:valid(designer),design_type:type.value,dimensions:valid(dim),deadline:new Date(valid(deadline)).toISOString(),brief:valid(brief)};if(ref.files[0])row.reference_path=await upload('cs-artwork72','reference',ref.files[0]);await checked(db.from('cs_artwork72').insert(row).select('id').single());tab='tasks';await refresh();tell('Task created.')})}
function card(p,a,creator,designer){const c=e('article',null,p);e('h2',a.title,c);e('p','Assigned to: '+(designer?.full_name||'Unknown designer'),c);const assignedRole=creator?({'marketing':'Marketing Head','super_admin':'Super Admin','president':'President','vice-president':'Vice President'}[creator.role]||nice(creator.role)):'Unknown role';e('p','Assigned by: '+(creator?.full_name||'Unknown account')+' · '+assignedRole,c);e('span',nice(a.status),c).className='tag';e('p',`${a.design_type} · ${a.dimensions}\nDeadline: ${new Date(a.deadline).toLocaleString()}\n${a.brief}`,c);if(a.comments)e('p','Latest comment: '+a.comments,c);e('p','Lecturer review: '+nice(a.lecturer_status||'not_sent'),c);if(a.president_comment)e('p','President / VP / Super Admin comment: '+a.president_comment,c);if(a.lecturer_comment)e('p','Lecturer comment: '+a.lecturer_comment,c);if(a.reference_path&&role!=='social-media')fileRow(c,'cs-artwork72',a.reference_path);if(role!=='social-media'||['forwarded','published'].includes(a.status))for(const path of a.files||[])fileRow(c,'cs-artwork72',path);if(a.caption)e('p',`${a.platform}: ${a.caption}`,c);if(a.published_url)e('p','Published: '+a.published_url,c);const actions=e('div',null,c);actions.className='actions';const comment=field(c,['president','vice-president','super_admin'].includes(role)?'President review comment':role==='faculty-reviewer'?'Lecturer review comment':'Review / submission comments','textarea');if(role==='social-media')comment.parentElement.hidden=true;async function change(status,extra={}){if(['revision','rejected'].includes(status)&&!comment.value.trim())throw Error('Enter a reason for revision or rejection.');let q=db.from('cs_artwork72').update({status,comments:comment.value.trim(),...extra}).eq('id',a.id).eq('status',a.status);if(a.lecturer_status)q=q.eq('lecturer_status',a.lecturer_status);await checked(q.select('id').single());await refresh();tell('Saved: '+nice(status))}if(['marketing','super_admin'].includes(role)){btn(actions,'Delete task',async()=>{if(!confirm('Delete this design task permanently? This action cannot be undone.'))return;const paths=[a.reference_path,...(Array.isArray(a.files)?a.files:[]),...(Array.isArray(a.history)?a.history.flatMap(h=>Array.isArray(h.files)?h.files:[]):[])].filter(x=>typeof x==='string'&&x.trim());await checked(db.from('cs_artwork72').delete().eq('id',a.id).select('id').single());let cleanupError=null;if(paths.length){const result=await db.storage.from('cs-artwork72').remove([...new Set(paths)]);cleanupError=result.error}await refresh();tell(cleanupError?'Task deleted, but some uploaded files could not be removed: '+cleanupError.message:'Task and uploaded files deleted.')})}
if(role==='designer'&&['assigned','revision','in_progress'].includes(a.status)){if(a.status!=='in_progress')btn(actions,'Start work',()=>change('in_progress'));const files=file(c,'Submit artwork files (PNG, PDF, PSD, AI, ZIP)',true);btn(c,'Submit artwork',async()=>{if(!files.files.length)throw Error('Select artwork first.');const paths=[];for(const f of files.files)paths.push(await upload('cs-artwork72',a.id,f));await change('submitted',{files:paths})})}
if(role==='marketing'&&a.status==='submitted'){btn(actions,'Request revision',()=>change('revision'));btn(actions,'Send to President',()=>change('pending_approval'))}
if(['president','vice-president','super_admin'].includes(role)&&a.status==='pending_approval'){btn(actions,'Approve for publishing',()=>change('approved'));btn(actions,'Request revision',()=>change('revision'));btn(actions,'Reject',()=>change('rejected'))}
if(['president','vice-president','super_admin'].includes(role)&&a.status==='approved'&&a.lecturer_status==='not_sent')btn(actions,'Send to Lecturers (optional)',()=>change('approved',{lecturer_status:'pending'}));
if(['president','vice-president','super_admin'].includes(role)&&a.status==='approved'&&a.lecturer_status==='rejected')btn(actions,'Return to Designer for revision',()=>change('revision'));
if(role==='faculty-reviewer'&&['approved','forwarded','published'].includes(a.status)&&a.lecturer_status==='pending'){btn(actions,'Approve artwork',()=>change(a.status,{lecturer_status:'approved'}));btn(actions,'Reject artwork',()=>{if(!comment.value.trim())throw Error('Enter a rejection comment.');return change(a.status,{lecturer_status:'rejected'})})}
if(role==='marketing'&&a.status==='approved'){const platform=select(c,'Platform',['Instagram','Facebook','TikTok','Other'].map(x=>[x,x])),caption=field(c,'Caption / publishing instructions','textarea');btn(c,'Forward approved artwork',()=>change('forwarded',{platform:platform.value,caption:caption.value}))}
if(role==='social-media'&&a.status==='forwarded'){

    const feedback=e('p','',c);

    feedback.setAttribute('role','status');

    let saving=false;

    btn(c,'Mark Published',async()=>{

        if(saving)return;

        saving=true;

        feedback.style.color='#38bdf8';
        feedback.textContent='Updating status...';

        try{

            await checked(
                db.from('cs_artwork72')
                .update({status:'published'})
                .eq('id',a.id)
                .eq('status','forwarded')
                .select('id,status')
                .single()
            );

        }catch(err){

            saving=false;

            feedback.style.color='#fca5a5';
            feedback.textContent=
                'Update failed: '+err.message;

            return;
        }

        feedback.style.color='#6ee7b7';

        feedback.textContent='Published successfully!';

        try{

            await refresh();

            tell('Artwork marked as published successfully.');

        }catch(err){

            feedback.textContent=
                'Published successfully. Refresh the page.';
        }
    });
}

const h=e('details',null,c);e('summary','Submission and approval history',h);for(const row of a.history||[]){e('p',`${nice(row.actor_role||'reviewer')} · ${nice(row.status)}${row.lecturer_status?' / Lecturer: '+nice(row.lecturer_status):''} · ${new Date(row.at).toLocaleString()}\n${row.comments||''}`,h);if(role!=='faculty-reviewer'&&(role!=='social-media'||['forwarded','published'].includes(a.status)))for(const path of row.files||[])fileRow(h,'cs-artwork72',path)}}
async function assets(){e('h2','Brand asset library',root);if(role==='super_admin'){const f=e('form',null,root);f.onsubmit=x=>x.preventDefault();const n=field(f,'Asset name'),cat=select(f,'Category',['Society logos','ICBT logos','University logos','Templates','Guidelines','Other'].map(x=>[x,x])),pick=file(f,'Original file');btn(f,'Add to library',async()=>{const name=valid(n);if(!pick.files[0])throw Error('Select a file.');const path=await upload('cs-brand72','library',pick.files[0]);await checked(db.from('cs_brand72').insert({name,category:cat.value,path}).select('id').single());await refresh();tell('Asset added.')})}const rows=await checked(db.from('cs_brand72').select('*').order('name'));const search=field(root,'Search brand assets');const list=e('div',null,root);function render(){list.replaceChildren();for(const a of rows.filter(x=>(x.name+' '+x.category).toLowerCase().includes(search.value.toLowerCase()))){const c=e('article',null,list);e('h3',a.name,c);e('p',a.category,c);fileRow(c,'cs-brand72',a.path);if(role==='super_admin')btn(c,'Remove from library',async()=>{if(confirm('Remove this library entry?')){await checked(db.from('cs_brand72').delete().eq('id',a.id));await refresh()}})}}search.oninput=render;render()}
async function init(){const {data,error}=await db.auth.getUser();if(error||!data.user)throw Error('Sign in through CS Connect first.');me=await checked(db.from('profiles').select('id,full_name,role,status').eq('id',data.user.id).single());role=me.role;const routes={'marketing':'../portals/marketing.html','designer':'../portals/designer.html','president':'../portals/leadership.html','vice-president':'../portals/leadership.html','social-media':'../portals/social-media.html','super_admin':'../admin/super-admin.html','faculty-reviewer':'../portals/lecturer.html'};if(me.status!=='active'||!routes[role])throw Error('You do not have access to this workspace.');$('identity').textContent=me.full_name+' · '+nice(role);const nav=$('tabs');const switcher=(t,l)=>{
 const b=btn(nav,l,async()=>{tab=t;await refresh()});
 b.className='cs-artwork-tab';
 b.style.setProperty('display','inline-flex','important');
 b.style.setProperty('visibility','visible','important');
 b.style.alignItems='center';
 b.style.justifyContent='center';
 b.style.flex='1 1 auto';
 b.style.minWidth='110px';
 b.style.minHeight='44px';
 b.style.padding='10px 15px';
 b.style.margin='0';
 b.style.border='1px solid #385674';
 b.style.borderRadius='10px';
 b.style.background='#172b42';
 b.style.color='#eaf3ff';
 b.style.whiteSpace='nowrap';
 return b;
};switcher('tasks','Design Tasks');if(['marketing','super_admin'].includes(role))switcher('new','New Task');if(['marketing','designer','super_admin'].includes(role)){switcher('assets','Brand library');}await refresh()}
export async function mountArtwork(host,initial='tasks'){
 host.replaceChildren();const section=e('section',null,host);section.className='cs-artwork-inline';const identity=e('p','',section);identity.id='identity';const notice=e('p','Connectingâ€¦',section);notice.id='notice';const tabs=e('nav',null,section);tabs.id='tabs';
 tabs.style.setProperty('display','flex','important');
 tabs.style.setProperty('visibility','visible','important');
 tabs.style.setProperty('position','static','important');
 tabs.style.flexDirection='row';
 tabs.style.flexWrap='wrap';
 tabs.style.alignItems='center';
 tabs.style.gap='8px';
 tabs.style.width='100%';
 tabs.style.margin='0 0 16px';
 tabs.style.padding='0';
 tabs.style.background='transparent';
 tabs.style.border='0';
 tabs.style.boxShadow='none';
 tabs.style.zIndex='auto';
 root=e('section',null,section);root.id='workspace';tab=initial;await init();
}

