import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-De2mdnvJ.js";import{t as u}from"./query-DOHNhzf6.js";import{n as d,t as f}from"./base.widget-Cg9y5k8x.js";import{n as p}from"./when-WXBWJpxe.js";import{t as m}from"./button.input-CLZOb9p2.js";import{t as h}from"./text.input-CNW3dURZ.js";import{n as g,t as _}from"./class-map-Cs4I5aWJ.js";var v;function y(){return(y=e((()=>{v=`:host{box-sizing:border-box;display:contents}.kc-drawer{z-index:var(--z-fixed);box-sizing:border-box;background-color:var(--color-super-raised-bg);min-width:0;min-height:0;color:var(--color-text-primary);border-top:var(--border-width) solid var(--color-border);border-radius:var(--radius-xxl) var(--radius-xxl) 0 0;flex-direction:column;transition-property:translate,top,visibility;transition-duration:.3s;transition-timing-function:cubic-bezier(0,0,.2,1);display:flex;position:fixed;inset:45dvh 0 0}:host-context([data-theme="dark"]) .kc-drawer{background-color:var(--color-gray-950)}.kc-drawer--open{visibility:visible;translate:0}.kc-drawer--closed{visibility:hidden;translate:0 100%}.kc-drawer--expanded{top:var(--header-height);border-radius:0}.kc-drawer__header{align-items:center;gap:var(--space-1);height:var(--touch-target-min);padding-inline:var(--space-2);border-bottom:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-shrink:0;display:flex}.kc-drawer__start,.kc-drawer__end{align-items:center;gap:var(--space-1);flex-shrink:0;display:inline-flex}.kc-drawer__title{min-width:0;padding-inline:var(--space-2);font-size:var(--text-sm);font-weight:var(--font-medium);line-height:var(--leading-normal);color:var(--color-text-primary);text-overflow:ellipsis;white-space:nowrap;flex:1;margin:0;overflow:hidden}.kc-drawer__title--drilled{padding-inline:0 var(--space-2)}.kc-drawer__body{min-height:0;padding:var(--space-4);box-sizing:border-box;flex:1;overflow:hidden auto}.kc-drawer__footer{padding:var(--space-3) var(--space-4);border-top:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-shrink:0}.kc-drawer__footer--empty{display:none}@media (width>=48em){.kc-drawer{inset:var(--header-height) 0 0 auto;border-top:0;border-inline-start:var(--border-width) solid var(--color-border);border-radius:0;width:24rem}.kc-drawer--closed{translate:100%}:host([docked]){flex-shrink:0;width:0;height:100%;transition:width .3s cubic-bezier(0,0,.2,1);display:block;position:relative;overflow:hidden}:host([docked][open]){width:24rem}:host([docked]) .kc-drawer{width:24rem;height:100%;position:relative;inset:0}}@media (width>=64em){.kc-drawer,:host([docked][open]),:host([docked]) .kc-drawer{width:26rem}}@media (prefers-reduced-motion:reduce){.kc-drawer,:host([docked]){transition:none}}`})))()}var b;function x(){return(x=e((()=>{m(),i(),s(),_(),d(),y(),b=class extends f{constructor(...e){super(...e),this.open=!1,this.expanded=!1,this.showBack=!1,this.docked=!1,this.persistent=!1,this.hideClose=!1,this.title=``,this.drawerLabel=``,this.shortcutKey=``,this.hasFooter=!1,this.close=e=>{e?.stopPropagation(),this.open&&(this.releaseInternalFocus(),this.open=!1,this.dispatchEvent(new CustomEvent(`drawer-close`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0})))},this.navigateBack=e=>{e?.stopPropagation(),this.dispatchEvent(new CustomEvent(`drawer-back`,{bubbles:!0,composed:!0}))},this.handleWindowKeyDown=e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return;let t=this.isEditableEventTarget(e);this.shortcutKey&&!t&&e.key.toLowerCase()===this.shortcutKey.toLowerCase()?(e.preventDefault(),this.toggle()):e.key===`Escape`&&this.open&&(this.showBack?(e.preventDefault(),this.navigateBack()):!this.hideClose&&!t&&(e.preventDefault(),this.close()))},this.handleFooterSlotChange=e=>{let t=e.target;this.hasFooter=t.assignedElements({flatten:!0}).length>0}}static{this.styles=[...f.styles,t(v)]}connectedCallback(){super.connectedCallback(),this.persistent&&!this.open&&window.matchMedia(`(min-width: 64em)`).matches&&(this.open=!0),window.addEventListener(`keydown`,this.handleWindowKeyDown)}disconnectedCallback(){window.removeEventListener(`keydown`,this.handleWindowKeyDown),super.disconnectedCallback()}show(){this.open||(this.open=!0,this.dispatchEvent(new CustomEvent(`drawer-open`,{bubbles:!0,composed:!0})))}toggle(){this.open?this.close():this.show()}render(){let e={"kc-drawer":!0,"kc-drawer--open":this.open,"kc-drawer--closed":!this.open,"kc-drawer--expanded":this.expanded},t={"kc-drawer__title":!0,"kc-drawer__title--drilled":this.showBack},i=this.drawerLabel||this.title||`Seitenpanel`,a=this.shortcutKey?`Schließen (${this.shortcutKey.toUpperCase()})`:`Schließen (Esc)`;return r`
      <aside class=${g(e)} part="drawer" aria-label=${i} ?inert=${!this.open}>
        <header class="kc-drawer__header" part="header">
          <div class="kc-drawer__start">
            ${p(this.showBack,()=>r`
                <button-input
                  variant="ghost"
                  size="icon"
                  label="Zurück"
                  title="Zurück (Esc)"
                  data-id="drawer-back-btn"
                  @click=${this.navigateBack}
                >
                  <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                </button-input>
              `,()=>n)}
            <slot name="header-start"></slot>
          </div>

          <h2 class=${g(t)} part="title">
            <slot name="title">${this.title}</slot>
          </h2>

          <div class="kc-drawer__end">
            <slot name="header-end"></slot>
            ${p(!this.showBack&&!this.hideClose,()=>r`
                <button-input
                  variant="ghost"
                  size="icon"
                  label="Schließen"
                  title=${a}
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
          class=${g({"kc-drawer__footer":!0,"kc-drawer__footer--empty":!this.hasFooter})}
          part="footer"
        >
          <slot name="footer" @slotchange=${this.handleFooterSlotChange}></slot>
        </footer>
      </aside>
    `}updated(e){super.updated(e),(e.has(`open`)||e.has(`expanded`))&&(this.open||this.releaseInternalFocus(),this.asideElement&&(this.asideElement.inert=!this.open),this.dispatchEvent(new CustomEvent(`drawer-state-change`,{detail:{open:this.open,expanded:this.expanded},bubbles:!0,composed:!0})))}isEditableEventTarget(e){for(let t of e.composedPath())if(t instanceof HTMLElement){let e=t.tagName;if(e===`INPUT`||e===`TEXTAREA`||e===`SELECT`||t.isContentEditable)return!0}return!1}releaseInternalFocus(){let e=this.shadowRoot?.activeElement;e instanceof HTMLElement&&e.blur();let t=document.activeElement;t instanceof HTMLElement&&this.contains(t)&&t.blur()}},l([c({type:Boolean,reflect:!0})],b.prototype,`open`,void 0),l([c({type:Boolean,reflect:!0})],b.prototype,`expanded`,void 0),l([c({type:Boolean,reflect:!0,attribute:`show-back`})],b.prototype,`showBack`,void 0),l([c({type:Boolean,reflect:!0})],b.prototype,`docked`,void 0),l([c({type:Boolean,reflect:!0})],b.prototype,`persistent`,void 0),l([c({type:Boolean,reflect:!0,attribute:`hide-close`})],b.prototype,`hideClose`,void 0),l([c({type:String})],b.prototype,`title`,void 0),l([c({type:String,attribute:`drawer-label`})],b.prototype,`drawerLabel`,void 0),l([c({type:String,attribute:`shortcut-key`})],b.prototype,`shortcutKey`,void 0),l([a()],b.prototype,`hasFooter`,void 0),l([u(`aside`)],b.prototype,`asideElement`,void 0),b=l([o(`drawer-widget`)],b)})))()}var S,C,w,T,E;function D(){return(D=e((()=>{x(),m(),h(),i(),S={title:`Widgets/Drawer`,component:`drawer-widget`,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`Titeltext in der Kopfzeile des Drawers`},open:{control:`boolean`,description:`Steuert, ob der Drawer geöffnet ist`},expanded:{control:`boolean`,description:`Erweitert den Drawer auf Mobile unterhalb der Kopfzeile auf volle Höhe`},showBack:{control:`boolean`,description:`Zeigt links den Zurück-Pfeil anstelle des Schließen-Buttons rechts`},docked:{control:`boolean`,description:`Bindet den Drawer ab 48em als angedocktes Flex-Panel ein`}},args:{title:`Einstellungen`,open:!0,expanded:!1,showBack:!1,docked:!1},render:e=>r`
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
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Split-View- und Bottom-Sheet-Panel (`<drawer-widget>`)."}}}},C={},w={args:{title:`Vorhersage bearbeiten`,open:!0,expanded:!0,showBack:!0}},T={args:{open:!1}},E=[`defaultStory`,`subPanelWithBack`,`closed`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Vorhersage bearbeiten",
    open: true,
    expanded: true,
    showBack: true
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{E as __namedExportsOrder,T as closed,S as default,C as defaultStory,w as subPanelWithBack};