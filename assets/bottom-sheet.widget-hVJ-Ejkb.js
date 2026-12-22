import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-2XKLoLGQ.js";import{t as c}from"./query-DOHNhzf6.js";import{n as l,t as u}from"./base.widget-CxTAkUTo.js";import{t as d}from"./button.input-DryMJYHE.js";import{_ as f,g as p,n as m,t as h}from"./format-for-aria-BazfLEUj.js";import{n as g,t as _}from"./hotkey-juAsOgIe.js";import{r as v,t as y}from"./if-defined-C_V-C1Ku.js";var b;function x(){return(x=e((()=>{b=`@keyframes slideUp{0%{transform:translateY(100%)}to{transform:translateY(0)}}dialog{overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;width:100%;max-width:none;height:100%;max-height:none;z-index:var(--z-modal,10000);background:0 0;border:none;margin:0;padding:0;position:fixed;inset:0;overflow-y:auto}dialog::backdrop{-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);background:#0009}.dismiss-zone{scroll-snap-align:start;height:100dvh}.sheet{box-sizing:border-box;max-height:85dvh;padding:var(--space-4) max(var(--space-4), env(safe-area-inset-right,0px)) max(var(--space-4), env(safe-area-inset-bottom,0px)) max(var(--space-4), env(safe-area-inset-left,0px));background-color:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-xl) var(--radius-xl) 0 0;scroll-snap-align:end;border-bottom:none;flex-direction:column;display:flex}.sheet-handle{width:56px;height:6px;margin:var(--space-1) auto var(--space-4);background-color:var(--color-border);border-radius:var(--radius-full);flex-shrink:0}header{margin-bottom:var(--space-4);padding:0 var(--space-2) var(--space-3);border-bottom:1px solid var(--color-border);justify-content:space-between;align-items:center;display:flex}.title{overflow-wrap:anywhere;min-width:0;font-size:var(--text-lg);font-weight:var(--font-bold);color:var(--color-text-primary);margin:0}main{gap:var(--space-3);flex-direction:column;min-height:0;display:flex;overflow-y:auto}@media (prefers-reduced-motion:reduce){.sheet{animation:none}}`})))()}var S;function C(){return(C=e((()=>{d(),m(),f(),g(),r(),a(),y(),l(),x(),S=class extends u{constructor(...e){super(...e),this.open=!1,this.title=``,this.formatForAria=new h(this),this.close=e=>{e?.stopPropagation(),this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0})))},this.onScrollEnd=()=>{this.dialogElement.scrollTop<2&&this.close()}}static{this.styles=[...u.styles,t(b)]}handleEscape(){this.open&&this.close()}show(){this.open=!0,this.dispatchEvent(new CustomEvent(`sheet-open`,{bubbles:!0,composed:!0}))}disconnectedCallback(){this.releaseScope?.(),this.releaseScope=void 0,this.dialogElement?.close(),super.disconnectedCallback()}render(){return n`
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
              aria-keyshortcuts=${v(this.formatForAria.format(`Escape`))}
            >
              <i class="fas fa-times"></i>
            </button-input>
          </header>
          <main><slot></slot></main>
        </section>
      </dialog>
    `}updated(e){super.updated(e),e.has(`open`)&&this.dialogElement&&(this.open&&!this.dialogElement.open?(this.releaseScope||=p().activateScope(`bottom-sheet`,{exclusive:!0}),this.dialogElement.showModal(),this.dialogElement.scrollTop=this.dialogElement.scrollHeight):!this.open&&this.dialogElement.open&&(this.releaseScope?.(),this.releaseScope=void 0,this.dialogElement.close()))}},s([o({type:Boolean,reflect:!0})],S.prototype,`open`,void 0),s([o({type:String})],S.prototype,`title`,void 0),s([c(`dialog`)],S.prototype,`dialogElement`,void 0),s([_(`Escape`,{scope:`bottom-sheet`})],S.prototype,`handleEscape`,null),S=s([i(`bottom-sheet-widget`)],S)})))()}export{C as t};