import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{a as i,l as a,r as o,s,t as c}from"./decorate-Cf2_IFlA.js";import{n as l,t as u}from"./base.widget-DSGq0O7b.js";import{n as d}from"./when-WXBWJpxe.js";import{t as f}from"./button.input-B07lcjcu.js";import{n as p,t as m}from"./hotkey-D6No-geV.js";import{n as h}from"./map-zJDtNh_9.js";import{t as g}from"./text.input-BIZeL_c7.js";import{t as _}from"./form.widget-CHgQlZiD.js";var v;function y(){return(y=e((()=>{v=`:host{box-sizing:border-box;display:contents}.kc-drawer__mobile{gap:var(--space-4);padding:var(--space-3) var(--space-5) var(--space-5);box-sizing:border-box;flex-direction:column;display:flex}.kc-drawer__stack{gap:var(--space-4);flex-direction:column;display:flex}.kc-drawer__stats{gap:var(--space-2);grid-template-columns:repeat(auto-fit,minmax(84px,1fr));display:grid}.kc-drawer__stat{padding:var(--space-2) var(--space-3);border:var(--border-width) solid var(--color-border);border-radius:var(--radius-md);background:var(--color-raised-bg);flex-direction:column;gap:2px;min-width:0;display:flex}.kc-drawer__stat-label,.kc-drawer__field-label{font-size:var(--text-xs);color:var(--color-text-secondary)}.kc-drawer__stat-value{font-size:var(--text-sm);font-weight:var(--font-bold);color:var(--color-text-primary);font-variant-numeric:tabular-nums;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.kc-drawer__stat-value.tone-success{color:var(--color-success)}.kc-drawer__stat-value.tone-error{color:var(--color-error)}.kc-drawer__fields{gap:var(--space-3);padding:var(--space-3);border:var(--border-width) solid var(--color-border);border-radius:var(--radius-md);background:var(--color-raised-bg);grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.kc-drawer__field{flex-direction:column;gap:2px;min-width:0;display:flex}.kc-drawer__field.is-full{grid-column:1/-1}.kc-drawer__field-value{font-size:var(--text-sm);font-weight:var(--font-medium);color:var(--color-text-primary);overflow-wrap:anywhere}.kc-drawer__field-value.is-mono{font-family:monospace;font-size:var(--text-xs)}.kc-drawer{inset:var(--header-height) 0 0 auto;z-index:var(--z-fixed);box-sizing:border-box;background-color:var(--color-drawer-bg,var(--color-super-raised-bg));width:24rem;min-width:0;min-height:0;color:var(--color-text-primary);border-inline-start:var(--border-width) solid var(--color-border);visibility:hidden;flex-direction:column;transition:translate .3s cubic-bezier(0,0,.2,1),visibility .3s;display:flex;position:fixed;translate:100%}.kc-drawer.is-open{visibility:visible;translate:0}.kc-drawer__header{align-items:center;gap:var(--space-1);height:var(--touch-target-min);padding-inline:var(--space-2);border-bottom:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-shrink:0;display:flex}.kc-drawer__title{min-width:0;padding-inline:var(--space-2);font-size:var(--text-sm);font-weight:var(--font-medium);color:var(--color-text-primary);text-overflow:ellipsis;white-space:nowrap;flex:1;margin:0;overflow:hidden}.kc-drawer__end{align-items:center;gap:var(--space-1);flex-shrink:0;display:inline-flex}.kc-drawer__body{min-height:0;padding:var(--space-4);box-sizing:border-box;flex:1;overflow:hidden auto}.kc-drawer__footer{padding:var(--space-3) var(--space-4);border-top:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-shrink:0}@media (width>=48em){:host([docked]){flex-shrink:0;width:0;height:100%;transition:width .3s cubic-bezier(0,0,.2,1);display:block;position:relative;overflow:hidden}:host([docked][open]){width:24rem}:host([docked][open][resizable]){width:auto}:host([docked]) .kc-drawer{height:100%;position:relative;inset:0}:host([resizable]) .kc-drawer{resize:horizontal;direction:rtl;min-width:18rem;max-width:min(44rem,70vw);overflow:hidden}:host([resizable]) .kc-drawer>*{direction:ltr}}@media (width>=64em){.kc-drawer,:host([docked][open]:not([resizable])),:host([docked]) .kc-drawer{width:26rem}}@media (prefers-reduced-motion:reduce){.kc-drawer,:host([docked]){transition:none}}`})))()}var b;function x(){return(x=e((()=>{f(),_(),p(),r(),o(),l(),y(),b=class extends u{constructor(...e){super(...e),this.open=!1,this.title=``,this.docked=!1,this.resizable=!1,this.stats=[],this.fields=[],this.mediaQuery=window.matchMedia(`(width < 48em)`),this.isMobile=this.mediaQuery.matches,this.close=()=>{this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0})))},this.handleMediaChange=e=>{this.isMobile=e.matches}}static{this.styles=[...u.styles,t(v)]}handleEscape(){this.open&&!this.isMobile&&this.close()}connectedCallback(){super.connectedCallback(),this.mediaQuery.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){this.mediaQuery.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}render(){return this.isMobile?d(this.open,()=>n`
          <form-widget .modalTitle=${this.title} @cancel=${this.close}>
            <div class="kc-drawer__mobile">
              <slot name="header-end"></slot>
              ${this.renderBodyContent()}
              <slot name="footer"></slot>
            </div>
          </form-widget>
        `):n`
      <aside
        class="kc-drawer ${this.open?`is-open`:``}"
        part="drawer"
        aria-label=${this.title||`Seitenpanel`}
        ?inert=${!this.open}
      >
        <header class="kc-drawer__header" part="header">
          <h2 class="kc-drawer__title" part="title">${this.title}</h2>
          <div class="kc-drawer__end">
            <slot name="header-end"></slot>
            <button-input
              variant="ghost"
              size="icon"
              label="Schließen"
              title="Schließen (Esc)"
              data-id="drawer-close-btn"
              @click=${this.close}
            >
              <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button-input>
          </div>
        </header>

        <div class="kc-drawer__body" part="body">${this.renderBodyContent()}</div>

        <footer class="kc-drawer__footer" part="footer">
          <slot name="footer"></slot>
        </footer>
      </aside>
    `}renderBodyContent(){return n`
      <div class="kc-drawer__stack">
        <slot name="profile"></slot>
        ${d(this.stats.length>0,()=>n`
            <div class="kc-drawer__stats">
              ${h(this.stats,e=>n`
                  <div class="kc-drawer__stat">
                    <span class="kc-drawer__stat-label">${e.label}</span>
                    <strong class="kc-drawer__stat-value ${e.tone?`tone-${e.tone}`:``}">
                      ${e.value}
                    </strong>
                  </div>
                `)}
            </div>
          `)}
        ${d(this.fields.length>0,()=>n`
            <div class="kc-drawer__fields">
              ${h(this.fields,e=>n`
                  <div class="kc-drawer__field ${e.full?`is-full`:``}">
                    <span class="kc-drawer__field-label">${e.label}</span>
                    <span class="kc-drawer__field-value ${e.mono?`is-mono`:``}">${e.value}</span>
                  </div>
                `)}
            </div>
          `)}
        <slot></slot>
      </div>
    `}updated(e){super.updated(e),e.has(`open`)&&this.dispatchEvent(new CustomEvent(`drawer-state-change`,{detail:{open:this.open},bubbles:!0,composed:!0}))}},c([s({type:Boolean,reflect:!0})],b.prototype,`open`,void 0),c([s({type:String})],b.prototype,`title`,void 0),c([s({type:Boolean,reflect:!0})],b.prototype,`docked`,void 0),c([s({type:Boolean,reflect:!0})],b.prototype,`resizable`,void 0),c([s({type:Array})],b.prototype,`stats`,void 0),c([s({type:Array})],b.prototype,`fields`,void 0),c([i()],b.prototype,`isMobile`,void 0),c([m(`Escape`)],b.prototype,`handleEscape`,null),b=c([a(`drawer-widget`)],b)})))()}var S,C,w,T,E;function D(){return(D=e((()=>{x(),f(),g(),r(),S={title:`Widgets/Drawer`,component:`drawer-widget`,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`Titeltext in der Kopfzeile des Drawers`},open:{control:`boolean`,description:`Steuert, ob der Drawer geöffnet ist`},docked:{control:`boolean`,description:`Bindet den Drawer ab 48em als angedocktes Flex-Panel ein`},resizable:{control:`boolean`,description:`Erlaubt horizontales Ändern der Breite per CSS`}},args:{title:`Einstellungen`,open:!0,docked:!1,resizable:!1},render:e=>n`
    <drawer-widget
      title=${e.title}
      ?open=${e.open}
      ?docked=${e.docked}
      ?resizable=${e.resizable}
    >
      <div class="flex flex-col gap-4">
        <text-input placeholder="Gruppenname eingeben"></text-input>
        <p class="m-0 text-xs text-secondary">Änderungen werden direkt für alle Mitglieder übernommen.</p>
      </div>
      <div slot="footer">
        <button-input appearance="primary" class="w-full">Fertig</button-input>
      </div>
    </drawer-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Seitenpanel (`<drawer-widget>`)."}}}},C={},w={args:{title:`Details`,open:!0,docked:!0,resizable:!0}},T={args:{open:!1}},E=[`defaultStory`,`dockedResizable`,`closed`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Details",
    open: true,
    docked: true,
    resizable: true
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{E as __namedExportsOrder,T as closed,S as default,C as defaultStory,w as dockedResizable};