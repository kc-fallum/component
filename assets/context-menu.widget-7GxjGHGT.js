import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-C5SDOzcf.js";import{t as u}from"./query-DOHNhzf6.js";import{i as d,r as f}from"./variables-BOZxsqMu.js";import{n as p}from"./when-WXBWJpxe.js";import{t as m}from"./button.input-CxL0DUEm.js";import{t as h}from"./bottom-sheet.widget-DqgQDF48.js";var g;function _(){return(_=e((()=>{g=`:host{anchor-scope:--context-menu-anchor;display:inline-block;position:relative}:host([open]),:host(:focus-within){z-index:var(--z-dropdown,900)}.action-icon{anchor-name:--context-menu-anchor;color:var(--color-text-secondary);cursor:pointer;padding:var(--space-1);background:0 0;border:none;justify-content:center;align-items:center;display:flex}@media (hover:hover) and (pointer:fine){.action-icon:hover{color:var(--color-text-primary)}}@media (any-pointer:coarse){.action-icon{min-width:44px;min-height:44px}}.context-menu{background:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-lg);box-shadow:var(--shadow-xl);padding:var(--space-2);z-index:var(--z-dropdown,900);min-width:180px;max-inline-size:calc(100vw - var(--space-4));inset:unset;color:inherit;flex-direction:column;gap:2px;margin:0;display:flex;position:absolute;top:100%;right:0}.context-menu:not(:popover-open):not(.is-open){display:none}@supports (position-anchor:--context-menu-anchor) and (anchor-scope:--context-menu-anchor){.context-menu{position-anchor:--context-menu-anchor;top:anchor(bottom);right:anchor(right);position-try-fallbacks:flip-block, flip-inline, flip-block flip-inline;margin-block-start:var(--space-1);position:fixed}}::slotted(button-input){width:-webkit-fill-available;width:-moz-available;width:stretch}.mobile-context-menu{gap:var(--space-2);flex-direction:column;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}.mobile-context-menu ::slotted(button-input){width:-webkit-fill-available;width:-moz-available;width:stretch}`})))()}var v;function y(){return(y=e((()=>{m(),h(),i(),s(),d(),_(),v=class extends n{constructor(...e){super(...e),this.icon=`fas fa-ellipsis-v`,this.title=`Aktionen`,this.variant=`ghost`,this.open=!1,this.mediaQuery=window.matchMedia(`(width < 30em), (pointer: coarse)`),this.isMobileView=this.mediaQuery.matches,this.handleDocumentClick=e=>{this.open&&!e.composedPath().includes(this)&&(this.open=!1)},this.handleMediaChange=e=>{this.isMobileView=e.matches},this.handleSlotClick=()=>{this.open=!1}}static{this.styles=[t(g),t(f)]}connectedCallback(){super.connectedCallback(),document.addEventListener(`click`,this.handleDocumentClick),this.mediaQuery.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`click`,this.handleDocumentClick),this.mediaQuery.removeEventListener(`change`,this.handleMediaChange)}render(){return r`
      <button-input
        appearance="secondary"
        variant=${this.variant}
        size="icon"
        class="action-icon"
        data-id="action-icon"
        @click=${this.toggle}
      >
        <i class="${this.icon}"></i>
      </button-input>

      ${p(!this.isMobileView,()=>r`
          <div
            popover="manual"
            class="context-menu ${this.open?`is-open`:``}"
            data-id="context-menu"
            @click=${this.handleSlotClick}
          >
            <slot></slot>
          </div>
        `)}
      ${p(this.open&&this.isMobileView,()=>r`
          <bottom-sheet-widget
            .open=${this.open}
            .title=${this.title}
            @close=${()=>this.open=!1}
            @click=${this.handleSlotClick}
          >
            <div class="mobile-context-menu" data-id="mobile-context-menu">
              <slot></slot>
            </div>
          </bottom-sheet-widget>
        `)}
    `}updated(e){super.updated(e),(e.has(`open`)||e.has(`isMobileView`))&&(this.open&&!this.isMobileView&&this.menuEl?this.menuEl.showPopover():this.menuEl&&this.menuEl.hidePopover())}toggle(e){e.stopPropagation(),this.open=!this.open}},l([c({type:String})],v.prototype,`icon`,void 0),l([c({type:String})],v.prototype,`title`,void 0),l([c({type:String})],v.prototype,`variant`,void 0),l([c({type:Boolean,reflect:!0})],v.prototype,`open`,void 0),l([a()],v.prototype,`isMobileView`,void 0),l([u(`.context-menu`)],v.prototype,`menuEl`,void 0),v=l([o(`context-menu-widget`)],v)})))()}export{y as t};