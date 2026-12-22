import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-C5SDOzcf.js";import{t as u}from"./query-DOHNhzf6.js";import{n as d,t as f}from"./base.widget-CxTAkUTo.js";import{n as p}from"./when-WXBWJpxe.js";import{t as m}from"./button.input-CxL0DUEm.js";import{_ as h,a as g,g as _,n as v,o as y,t as b}from"./format-for-aria-BazfLEUj.js";import{n as x,t as S}from"./format-for-display-e1i-Okps.js";import{r as C,t as w}from"./if-defined-C_V-C1Ku.js";import{t as T}from"./text.input-CIl2U5OA.js";import{n as E,t as D}from"./class-map-Cs4I5aWJ.js";var O;function k(){return(k=e((()=>{O=`:host{box-sizing:border-box;display:contents}.kc-drawer{inset:45vh 0 0;z-index:var(--z-fixed);box-sizing:border-box;background-color:var(--color-super-raised-bg);min-width:0;min-height:0;color:var(--color-text-primary);border-top:var(--border-width) solid var(--color-border);border-radius:var(--radius-xxl) var(--radius-xxl) 0 0;flex-direction:column;transition-property:translate,top,visibility;transition-duration:.3s;transition-timing-function:cubic-bezier(0,0,.2,1);display:flex;position:fixed;inset:45dvh 0 0}:host-context([data-theme="dark"]) .kc-drawer{background-color:var(--color-gray-950)}.kc-drawer--open{visibility:visible;translate:0}.kc-drawer--closed{visibility:hidden;translate:0 100%}.kc-drawer--expanded{top:var(--header-height);border-radius:0}.kc-drawer__header{align-items:center;gap:var(--space-1);height:var(--touch-target-min);padding-inline:var(--space-2);border-bottom:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-shrink:0;display:flex}.kc-drawer__start,.kc-drawer__end{align-items:center;gap:var(--space-1);flex-shrink:0;display:inline-flex}.kc-drawer__title{min-width:0;padding-inline:var(--space-2);font-size:var(--text-sm);font-weight:var(--font-medium);line-height:var(--leading-normal);color:var(--color-text-primary);text-overflow:ellipsis;white-space:nowrap;flex:1;margin:0;overflow:hidden}.kc-drawer__title--drilled{padding-inline:0 var(--space-2)}.kc-drawer__body{min-height:0;padding:var(--space-4) max(var(--space-4), env(safe-area-inset-right,0px)) max(var(--space-4), env(safe-area-inset-bottom,0px)) max(var(--space-4), env(safe-area-inset-left,0px));box-sizing:border-box;flex:1;overflow:hidden auto}.kc-drawer__footer{padding:var(--space-3) max(var(--space-4), env(safe-area-inset-right,0px)) max(var(--space-3), env(safe-area-inset-bottom,0px)) max(var(--space-4), env(safe-area-inset-left,0px));border-top:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-shrink:0}.kc-drawer__footer--empty{display:none}@media (width>=48em){.kc-drawer{inset:var(--header-height) 0 0 auto;border-top:0;border-inline-start:var(--border-width) solid var(--color-border);border-radius:0;width:24rem}.kc-drawer--closed{translate:100%}:host([docked]){flex-shrink:0;width:0;height:100%;transition:width .3s cubic-bezier(0,0,.2,1);display:block;position:relative;overflow:hidden}:host([docked][open]){width:24rem}:host([docked]) .kc-drawer{width:24rem;height:100%;position:relative;inset:0}}@media (width>=64em){.kc-drawer,:host([docked][open]),:host([docked]) .kc-drawer{width:26rem}}@media (prefers-reduced-motion:reduce){.kc-drawer,:host([docked]){transition:none}}`})))()}var A;function j(){return(j=e((()=>{m(),v(),x(),h(),y(),i(),s(),D(),w(),d(),k(),A=class extends f{static{this.styles=[...f.styles,t(O)]}constructor(){super(),this.open=!1,this.expanded=!1,this.showBack=!1,this.docked=!1,this.persistent=!1,this.hideClose=!1,this.title=``,this.drawerLabel=``,this.shortcutKey=``,this.hasFooter=!1,this.display=new S(this),this.aria=new b(this),this.close=e=>{e?.stopPropagation(),this.open&&(this.releaseInternalFocus(),this.open=!1,this.dispatchEvent(new CustomEvent(`drawer-close`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0})))},this.navigateBack=e=>{e?.stopPropagation(),this.dispatchEvent(new CustomEvent(`drawer-back`,{bubbles:!0,composed:!0}))},this.handleFooterSlotChange=e=>{let t=e.target;this.hasFooter=t.assignedElements({flatten:!0}).length>0},new g(this,()=>this.getToggleShortcut(),()=>this.toggle(),()=>({enabled:!!this.getToggleShortcut(),ignoreInputs:!0})),new g(this,`Escape`,()=>{this.showBack?this.navigateBack():this.hideClose||this.close()},()=>({scope:this.isOverlayMode()?`drawer-overlay`:`global`,enabled:this.open&&(this.showBack||!this.hideClose),ignoreInputs:!this.showBack}))}connectedCallback(){super.connectedCallback(),this.persistent&&!this.open&&window.matchMedia(`(width >= 64em)`).matches&&(this.open=!0)}disconnectedCallback(){this.releaseScope?.(),this.releaseScope=void 0,super.disconnectedCallback()}show(){this.open||(this.open=!0,this.dispatchEvent(new CustomEvent(`drawer-open`,{bubbles:!0,composed:!0})))}toggle(){this.open?this.close():this.show()}render(){let e={"kc-drawer":!0,"kc-drawer--open":this.open,"kc-drawer--closed":!this.open,"kc-drawer--expanded":this.expanded},t={"kc-drawer__title":!0,"kc-drawer__title--drilled":this.showBack},i=this.drawerLabel||this.title||`Seitenpanel`,a=this.getToggleShortcut(),o=a?`Schließen (${this.display.format(a)})`:`Schließen (${this.display.format(`Escape`)})`,s=this.aria.format(`Escape`);return r`
      <aside class=${E(e)} part="drawer" aria-label=${i} ?inert=${!this.open}>
        <header class="kc-drawer__header" part="header">
          <div class="kc-drawer__start">
            ${p(this.showBack,()=>r`
                <button-input
                  variant="ghost"
                  size="icon"
                  label="Zurück"
                  title="Zurück (Esc)"
                  aria-keyshortcuts=${C(s)}
                  data-id="drawer-back-btn"
                  @click=${this.navigateBack}
                >
                  <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                </button-input>
              `,()=>n)}
            <slot name="header-start"></slot>
          </div>

          <h2 class=${E(t)} part="title">
            <slot name="title">${this.title}</slot>
          </h2>

          <div class="kc-drawer__end">
            <slot name="header-end"></slot>
            ${p(!this.showBack&&!this.hideClose,()=>r`
                <button-input
                  variant="ghost"
                  size="icon"
                  label="Schließen"
                  title=${o}
                  aria-keyshortcuts=${C(s)}
                  data-id="drawer-close-btn"
                  @click=${this.close}
                >
                  <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button-input>
              `,()=>n)}
          </div>
        </header>

        <div class="kc-drawer__body" part="body">
          <slot></slot>
        </div>

        <footer
          class=${E({"kc-drawer__footer":!0,"kc-drawer__footer--empty":!this.hasFooter})}
          part="footer"
        >
          <slot name="footer" @slotchange=${this.handleFooterSlotChange}></slot>
        </footer>
      </aside>
    `}updated(e){super.updated(e),(e.has(`open`)||e.has(`expanded`)||e.has(`docked`)||e.has(`persistent`))&&(this.isOverlayMode()&&!this.releaseScope?this.releaseScope=_().activateScope(`drawer-overlay`,{exclusive:!0}):!this.isOverlayMode()&&this.releaseScope&&(this.releaseScope(),this.releaseScope=void 0),this.open||this.releaseInternalFocus(),this.asideElement&&(this.asideElement.inert=!this.open),(e.has(`open`)||e.has(`expanded`))&&this.dispatchEvent(new CustomEvent(`drawer-state-change`,{detail:{open:this.open,expanded:this.expanded},bubbles:!0,composed:!0})))}isOverlayMode(){return this.open&&!this.docked&&!this.persistent}getToggleShortcut(){let e=this.shortcutKey.trim();if(e)return e.length===1?e.toUpperCase():e}releaseInternalFocus(){let e=this.shadowRoot?.activeElement;e instanceof HTMLElement&&e.blur();let t=document.activeElement;t instanceof HTMLElement&&this.contains(t)&&t.blur()}},l([c({type:Boolean,reflect:!0})],A.prototype,`open`,void 0),l([c({type:Boolean,reflect:!0})],A.prototype,`expanded`,void 0),l([c({type:Boolean,reflect:!0,attribute:`show-back`})],A.prototype,`showBack`,void 0),l([c({type:Boolean,reflect:!0})],A.prototype,`docked`,void 0),l([c({type:Boolean,reflect:!0})],A.prototype,`persistent`,void 0),l([c({type:Boolean,reflect:!0,attribute:`hide-close`})],A.prototype,`hideClose`,void 0),l([c({type:String})],A.prototype,`title`,void 0),l([c({type:String,attribute:`drawer-label`})],A.prototype,`drawerLabel`,void 0),l([c({type:String,attribute:`shortcut-key`})],A.prototype,`shortcutKey`,void 0),l([a()],A.prototype,`hasFooter`,void 0),l([u(`aside`)],A.prototype,`asideElement`,void 0),A=l([o(`drawer-widget`)],A)})))()}var M,N,P,F,I;function L(){return(L=e((()=>{j(),m(),T(),i(),M={title:`Widgets/Drawer`,component:`drawer-widget`,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`Titeltext in der Kopfzeile des Drawers`},open:{control:`boolean`,description:`Steuert, ob der Drawer geöffnet ist`},expanded:{control:`boolean`,description:`Erweitert den Drawer auf Mobile unterhalb der Kopfzeile auf volle Höhe`},showBack:{control:`boolean`,description:`Zeigt links den Zurück-Pfeil anstelle des Schließen-Buttons rechts`},docked:{control:`boolean`,description:`Bindet den Drawer ab 48em als angedocktes Flex-Panel ein`}},args:{title:`Einstellungen`,open:!0,expanded:!1,showBack:!1,docked:!1},render:e=>r`
    <drawer-widget
      title=${e.title}
      ?open=${e.open}
      ?expanded=${e.expanded}
      ?show-back=${e.showBack}
      ?docked=${e.docked}
    >
      <div class="flex flex-col gap-4">
        <text-input placeholder="Gruppenname eingeben"></text-input>
        <p class="m-0 text-xs text-secondary">Änderungen werden direkt für alle Mitglieder übernommen.</p>
      </div>
      <div slot="footer">
        <button-input appearance="primary" class="w-full">Fertig</button-input>
      </div>
    </drawer-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Split-View- und Bottom-Sheet-Panel (`<drawer-widget>`)."}}}},N={},P={args:{title:`Vorhersage bearbeiten`,open:!0,expanded:!0,showBack:!0}},F={args:{open:!1}},I=[`defaultStory`,`subPanelWithBack`,`closed`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Vorhersage bearbeiten",
    open: true,
    expanded: true,
    showBack: true
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...F.parameters?.docs?.source}}}})))()}L();export{I as __namedExportsOrder,F as closed,M as default,N as defaultStory,P as subPanelWithBack};