import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{c as t,h as n,i as r,o as i,s as a,t as o}from"./lit-BzOKRm_T.js";import{a as s,l as c,r as l,s as u,t as d}from"./decorate-2XKLoLGQ.js";import{t as f}from"./query-DOHNhzf6.js";import{n as p,t as m}from"./base.widget-CxTAkUTo.js";import{n as h}from"./when-WXBWJpxe.js";import{t as g}from"./button.input-DryMJYHE.js";import{t as _}from"./bottom-sheet.widget-hVJ-Ejkb.js";import{i as v,n as y,r as b,t as x}from"./directive-CZiujxgm.js";import{n as S,t as C}from"./repeat-64b7Lce5.js";var w,T;function E(){return(E=e((()=>{t(),b(),w=class extends y{constructor(e){if(super(e),this.it=r,e.type!==v.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===r||e==null)return this._t=void 0,this.it=e;if(e===i)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}},w.directiveName=`unsafeHTML`,w.resultType=1,T=x(w)})))()}function D(){return(D=e((()=>{E()})))()}var O;function k(){return(k=e((()=>{O=`:host{box-sizing:border-box;--action-bar-bg:var(--color-super-raised-bg);width:100%;max-width:-webkit-fill-available;max-width:-moz-available;max-width:stretch;display:block;container:action-bar/inline-size}*,:before,:after{box-sizing:border-box}.header{background-color:var(--action-bar-bg);padding:var(--space-2) var(--space-4);align-items:center;gap:var(--space-2);border-bottom:1px solid var(--color-border);scrollbar-width:none;box-sizing:border-box;width:100%;display:flex}.badges-desktop{align-items:center;gap:var(--space-2);scrollbar-width:none;-ms-overflow-style:none;flex:1;min-width:0;display:flex;overflow:auto hidden}.badges-desktop::-webkit-scrollbar{display:none}.badges-desktop.expanded{flex-wrap:wrap;overflow-x:visible}.badges-desktop>*,.badges-desktop ::slotted(*){flex-shrink:0}slot[name=badge]{display:contents}.badges-mobile-toggle{display:none}.mobile-sheet-badges{gap:var(--space-2);flex-direction:column;display:flex}.mobile-sheet-badges button-input::part(button){justify-content:flex-start;width:-webkit-fill-available;width:-moz-available;width:stretch}@container action-bar (width<40rem){.header{background:var(--action-bar-bg)!important;border-bottom:1px solid var(--color-border)!important;box-sizing:border-box!important;width:100%!important;margin:0!important;padding:0!important}.badges-desktop{display:none!important}.badges-mobile-toggle{flex:1!important;width:100%!important;margin:0!important;padding:0!important;display:flex!important}.badges-mobile-toggle button-input{--button-border-radius:0!important;border-radius:0!important;width:100%!important;margin:0!important;padding:0!important;display:flex!important}.badges-mobile-toggle button-input::part(button){padding:var(--space-4) var(--space-2)!important;width:100%!important;height:100%!important;font-weight:var(--font-medium)!important;color:var(--color-text-primary)!important;background:0 0!important;border:none!important;border-radius:0!important;justify-content:center!important;align-items:center!important}.header-right{display:none!important}.mobile-sheet-badges ::slotted(*){width:-webkit-fill-available;width:-moz-available;width:stretch}}.badges-desktop button-input{--button-border-radius:var(--radius-full);flex-shrink:0}.badges-desktop button-input::part(button){padding:var(--space-2) var(--space-4)}.header-right{justify-content:center;align-items:center;gap:var(--space-2);flex-shrink:0;align-self:center;margin-left:auto;display:flex}.header-right button-input[size=icon]{--button-size:36px;justify-content:center;align-items:center;width:36px;height:36px;display:inline-flex}.header-right button-input[size=icon]::part(button){box-sizing:border-box;justify-content:center;align-items:center;width:36px;height:36px;min-height:36px;padding:0;display:flex}@media (any-pointer:coarse){.header-right button-input[size=icon]{--button-size:44px;width:44px;height:44px}.header-right button-input[size=icon]::part(button){width:44px;height:44px;min-height:44px}}`})))()}var A;function j(){return(j=e((()=>{_(),o(),l(),C(),D(),p(),k(),A=class extends m{constructor(...e){super(...e),this.badges=[],this.className=``,this.mode=`single`,this.mobileLabel=`Filter`,this.showMobileMenu=!1,this.isMobile=!1,this.isExpanded=!1,this.hasOverflow=!1,this.hasMeasuredWidth=!1,this.toggleExpand=()=>{this.isExpanded=!this.isExpanded,this.isExpanded||this.updateComplete.then(()=>this.checkOverflow())}}static{this.styles=[...m.styles,n(O)]}connectedCallback(){super.connectedCallback(),this.hostResizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width??this.clientWidth;this.updateMobileState(t)}),this.hostResizeObserver.observe(this)}disconnectedCallback(){this.resizeObserver?.disconnect(),this.hostResizeObserver?.disconnect(),this.hostResizeObserver=void 0,this.hasMeasuredWidth=!1,super.disconnectedCallback()}firstUpdated(){this.badgesDesktopEl&&(this.resizeObserver=new ResizeObserver(()=>{this.checkOverflow()}),this.resizeObserver.observe(this.badgesDesktopEl)),this.checkOverflow()}updated(e){super.updated(e),e.has(`badges`)&&this.updateComplete.then(()=>this.checkOverflow())}render(){return a`
      <div class="header ${this.className}" name="header">
        <div class="badges-desktop ${this.isExpanded?`expanded`:``}">
          ${this.isMobile?``:a`<slot name="badge" @slotchange=${()=>this.checkOverflow()}></slot>`}
          ${S(this.badges,e=>e.value,e=>a`
              <button-input
                state=${e.active?`active`:`default`}
                appearance=${e.active?`primary`:e.variant}
                variant=${e.active?`full`:`outline`}
                @click=${()=>this.onClick(e)}
              >
                ${T(e.slot)}
              </button-input>
            `)}
        </div>
        <div class="badges-mobile-toggle">
          <button-input appearance="secondary" variant="outline" @click=${()=>this.showMobileMenu=!0}>
            <slot name="mobile-icon"
              ><i class="fa-solid fa-calendar-days" style="margin-right: var(--space-2)"></i
            ></slot>
            <slot name="mobile-label">${this.mobileLabel}</slot>
          </button-input>
        </div>

        <div class="header-right">
          <slot name="action"></slot>
          ${!this.isMobile&&(this.hasOverflow||this.isExpanded)?a`
                  <button-input
                    appearance="secondary"
                    variant="outline"
                    size="icon"
                    title=${this.isExpanded?`Weniger anzeigen`:`Mehr anzeigen`}
                    @click=${this.toggleExpand}
                  >
                    <i class="fa-solid fa-chevron-${this.isExpanded?`up`:`down`}"></i>
                  </button-input>
                `:``}
        </div>
      </div>

      <bottom-sheet-widget
        .open=${this.showMobileMenu}
        title="Filter"
        @close=${()=>{this.showMobileMenu=!1,this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}}
      >
        ${h(this.showMobileMenu,()=>a`
            <div class="mobile-sheet-badges">
              ${this.isMobile?a`<slot name="badge" @click=${()=>this.showMobileMenu=!1}></slot>`:``}
              ${S(this.badges,e=>e.value,e=>a`
                  <button-input
                    state=${e.active?`active`:`default`}
                    appearance=${e.active?`primary`:e.variant}
                    variant=${e.active?`full`:`outline`}
                    @click=${()=>{this.onClick(e),this.showMobileMenu=!1}}
                  >
                    ${T(e.slot)}
                  </button-input>
                `)}
            </div>
          `)}
      </bottom-sheet-widget>
    `}checkOverflow(){if(this.badgesDesktopEl&&!this.isExpanded){if(this.badgesDesktopEl.clientWidth===0)return;this.hasOverflow=this.badgesDesktopEl.scrollWidth>this.badgesDesktopEl.clientWidth}}onClick(e){let t=this.badges.map(e=>({...e})),n=t.findIndex(t=>t.value===e.value);this.mode===`single`?(t.forEach(e=>e.active=!1),t[n].active=!0):t[n].active=!t[n].active,this.badges=t,this.dispatchEvent(new CustomEvent(`change`,{bubbles:!0,composed:!0,detail:{value:this.badges}}))}updateMobileState(e){if(e===0)return;let t=40*(parseFloat(getComputedStyle(document.documentElement).fontSize)||16),n=this.isMobile;this.hasMeasuredWidth?this.isMobile&&e>=t+8?n=!1:!this.isMobile&&e<t&&(n=!0):(n=e<t,this.hasMeasuredWidth=!0),n!==this.isMobile&&(this.isMobile=n,this.isMobile||(this.showMobileMenu=!1,this.isExpanded||this.updateComplete.then(()=>this.checkOverflow())))}},d([u({type:Array})],A.prototype,`badges`,void 0),d([u({type:String})],A.prototype,`className`,void 0),d([u({type:String})],A.prototype,`mode`,void 0),d([u({type:String})],A.prototype,`mobileLabel`,void 0),d([s()],A.prototype,`showMobileMenu`,void 0),d([s()],A.prototype,`isMobile`,void 0),d([s()],A.prototype,`isExpanded`,void 0),d([s()],A.prototype,`hasOverflow`,void 0),d([f(`.badges-desktop`)],A.prototype,`badgesDesktopEl`,void 0),A=d([c(`action-bar`)],A)})))()}var M,N,P,F;function I(){return(I=e((()=>{j(),g(),o(),M={title:`Compositores/Bar/ActionBar`,component:`action-bar`,tags:[`autodocs`],argTypes:{badges:{control:`object`,description:`Liste der interaktiven Filter- und Aktions-Badges`},className:{control:`text`,description:`Zusätzliche CSS-Klassen für den äußeren Header-Container`},mode:{control:`select`,options:[`single`,`multiple`],description:`Auswahlmodus für Einzel- oder Mehrfachauswahl`},mobileLabel:{control:`text`,description:`Beschriftung der Schaltfläche für das mobile Filter-Menü`}},args:{badges:[{slot:`Alle`,value:`all`,variant:`secondary`,active:!0},{slot:`Einnahmen`,value:`income`,variant:`secondary`,active:!1},{slot:`Ausgaben`,value:`expense`,variant:`secondary`,active:!1},{slot:`Offen`,value:`open`,variant:`outline`,active:!1},{slot:`Storniert`,value:`cancelled`,variant:`destructive`,active:!1}],className:``,mode:`single`,mobileLabel:`Filter`},render:e=>a`
    <action-bar
      .badges=${e.badges}
      className=${e.className}
      mode=${e.mode}
      mobileLabel=${e.mobileLabel}
    >
      <button-input slot="action" appearance="primary" variant="full">
        <i class="fa-solid fa-plus" style="margin-right: var(--space-1)"></i>
        Neu
      </button-input>
    </action-bar>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die {@link ActionBar}-Komponente (`action-bar`).\nKonfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente."}}}},N={},P={args:{mode:`multiple`,badges:[{slot:`Kegeln`,value:`bowling`,variant:`secondary`,active:!0},{slot:`Kasse`,value:`cash`,variant:`secondary`,active:!0},{slot:`Veranstaltungen`,value:`events`,variant:`secondary`,active:!1},{slot:`Strafen`,value:`penalties`,variant:`destructive`,active:!1}]}},F=[`defaultStory`,`multipleSelection`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source},description:{story:`Standard-Story der {@link ActionBar} im Einzelauswahl-Modus mit Filter-Badges und Aktions-Button.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    mode: "multiple",
    badges: [{
      slot: "Kegeln",
      value: "bowling",
      variant: "secondary",
      active: true
    }, {
      slot: "Kasse",
      value: "cash",
      variant: "secondary",
      active: true
    }, {
      slot: "Veranstaltungen",
      value: "events",
      variant: "secondary",
      active: false
    }, {
      slot: "Strafen",
      value: "penalties",
      variant: "destructive",
      active: false
    }]
  }
}`,...P.parameters?.docs?.source},description:{story:`Variante im Mehrfachauswahl-Modus, bei der mehrere Badges gleichzeitig aktiv sein können.`,...P.parameters?.docs?.description}}}})))()}I();export{F as __namedExportsOrder,M as default,N as defaultStory,P as multipleSelection};