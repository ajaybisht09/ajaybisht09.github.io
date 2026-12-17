'use strict';
window.ASB = window.ASB || {};
ASB.projects = {
  filters: [['all','All Projects'],['insurance','Enterprise Insurance'],['healthcare','Healthcare'],['realtime','Real-Time Communication'],['events','Events'],['commerce','E-Commerce'],['hrms','HRMS']],
  matches(project, category) { return category === 'all' || project.category === category; },
  init(app, projects) {
    const grid = document.getElementById('project-grid');
    const filters = document.getElementById('project-filters');
    const dialog = document.getElementById('project-dialog');
    const target = document.getElementById('dialog-content');
    const close = document.getElementById('dialog-close');
    if (!grid || !filters || !dialog || !target || !close) return;
    const { el, icon, chips, list } = app;
    let opener = null;
    const cards = [];
    projects.forEach((project, index) => {
      const card = el('article','panel project-card reveal' + (project.current?' current':''));
      card.dataset.category = project.category;
      const art = el('div','project-art');
      const img = el('img');
      img.src = app.asset(project.illustration);
      img.alt = 'Conceptual illustration for ' + project.name;
      img.width = 800; img.height = 450; img.loading = project.current ? 'eager' : 'lazy';
      img.addEventListener('error',()=>{img.hidden=true; art.append(el('span','project-index','Illustration unavailable'));},{once:true});
      art.append(img,el('span','project-index',String(index+1).padStart(2,'0')));
      const body = el('div','project-content');
      if(project.current) body.append(el('span','current-badge','CURRENT PROJECT'));
      body.append(el('p','project-industry',project.industry),el('h3','',project.name),el('p','project-subtitle',project.subtitle),el('p','project-description',project.description),chips(project.stack));
      const details = el('details'); details.append(el('summary','','Key contributions'),list(project.contributions));
      const button = el('button','case-button','View Case Study'); button.type='button'; button.append(icon('external'));
      button.addEventListener('click',()=>{
        opener = button;
        target.replaceChildren(el('p','project-industry',project.industry));
        const title=el('h2','',project.name); title.id='case-title';
        target.append(title,el('p','project-subtitle',project.subtitle),el('h3','','Project overview & business purpose'),el('p','',project.description),
          el('h3','','Technology stack'),chips(project.stack),el('h3','','Developer contributions'),list(project.contributions),
          el('h3','','Engineering challenges'),el('p','',project.challenge),el('h3','','Implementation highlights & technical capabilities'),el('p','',project.technical),
          el('p','disclaimer','Project descriptions are high-level professional summaries. Illustrations are conceptual, not actual confidential application screenshots.'));
        dialog.showModal(); document.body.style.overflow='hidden'; close.focus();
      });
      body.append(details,button); card.append(art,body); grid.append(card); cards.push({card,project});
    });
    app.filters(filters,this.filters,category=>{
      cards.forEach(({card,project})=>{
        card.hidden=!this.matches(project,category);
        if(!card.hidden) ASB.animations.reveal(card);
      });
    });
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.addEventListener('keydown',event=>{
      if(event.key!=='Tab')return;
      const focusable=[...dialog.querySelectorAll('button:not([disabled]),a[href],summary,input,textarea,[tabindex="0"]')].filter(x=>x.getClientRects().length);
      if(!focusable.length)return;
      const first=focusable[0],last=focusable.at(-1);
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    });
    dialog.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus();opener=null;target.replaceChildren();});
  }
};
