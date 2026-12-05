import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-cH5y2Btd.js";import{t as c}from"./query-DOHNhzf6.js";import{n as l,t as u}from"./base.widget-DeLx3HRP.js";import{t as d}from"./button.input-B2Zy8tvK.js";var f;function p(){return(p=e((()=>{f=`@keyframes slideUp{0%{transform:translateY(100%)}to{transform:translateY(0)}}dialog{overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;width:100%;max-width:none;height:100%;max-height:none;z-index:var(--z-modal,10000);background:0 0;border:none;margin:0;padding:0;position:fixed;inset:0;overflow-y:auto}dialog::backdrop{-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);background:#0009}.dismiss-zone{scroll-snap-align:start;height:100dvh}.sheet{box-sizing:border-box;max-height:85dvh;padding:var(--space-4);background-color:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-xl) var(--radius-xl) 0 0;scroll-snap-align:end;border-bottom:none;flex-direction:column;display:flex}.sheet-handle{width:56px;height:6px;margin:var(--space-1) auto var(--space-4);background-color:var(--color-border);border-radius:var(--radius-full);flex-shrink:0}header{margin-bottom:var(--space-4);padding:0 var(--space-2) var(--space-3);border-bottom:1px solid var(--color-border);justify-content:space-between;align-items:center;display:flex}.title{font-size:var(--text-lg);font-weight:var(--font-bold);color:var(--color-text-primary);margin:0}main{gap:var(--space-3);flex-direction:column;min-height:0;display:flex;overflow-y:auto}@media (prefers-reduced-motion:reduce){.sheet{animation:none}}`})))()}var m;function h(){return(h=e((()=>{d(),r(),a(),l(),p(),m=class extends u{constructor(...e){super(...e),this.open=!1,this.title=``,this.close=e=>{e?.stopPropagation(),this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0})))},this.onScrollEnd=()=>{this.dialogElement.scrollTop<2&&this.close()}}static{this.styles=[...u.styles,t(f)]}show(){this.open=!0,this.dispatchEvent(new CustomEvent(`sheet-open`,{bubbles:!0,composed:!0}))}disconnectedCallback(){this.dialogElement?.close(),super.disconnectedCallback()}render(){return n`
      <dialog @close=${this.close} @scrollend=${this.onScrollEnd}>
        <div class="dismiss-zone" @click=${this.close}></div>
        <section class="sheet">
          <div class="sheet-handle" aria-hidden="true"></div>
          <header>
            <div class="title"><slot name="title">${this.title}</slot></div>
            <button-input
              appearance="secondary"
              variant="ghost"
              size="icon"
              @click=${this.close}
              aria-label="Schließen"
            >
              <i class="fas fa-times"></i>
            </button-input>
          </header>
          <main><slot></slot></main>
        </section>
      </dialog>
    `}updated(e){super.updated(e),e.has(`open`)&&this.dialogElement&&(this.open&&!this.dialogElement.open?(this.dialogElement.showModal(),this.dialogElement.scrollTop=this.dialogElement.scrollHeight):!this.open&&this.dialogElement.open&&this.dialogElement.close())}},s([o({type:Boolean,reflect:!0})],m.prototype,`open`,void 0),s([o({type:String})],m.prototype,`title`,void 0),s([c(`dialog`)],m.prototype,`dialogElement`,void 0),m=s([i(`bottom-sheet-widget`)],m)})))()}export{h as t};