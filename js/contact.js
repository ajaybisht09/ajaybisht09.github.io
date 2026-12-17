'use strict';
window.ASB = window.ASB || {};
ASB.contact = {
  validEmail(value) { return typeof value==='string' && /^[^\s@?&#\r\n]+@[^\s@?&#\r\n]+\.[^\s@?&#\r\n]+$/.test(value.trim()); },
  mailto(recipient, fields) {
    if(!this.validEmail(recipient)) return '';
    const subject=String(fields.subject||'').trim().replace(/[\r\n]+/g,' ');
    const body='Name: '+String(fields.name||'').trim()+'\r\nEmail: '+String(fields.email||'').trim()+'\r\n\r\n'+String(fields.message||'').trim();
    return 'mailto:'+recipient.trim()+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  },
  validate(fields) {
    return Boolean(String(fields.name||'').trim() && String(fields.name).length<=100 &&
      this.validEmail(fields.email) && String(fields.email).length<=254 &&
      String(fields.subject||'').trim() && String(fields.subject).length<=150 &&
      String(fields.message||'').trim() && String(fields.message).length<=3000);
  },
  init(email) {
    const form=document.getElementById('contact-form');
    const copy=document.getElementById('copy-email');
    const copyStatus=document.getElementById('copy-status');
    const status=document.getElementById('form-status');
    if(copy&&copyStatus) copy.addEventListener('click',async()=>{
      if(!this.validEmail(email))return;
      try { if(!navigator.clipboard?.writeText)throw Error(); await navigator.clipboard.writeText(email); copyStatus.textContent='Email address copied.'; }
      catch (_) {
        const temp=document.createElement('textarea');
        temp.value=email; temp.setAttribute('readonly','');temp.style.cssText='position:fixed;left:0;top:0;opacity:0';
        document.body.append(temp);temp.select();
        try {copyStatus.textContent=document.execCommand('copy')?'Email address copied.':'Copy manually: '+email;}
        catch (_) {copyStatus.textContent='Copy manually: '+email;}
        temp.remove();copy.focus();
      }
    });
    if(!form||!status)return;
    if(!this.validEmail(email)){form.querySelector('button[type=submit]').disabled=true;status.textContent='Contact email is not configured.';}
    form.addEventListener('input',event=>event.target.setCustomValidity?.(''));
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!this.validEmail(email))return;
      const fields={};
      ['name','email','subject','message'].forEach(key=>{
        const input=form.elements.namedItem(key);fields[key]=input.value.trim();
        input.setCustomValidity(fields[key]?'':'Please enter a value.');
      });
      const emailField=form.elements.namedItem('email');
      if(fields.email&&!this.validEmail(fields.email))emailField.setCustomValidity('Please enter a valid email address.');
      if(!form.reportValidity()||!this.validate(fields)){status.textContent='Please review the required fields and character limits.';return;}
      status.textContent='Opening your email application to prepare a draft. Review and send it from there. No message has been sent by this site.';
      window.location.href=this.mailto(email,fields);
    });
  }
};
