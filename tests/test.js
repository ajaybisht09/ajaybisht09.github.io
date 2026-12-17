'use strict';
(() => {
  const data=window.PORTFOLIO_DATA,app=window.ASB;
  const results=document.getElementById('results');
  const fixture=document.getElementById('fixture');
  const summary=document.getElementById('summary');
  const required=['navigation','menu-toggle','theme-toggle','role-text','profile-image','initials','highlights','about-copy','capabilities','skill-filters','skill-grid','career','project-filters','project-grid','project-dialog','dialog-content','dialog-close','workflow','workflow-description','ai-tools','services-grid','education-card','copy-email','copy-status','contact-form','form-status','back-top','year'];
  function check(condition,message='Assertion failed'){if(!condition)throw Error(message);}
  function run(){
    results.replaceChildren();fixture.replaceChildren();
    const cases=[
      ['Six unique projects with current MeshVI and supported data',()=>{check(data.projects.length===6);check(new Set(data.projects.map(p=>p.id)).size===6);check(data.projects.filter(p=>p.current).length===1&&data.projects[0].current);check(data.projects.every(p=>p.name&&p.illustration&&p.stack.length&&p.contributions.length&&p.challenge));}],
      ['Skill categories and JavaScript backend',()=>{check(data.skills.length===8);check(new Set(data.skills.map(s=>s.category)).size===8);check(data.skills.find(s=>s.category==='backend').items.includes('Node.js'));check(!data.skills.find(s=>s.category==='frontend').items.includes('Node.js'));}],
      ['Project category filter logic',()=>{check(data.projects.filter(p=>app.projects.matches(p,'all')).length===6);app.projects.filters.slice(1).forEach(([category])=>check(data.projects.filter(p=>app.projects.matches(p,category)).length===1));}],
      ['Actual project cards render and filter in a DOM fixture',()=>{const create=(tag,id)=>{const node=app.el(tag);node.id=id;return node;};const grid=create('div','project-grid'),filters=create('div','project-filters'),dialog=create('dialog','project-dialog'),content=create('div','dialog-content'),close=create('button','dialog-close');dialog.append(close,content);fixture.append(grid,filters,dialog);try{app.projects.init(app,data.projects.map(project=>({...project,illustration:project.illustration})));check(grid.querySelectorAll('.project-card').length===6);check(grid.querySelectorAll('.project-card.current').length===1);filters.querySelector('[data-filter="healthcare"]').click();check([...grid.children].filter(card=>!card.hidden).length===1);filters.querySelector('[data-filter="all"]').click();check([...grid.children].filter(card=>!card.hidden).length===6);}finally{grid.remove();filters.remove();dialog.remove();}}],
      ['Default theme and switching',()=>{check(app.theme.resolve(null,true)==='light');check(app.theme.resolve('dark',true)==='dark');check(app.theme.toggle('dark')==='light'&&app.theme.toggle('light')==='dark');}],
      ['Filter buttons are keyboard-accessible and update selection',()=>{const host=app.el('div');fixture.append(host);let selected='';app.filters(host,[['all','All'],['insurance','Insurance']],value=>selected=value);host.querySelectorAll('button')[1].click();check(selected==='insurance');check(host.querySelectorAll('button')[1].getAttribute('aria-pressed')==='true');host.remove();}],
      ['Contact email validation and form field validation',()=>{check(app.contact.validEmail('person@example.com'));check(!app.contact.validEmail('not-an-email'));check(!app.contact.validEmail('a@b.com?bcc=x@y.com'));check(app.contact.validate({name:'Recruiter',email:'person@example.com',subject:'Role',message:'Hello'}));check(!app.contact.validate({name:' ',email:'person@example.com',subject:'Role',message:'Hello'}));}],
      ['Contact mailto is encoded without sending',()=>{const url=app.contact.mailto('person@example.com',{name:'Recruiter',email:'x@example.com',subject:'Role & team',message:'Hello\nthere'});check(url.startsWith('mailto:person@example.com?subject=Role%20%26%20team'));check(url.includes('%0D%0A'));check(app.contact.mailto('bad',{})==='');}],
      ['Missing configuration and unsafe URL handling',()=>{const empty=app.normalize({});check(!empty.email&&!empty.github&&!empty.linkedin&&!empty.resume);check(!app.secureUrl('javascript:alert(1)'));check(!app.secureUrl('https://github.com.example.org',['github.com']));check(!app.asset('assets/../private.pdf'));}],
      ['Central account link binding, hide/unhide',()=>{const links=Array.from({length:3},()=>{const link=app.el('a');link.dataset.link='github';fixture.append(link);return link;});app.bindLinks(data,app.normalize(data));check(links.every(link=>link.hidden&&!link.hasAttribute('href')));app.bindLinks(data,app.normalize({...data,social:{...data.social,github:'https://github.com/example-user'}}));check(links.every(link=>!link.hidden&&link.href==='https://github.com/example-user'));links.forEach(link=>link.remove());}],
      ['Profile fallback without a photograph',()=>{const image=app.el('img'),initials=app.el('div','','ASB');fixture.append(image,initials);app.profile(image,initials,{photo:'',isPhoto:false},data.developer.name);check(image.hidden&&!initials.hidden);image.remove();initials.remove();}],
      ['Real profile photo is configured',()=>{const normalized=app.normalize(data);check(normalized.isPhoto===true);check(normalized.photo==='assets/images/profile.jpg');}],
      ['Required data and resume configuration',()=>{const normalized=app.normalize(data);check(normalized.resume.endsWith('.pdf'));check(normalized.linkedin&&normalized.email&&normalized.phone);check(data.education.degree==='Bachelor of Science (BS)');}]
    ];
    let passes=0;
    for(const [label,test] of cases){let row;try{test();passes++;row=app.el('li','pass','PASS — '+label);}catch(error){row=app.el('li','fail','FAIL — '+label+': '+error.message);}results.append(row);}
    summary.textContent=passes+' / '+cases.length+' browser checks passed.';
  }
  document.getElementById('run-tests').addEventListener('click',run);
  document.getElementById('html-file').addEventListener('change',async event=>{
    const status=document.getElementById('file-status'),file=event.target.files[0];if(!file)return;
    try{
      const markup=await file.text(),doc=new DOMParser().parseFromString(markup,'text/html');
      const missing=required.filter(id=>!doc.getElementById(id));
      const direct=[...doc.querySelectorAll('a[href]')].filter(a=>/^(mailto:|tel:|https:\/\/(www\.)?(github|linkedin)\.com)/i.test(a.getAttribute('href')));
      const downloads=doc.querySelectorAll('[data-link="resume"]').length;
      const github=doc.querySelectorAll('[data-link="github"]').length;
      const passed=!missing.length&&!direct.length&&downloads===3&&github===3;
      status.textContent=passed?'PASS — required DOM elements, three resume links, three GitHub bindings and no hardcoded account links.':'FAIL — missing: '+missing.join(', ')+'; direct account links: '+direct.length+'; resume links: '+downloads+'; GitHub links: '+github;
    }catch(error){status.textContent='Unable to read file: '+error.message;}
  });
  run();
})();
