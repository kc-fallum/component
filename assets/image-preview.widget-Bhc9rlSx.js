import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-CIpx4pnq.js";import{t as l}from"./query-DOHNhzf6.js";import{n as u,t as d}from"./base.widget-Cg9y5k8x.js";import{n as f}from"./when-WXBWJpxe.js";var p;function m(){return(m=e((()=>{p=`.image-preview{border:1px solid var(--color-border);border-radius:var(--radius-xl);background:var(--color-super-raised-bg);width:max-content;max-width:min(96vw,72rem);max-height:92vh;color:var(--color-text-primary);padding:0;overflow:hidden}.image-preview[open]{flex-direction:column;display:flex}.image-preview::backdrop{background:#000000b3}.image-preview:modal{overscroll-behavior:contain}.image-preview-header{justify-content:space-between;align-items:flex-start;gap:var(--space-4);padding:var(--space-4) var(--space-5);display:flex}.image-preview-header h2,.image-preview-header p{margin:0}.image-preview-header h2{font-size:var(--text-lg);font-weight:var(--font-semibold)}.image-preview-header p{margin-top:var(--space-1);color:var(--color-text-secondary);font-size:var(--text-sm)}.image-preview-close{padding:var(--space-2) var(--space-3);border:1px solid var(--color-border);border-radius:var(--radius-md);background:var(--surface-2);color:inherit;font:inherit;cursor:pointer;flex-shrink:0}.image-preview-close:focus-visible{outline:2px solid var(--color-identity);outline-offset:2px}.image-preview-image{object-fit:contain;max-width:min(96vw,72rem);max-height:calc(92vh - 5.5rem);display:block}`})))()}var h;function g(){return(g=e((()=>{i(),o(),u(),m(),h=class extends d{constructor(...e){super(...e),this.src=``,this.title=`Bildvorschau`,this.subtitle=``,this.alt=``}static{this.styles=[...d.styles,t(p)]}async open(e){e&&(e.src!==void 0&&(this.src=e.src),e.title!==void 0&&(this.title=e.title),e.subtitle!==void 0&&(this.subtitle=e.subtitle),e.alt!==void 0&&(this.alt=e.alt)),await this.updateComplete,this.dialog&&!this.dialog.open&&this.dialog.showModal()}close(){this.dialog?.open&&this.dialog.close()}render(){return r`
      <dialog class="image-preview" aria-labelledby="image-preview-title" closedby="any" @close=${this.handleClose}>
        <div class="image-preview-header">
          <div>
            <h2 id="image-preview-title">${this.title||`Bildvorschau`}</h2>
            ${f(this.subtitle,()=>r`<p>${this.subtitle}</p>`)}
          </div>
          <button
            type="button"
            class="image-preview-close"
            aria-label="Vorschau schließen"
            @click=${()=>this.close()}
          >
            Schließen
          </button>
        </div>
        <img class="image-preview-image" src=${this.src||n} alt=${this.alt||this.subtitle||this.title} />
      </dialog>
    `}handleClose(){this.dispatchEvent(new CustomEvent(`preview-close`,{bubbles:!0,composed:!0}))}},c([s({type:String})],h.prototype,`src`,void 0),c([s({type:String})],h.prototype,`title`,void 0),c([s({type:String})],h.prototype,`subtitle`,void 0),c([s({type:String})],h.prototype,`alt`,void 0),c([l(`dialog.image-preview`)],h.prototype,`dialog`,void 0),h=c([a(`image-preview`)],h)})))()}export{g as t};