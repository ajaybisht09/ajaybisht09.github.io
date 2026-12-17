'use strict';
window.ASB = window.ASB || {};
(function (app) {
  const paths = {
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',external:'<path d="M7 17 17 7M7 7h10v10"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',layers:'<path d="m12 3 10 6-10 6L2 9zM2 13l10 6 10-6M2 17l10 6 10-6"/>',shield:'<path d="m12 2 8 4v6c0 5-8 10-8 10s-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/>',activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',layout:'<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 8h20M8 8v13"/>',database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>',cloud:'<path d="M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 3 4 4 0 1 1 0 7z"/>',spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 4 3-4 3m7 0h5"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',phone:'<path d="M7 3H3v4c0 8 6 14 14 14h4v-5l-5-2-2 3a13 13 0 0 1-7-7l3-2z"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',linkedin:'<path d="M5 9v12M5 4v1M10 21V9m0 5c0-7 9-7 9 0v7"/><rect x="2" y="2" width="20" height="20" rx="3"/>',github:'<path d="M8 19c-4 1-4-2-6-2m14 5v-4a4 4 0 0 0-1-3c3-.3 6-1.5 6-6a5 5 0 0 0-1.3-3.5c.2-.8.2-1.7-.1-2.5 0 0-1-0.3-3.5 1.4a12 12 0 0 0-8.2 0C5.4 2.7 4.4 3 4.4 3c-.3.8-.3 1.7-.1 2.5A5 5 0 0 0 3 9c0 4.5 3 5.7 6 6a4 4 0 0 0-1 3v4"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',book:'<path d="M12 5C8 2 3 3 2 5v15c3-2 7-2 10 0 3-2 7-2 10 0V5c-1-2-6-3-10 0v15"/>',globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>'
  };
  app.el=(tag,cls='',text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
  app.icon=name=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    Object.entries({'aria-hidden':'true',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.65','stroke-linecap':'round','stroke-linejoin':'round'}).forEach(([k,v])=>svg.setAttribute(k,v));
    // Only predefined, trusted icon markup is selected. No configuration text is injected.
    svg.innerHTML=Object.hasOwn(paths,name)?paths[name]:paths.code;
    return svg;
  };
  app.iconBox=name=>{const box=app.el('div','icon-box');box.append(app.icon(name));return box;};
  app.chips=items=>{const container=app.el('div','chips');items.forEach(item=>container.append(app.el('span','chip',item)));return container;};
  app.list=items=>{const list=app.el('ul','checklist');items.forEach(item=>list.append(app.el('li','',item)));return list;};
  app.filters=(container,options,onChange)=>{
    options.forEach(([value,label],index)=>{
      const button=app.el('button','filter',label);button.type='button';button.dataset.filter=value;button.setAttribute('aria-pressed',String(index===0));
      button.addEventListener('click',()=>{container.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));onChange(value);});
      container.append(button);
    });
  };
  app.secureUrl=(value,hosts)=>{
    if(typeof value!=='string'||!value.trim())return '';
    try{const url=new URL(value.trim());if(url.protocol!=='https:'||url.username||url.password|| (hosts&&!hosts.includes(url.hostname.toLowerCase())))return '';return url.href;}catch(_){return '';}
  };
  app.asset=value=>typeof value==='string'&&/^assets\/[A-Za-z0-9._/-]+$/.test(value)&&!value.split('/').some(x=>x==='..'||x==='.')?value:'';
  app.normalize=(data={})=>{
    const email=ASB.contact.validEmail(data.contact?.email)?data.contact.email.trim():'';
    const rawPhone=String(data.contact?.phone||'').trim();
    const phone=/^\+?[\d ()-]{5,25}$/.test(rawPhone)&&rawPhone.replace(/\D/g,'').length>=5?rawPhone:'';
    return {email,phone,github:app.secureUrl(data.social?.github,['github.com','www.github.com']),linkedin:app.secureUrl(data.social?.linkedin,['linkedin.com','www.linkedin.com']),resume:app.asset(data.website?.resumePath),photo:app.asset(data.website?.profileImage),isPhoto:data.website?.profileIsPhoto===true,siteUrl:app.secureUrl(data.website?.siteUrl),socialImage:app.asset(data.website?.socialImage)||app.secureUrl(data.website?.socialImage)};
  };
  app.bindLinks=(data,settings)=>{
    document.querySelectorAll('[data-text]').forEach(node=>{
      const value=node.dataset.text.split('.').reduce((obj,key)=>obj?.[key],data);
      if(typeof value==='string')node.textContent=value;
    });
    const links={email:settings.email?'mailto:'+settings.email:'',phone:settings.phone?'tel:'+settings.phone.replace(/[^+\d]/g,''):'',linkedin:settings.linkedin,github:settings.github,resume:settings.resume};
    Object.entries(links).forEach(([key,url])=>{
      document.querySelectorAll('[data-link="'+key+'"]').forEach(node=>{if(url)node.setAttribute('href',url);else node.removeAttribute('href');node.hidden=!url;});
      document.querySelectorAll('[data-link-group="'+key+'"]').forEach(node=>node.hidden=!url);
    });
    ['email','phone'].forEach(key=>document.querySelectorAll('[data-value="'+key+'"]').forEach(node=>node.textContent=settings[key]));
  };
  app.profile=(image,initials,settings,name)=>{
    if(!image||!initials)return;
    const fallback=()=>{image.hidden=true;initials.hidden=false;};
    fallback();
    if(!settings.photo||!settings.isPhoto)return;
    image.alt='Portrait of '+name;
    image.addEventListener('load',()=>{image.hidden=false;initials.hidden=true;},{once:true});
    image.addEventListener('error',fallback,{once:true});
    image.src=settings.photo;
  };
  app.brandAvatars=(settings)=>{
    document.querySelectorAll('.brand-mark').forEach(mark=>{
      const image=mark.querySelector('.brand-avatar'),initials=mark.querySelector('.brand-initials');
      if(!image||!initials)return;
      const show=()=>{image.hidden=false;initials.hidden=true;mark.classList.add('has-photo');};
      const fallback=()=>{image.hidden=true;initials.hidden=false;mark.classList.remove('has-photo');};
      if(!settings.photo||!settings.isPhoto){fallback();return;}
      image.addEventListener('load',show,{once:true});
      image.addEventListener('error',fallback,{once:true});
      image.src=settings.photo;
      if(image.complete&&image.naturalWidth>0)show();
    });
  };
  app.seo=(data,settings)=>{
    if(settings.siteUrl){
      const canonical=document.createElement('link');canonical.rel='canonical';canonical.href=settings.siteUrl;document.head.append(canonical);
      const meta=document.createElement('meta');meta.setAttribute('property','og:url');meta.content=settings.siteUrl;document.head.append(meta);
    }
    if(settings.socialImage){
      const base=settings.siteUrl?(settings.siteUrl.endsWith('/')?settings.siteUrl:settings.siteUrl+'/'):document.baseURI;
      const url=new URL(settings.socialImage,base).href;
      document.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]').forEach(meta=>meta.content=settings.siteUrl?url:settings.socialImage);
    }
    const schema=document.getElementById('person-schema');
    if(schema){try{const person=JSON.parse(schema.textContent);person.name=data.developer.name;person.jobTitle=data.developer.title;person.sameAs=[settings.linkedin,settings.github].filter(Boolean);if(settings.siteUrl)person.url=settings.siteUrl;schema.textContent=JSON.stringify(person);}catch(_){}}
  };
  app.render=(data)=>{
    const mount=(id,node)=>document.getElementById(id)?.append(node);
    const highlight=[['activity',data.developer.experience,'Years of experience'],['layers',String(data.projects.length).padStart(2,'0'),'Featured projects'],['globe',String(new Set(data.projects.map(p=>p.category)).size).padStart(2,'0'),'Industry domains'],['code','Full stack','Engineering expertise']];
    highlight.forEach(([icon,value,label])=>{const panel=app.el('article','panel highlight');const info=app.el('div');info.append(app.el('strong','',value),app.el('small','',label));panel.append(app.icon(icon),info);mount('highlights',panel);});
    data.developer.about.forEach(text=>mount('about-copy',app.el('p','',text)));
    function cards(items,id,cls){items.forEach((item,index)=>{const card=app.el('article','panel '+cls+' reveal');if(cls==='service-card')card.append(app.el('span','card-num',String(index+1).padStart(2,'0')));card.append(app.iconBox(item.icon),app.el('h3','',item.title),app.el('p','',item.description));mount(id,card);});}
    cards(data.capabilities,'capabilities','mini-card');cards(data.services,'services-grid','service-card');
    const skillCards=[];
    data.skills.forEach(skill=>{const card=app.el('article','panel skill-card reveal');const heading=app.el('div','skill-heading');heading.append(app.iconBox(skill.icon),app.el('h3','',skill.title));card.append(heading,app.chips(skill.items));mount('skill-grid',card);skillCards.push({skill,card});});
    const skillFilters=document.getElementById('skill-filters');
    if(skillFilters)app.filters(skillFilters,[['all','All Skills'],['backend','Backend'],['frontend','Frontend'],['database','Database'],['architecture','Architecture'],['security','Security'],['cloud','Cloud'],['ai','AI Engineering'],['tools','Development Tools']],key=>skillCards.forEach(({skill,card})=>{card.hidden=key!=='all'&&skill.category!==key;if(!card.hidden)ASB.animations.reveal(card);}));
    const experience=data.experience;
    const timeline=app.el('aside','timeline reveal');timeline.append(app.el('p','label',experience.period),app.el('h3','',experience.title),app.el('p','',experience.company));
    const career=app.el('article','panel career-panel reveal');career.append(app.el('p','label','RESPONSIBILITIES'),app.list(experience.responsibilities));mount('career',timeline);mount('career',career);
    const education=document.getElementById('education-card');
    if(education){const info=app.el('div');info.append(app.el('p','label',data.education.specialization),app.el('h3','',data.education.degree),app.el('p','',data.education.college),app.el('p','',data.education.university),app.el('p','',data.education.description));education.append(app.iconBox('book'),info,app.el('span','period',data.education.period));}
    const workflow=document.getElementById('workflow'),description=document.getElementById('workflow-description');
    if(workflow&&description){data.ai.workflow.forEach(([step,detail],index)=>{const button=app.el('button','workflow-step');button.type='button';button.setAttribute('aria-pressed',String(index===0));button.append(app.el('span','',String(index+1).padStart(2,'0')),app.el('strong','',step));button.addEventListener('click',()=>{workflow.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));description.textContent=detail;});workflow.append(button);});description.textContent=data.ai.workflow[0]?.[1]||'';}
    const tools=document.getElementById('ai-tools');if(tools)data.ai.tools.forEach(tool=>tools.append(app.el('span','chip',tool)));
  };
  app.init=()=>{
    const data=window.PORTFOLIO_DATA;
    if(!data?.developer||!Array.isArray(data.projects)||!Array.isArray(data.skills))return;
    document.querySelectorAll('[data-icon]').forEach(node=>node.append(app.icon(node.dataset.icon)));
    const settings=app.normalize(data);
    app.bindLinks(data,settings);app.seo(data,settings);app.render(data);
    app.profile(document.getElementById('profile-image'),document.getElementById('initials'),settings,data.developer.name);
    app.brandAvatars(settings);
    ASB.theme.init(app);ASB.projects.init(app,data.projects);ASB.navigation.init(app);ASB.animations.init(data.developer.roles);ASB.contact.init(settings.email);
    const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
  };
  // A test page can import the same modules and invoke pure helpers without starting the site.
  if(document.body?.dataset.testPage!=='true') app.init();
})(ASB);
