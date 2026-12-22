import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-CU8-gcmF.js";import{t as u}from"./query-DOHNhzf6.js";import{n as d,t as f}from"./base.widget-CxTAkUTo.js";import{n as p}from"./when-WXBWJpxe.js";import{t as m}from"./button.input-Da8eldC6.js";import{_ as h,g,n as _,t as v}from"./format-for-aria-BazfLEUj.js";import{n as y,t as b}from"./hotkey-juAsOgIe.js";import{r as x,t as S}from"./if-defined-C_V-C1Ku.js";import{n as C,t as w}from"./class-map-Cs4I5aWJ.js";var T;function E(){return(E=e((()=>{T=`.image-preview{width:max-content;max-width:min(calc(100vw - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px) - var(--space-4)), 72rem);border:1px solid var(--color-border);border-radius:var(--radius-xl);background:var(--color-super-raised-bg);max-height:92dvh;color:var(--color-text-primary);padding:0;overflow:hidden}.image-preview[open]{flex-direction:column;display:flex}.image-preview::backdrop{background:#000000b3}.image-preview:modal{overscroll-behavior:contain}.image-preview-header{justify-content:space-between;align-items:flex-start;gap:var(--space-4);padding:var(--space-4) var(--space-5);display:flex}.image-preview-header h2,.image-preview-header p{overflow-wrap:anywhere;margin:0}.image-preview-header h2{font-size:var(--text-lg);font-weight:var(--font-semibold)}.image-preview-header p{margin-top:var(--space-1);color:var(--color-text-secondary);font-size:var(--text-sm)}.image-preview-title-group{min-width:0}.image-preview-actions{align-items:center;gap:var(--space-2);flex-shrink:0;display:flex}.image-preview-close,.image-preview-download{flex-shrink:0}.image-preview-stage{justify-content:center;align-items:center;display:flex;position:relative}.image-preview-image{max-width:min(calc(100vw - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px) - var(--space-4)), 72rem);object-fit:contain;max-height:calc(92dvh - 5.5rem);transition:opacity .15s;display:block}.image-preview-image--placeholder{filter:blur(4px)}.image-preview-image--loading{opacity:0;width:100%;height:100%;position:absolute;inset:0}@media (height<30em){.image-preview-header{padding:var(--space-2) var(--space-4);gap:var(--space-2)}.image-preview-header h2{font-size:var(--text-base)}.image-preview-image{max-height:calc(92dvh - 3.75rem)}}`})))()}var D;function O(){return(O=e((()=>{_(),h(),y(),i(),s(),w(),S(),d(),m(),E(),D=class extends f{constructor(...e){super(...e),this.src=``,this.thumbnailSrc=``,this.title=`Bildvorschau`,this.subtitle=``,this.alt=``,this.downloadUrl=``,this.downloadFilename=``,this.showDownload=!1,this.isMainImageLoaded=!1,this.isOpen=!1,this.formatForAria=new v(this)}static{this.styles=[...f.styles,t(T)]}handleEscape(){this.isOpen&&this.close()}disconnectedCallback(){this.releaseScope?.(),this.releaseScope=void 0,super.disconnectedCallback()}async open(e){e&&(e.src!==void 0&&(this.src=e.src),e.thumbnailSrc!==void 0&&(this.thumbnailSrc=e.thumbnailSrc),e.title!==void 0&&(this.title=e.title),e.subtitle!==void 0&&(this.subtitle=e.subtitle),e.alt!==void 0&&(this.alt=e.alt),e.downloadUrl!==void 0&&(this.downloadUrl=e.downloadUrl),e.downloadFilename!==void 0&&(this.downloadFilename=e.downloadFilename),e.showDownload!==void 0&&(this.showDownload=e.showDownload)),await this.updateComplete,this.dialog&&!this.dialog.open&&(this.isOpen=!0,this.releaseScope||=g().activateScope(`image-preview`,{exclusive:!0}),this.dialog.showModal())}updated(e){e.has(`src`)&&(this.isMainImageLoaded=!1)}close(){this.isOpen=!1,this.releaseScope?.(),this.releaseScope=void 0,this.dialog?.open&&this.dialog.close()}render(){let e=this.showDownload||!!this.downloadUrl,t=!(!this.thumbnailSrc||this.isMainImageLoaded);return r`
      <dialog class="image-preview" aria-labelledby="image-preview-title" closedby="any" @close=${this.handleClose}>
        <div class="image-preview-header">
          <div class="image-preview-title-group">
            <h2 id="image-preview-title">${this.title||`Bildvorschau`}</h2>
            ${p(this.subtitle,()=>r`<p>${this.subtitle}</p>`)}
          </div>
          <div class="image-preview-actions">
            <slot name="actions"></slot>
            ${p(e,()=>r`
                <button-input
                  class="image-preview-download"
                  appearance="secondary"
                  size="icon"
                  label="Original herunterladen"
                  @click=${this.handleDownloadClick}
                >
                  <i class="fa-solid fa-download" aria-hidden="true"></i>
                </button-input>
              `)}
            <button-input
              class="image-preview-close"
              appearance="secondary"
              size="icon"
              label="Vorschau schließen"
              aria-keyshortcuts=${x(this.formatForAria.format(`Escape`))}
              @click=${()=>this.close()}
            >
              <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button-input>
          </div>
        </div>
        <div class="image-preview-stage">
          ${p(t,()=>r`
              <img
                class="image-preview-image image-preview-image--placeholder"
                src=${this.thumbnailSrc}
                alt=""
                aria-hidden="true"
              />
            `)}
          <img
            class=${C({"image-preview-image":!0,"image-preview-image--loading":t})}
            src=${this.src||n}
            alt=${this.alt||this.subtitle||this.title}
            @load=${this.handleMainImageLoad}
          />
        </div>
      </dialog>
    `}handleMainImageLoad(){this.isMainImageLoaded=!0}handleDownloadClick(){let e=new CustomEvent(`preview-download`,{bubbles:!0,composed:!0,cancelable:!0});if(this.dispatchEvent(e)&&this.downloadUrl){let e=document.createElement(`a`);e.href=this.downloadUrl,e.download=this.downloadFilename||this.title||`download`,e.target=`_blank`,e.rel=`noopener noreferrer`,e.click()}}handleClose(){this.isOpen=!1,this.releaseScope?.(),this.releaseScope=void 0,this.dispatchEvent(new CustomEvent(`preview-close`,{bubbles:!0,composed:!0}))}},l([c({type:String})],D.prototype,`src`,void 0),l([c({type:String})],D.prototype,`thumbnailSrc`,void 0),l([c({type:String})],D.prototype,`title`,void 0),l([c({type:String})],D.prototype,`subtitle`,void 0),l([c({type:String})],D.prototype,`alt`,void 0),l([c({type:String})],D.prototype,`downloadUrl`,void 0),l([c({type:String})],D.prototype,`downloadFilename`,void 0),l([c({type:Boolean})],D.prototype,`showDownload`,void 0),l([a()],D.prototype,`isMainImageLoaded`,void 0),l([a()],D.prototype,`isOpen`,void 0),l([u(`dialog.image-preview`)],D.prototype,`dialog`,void 0),l([b(`Escape`,{scope:`image-preview`})],D.prototype,`handleEscape`,null),D=l([o(`image-preview`)],D)})))()}export{O as t};