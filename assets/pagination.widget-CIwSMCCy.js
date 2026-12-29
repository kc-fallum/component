import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-DecBq06V.js";import{n as c,t as l}from"./base.widget-DSGq0O7b.js";var u;function d(){return(d=e((()=>{u=`*,:before,:after{box-sizing:border-box}:host{width:100%;line-height:var(--leading-normal);display:block;container:pagination/inline-size}.pagination-controls{justify-content:space-between;align-items:center;gap:var(--space-3);padding:var(--pagination-padding,var(--space-3));background-color:var(--pagination-bg,var(--color-raised-bg));border-top:var(--pagination-border-top,1px solid var(--color-border));border-bottom-left-radius:var(--pagination-radius,var(--radius-xl));border-bottom-right-radius:var(--pagination-radius,var(--radius-xl));display:flex}.pagination-button{--button-border-radius:var(--radius-md)}.pagination-button::part(button){align-items:center;gap:var(--space-2);padding:var(--space-2) var(--space-4);background-color:var(--color-super-raised-bg);border:1px solid var(--color-border);color:var(--color-text-default);font-size:var(--text-sm);font-weight:var(--font-medium);cursor:pointer;display:flex}@media (hover:hover) and (pointer:fine){.pagination-button:hover:not(:disabled){background-color:var(--color-hover)}}.pagination-button:disabled{opacity:.5;cursor:not-allowed}.pagination-info{text-align:center;min-width:0;color:var(--color-text-secondary);font-size:var(--text-sm);font-weight:var(--font-medium);flex:auto}@container pagination (width<23rem){.pagination-controls{gap:var(--space-2);padding:var(--pagination-padding,var(--space-2))}.pagination-button::part(button){padding:var(--space-2) var(--space-3)}}@media (any-pointer:coarse){.pagination-button::part(button){min-height:44px}}`})))()}var f;function p(){return(p=e((()=>{r(),a(),c(),d(),f=class extends l{constructor(...e){super(...e),this.disablePrevious=!1,this.disableNext=!1}static{this.styles=[...l.styles,t(u)]}render(){return n`
      <div class="pagination-controls">
        <button-input
          appearance="secondary"
          variant="outline"
          class="pagination-button"
          ?disabled=${this.disablePrevious}
          @click=${this.handlePrevious}
        >
          <slot name="previous"></slot>
        </button-input>

        <span class="pagination-info">
          <slot name="info"></slot>
        </span>

        <button-input
          appearance="secondary"
          variant="outline"
          class="pagination-button"
          ?disabled=${this.disableNext}
          @click=${this.handleNext}
        >
          <slot name="next"></slot>
        </button-input>
      </div>
    `}handlePrevious(){this.disablePrevious||this.dispatchEvent(new CustomEvent(`previous`,{bubbles:!0,composed:!0}))}handleNext(){this.disableNext||this.dispatchEvent(new CustomEvent(`next`,{bubbles:!0,composed:!0}))}},s([o({type:Boolean})],f.prototype,`disablePrevious`,void 0),s([o({type:Boolean})],f.prototype,`disableNext`,void 0),f=s([i(`pagination-widget`)],f)})))()}export{p as t};