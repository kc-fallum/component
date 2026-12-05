import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-C4y0y8TS.js";import{n as l}from"./when-WXBWJpxe.js";import{n as u,t as d}from"./base.input-TYUSNMpr.js";import{n as f}from"./map-zJDtNh_9.js";var p;function m(){return(m=e((()=>{p=`.checklist-container{margin-top:var(--space-2);padding:var(--space-3);background-color:var(--color-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:var(--text-sm);transform-origin:top;animation:.3s cubic-bezier(.16,1,.3,1) forwards popup}@keyframes popup{0%{opacity:0;transform:translateY(-10px)scale(.95)}to{opacity:1;transform:translateY(0)scale(1)}}.checklist-title{font-weight:var(--font-semibold);margin-bottom:var(--space-2);color:var(--color-text-primary)}.requirements-list{gap:var(--space-1);flex-direction:column;margin:0;padding:0;list-style:none;display:flex}.requirement-item{align-items:flex-start;gap:var(--space-2);color:var(--color-text-secondary);line-height:var(--leading-normal);transition:color .2s cubic-bezier(.16,1,.3,1);display:flex}.requirement-item.met{color:var(--color-success)}.requirement-item.not-met{color:var(--color-text-secondary)}.requirement-icon{margin-top:var(--space-1);font-size:var(--text-xs);transition:color .2s cubic-bezier(.16,1,.3,1),transform .2s ease-in-out}.requirement-item.met .requirement-icon{color:var(--color-success);transform:scale(1.1)}.requirement-item.not-met .requirement-icon{color:var(--color-text-secondary)}`})))()}var h;function g(){return(g=e((()=>{i(),o(),u(),m(),h=class extends d{constructor(...e){super(...e),this.requirements=[],this.title=`Anforderungen`}static{this.styles=[...d.styles,t(p)]}render(){return!this.requirements||this.requirements.length===0?r`${n}`:this.requirements.filter(e=>!e.valid).length===0?r``:r`
      <div class="checklist-container" role="alert" aria-live="polite">
        ${l(this.title,()=>r`<div class="checklist-title">${this.title}</div>`)}
        <ul class="requirements-list">
          ${f(this.requirements,e=>r`
              <li class="requirement-item ${e.valid?`met`:`not-met`}">
                <i
                  class="fas ${e.valid?`fa-check`:`fa-times`} requirement-icon"
                  aria-hidden="true"
                ></i>
                <span>${e.message}</span>
              </li>
            `)}
        </ul>
      </div>
    `}},c([s({type:Array})],h.prototype,`requirements`,void 0),c([s({type:String})],h.prototype,`title`,void 0),h=c([a(`checklist-widget`)],h)})))()}export{g as t};