import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-DecBq06V.js";import{n as u,t as d}from"./base.widget-DSGq0O7b.js";import{r as f,t as p}from"./if-defined-C_V-C1Ku.js";import{n as m}from"./when-WXBWJpxe.js";import{t as h}from"./button.input-B2hXKtsa.js";import{n as g,t as _}from"./hotkey-D6No-geV.js";import{t as v}from"./bottom-sheet.widget-C6rmdO3w.js";import{n as y}from"./map-zJDtNh_9.js";import{t as b}from"./text.input-DckwoHfp.js";import{t as x}from"./pagination.widget-CIwSMCCy.js";import{t as S}from"./avatar.widget-CXOeLMkE.js";var C;function w(){return(w=e((()=>{C=`:host{box-sizing:border-box;--drawer-inset-x:1rem;display:contents}.kc-drawer__mobile-footer{flex-direction:column;gap:.75rem;width:100%;display:flex}.kc-drawer__mobile-footer:not(.has-content){display:none}.kc-drawer__stack{box-sizing:border-box;text-align:left;width:100%;min-width:0;color:var(--color-text-primary);flex-direction:column;align-items:stretch;gap:1rem;display:flex}.kc-drawer__profile{align-items:center;gap:var(--space-3);box-sizing:border-box;width:100%;min-width:0;display:flex}.kc-drawer__avatar{border-radius:var(--radius-md);border:var(--border-width) solid var(--color-border);background:var(--color-raised-bg);box-sizing:border-box;flex-shrink:0;width:44px;height:44px;overflow:hidden}.kc-drawer__profile-icon{border-radius:var(--radius-md);border:var(--border-width) solid var(--color-border);background:var(--color-raised-bg);width:44px;height:44px;color:var(--color-text-secondary);box-sizing:border-box;flex-shrink:0;justify-content:center;align-items:center;display:flex}.kc-drawer__profile-info{text-align:left;flex-direction:column;flex:1;align-items:flex-start;gap:2px;min-width:0;display:flex}.kc-drawer__profile-title{font-size:var(--text-base);font-weight:var(--font-semibold);color:var(--color-text-primary);text-overflow:ellipsis;white-space:nowrap;max-width:100%;overflow:hidden}.kc-drawer__profile-sub{font-size:var(--text-xs);color:var(--color-text-secondary);max-width:100%}.kc-drawer__stats{background:var(--color-raised-bg);border:var(--border-width) solid var(--color-border);border-radius:var(--radius-lg);grid-template-columns:repeat(auto-fit,minmax(0,1fr));display:grid;overflow:hidden}.kc-drawer__stat{text-align:left;box-sizing:border-box;flex-direction:column;justify-content:center;align-items:flex-start;gap:.25rem;min-width:0;padding:.75rem;display:flex}.kc-drawer__stat+.kc-drawer__stat{border-inline-start:var(--border-width) solid var(--color-border)}.kc-drawer__stat-label,.kc-drawer__field-label{font-size:var(--text-xs);color:var(--color-text-secondary);line-height:1.25}.kc-drawer__stat-label{text-overflow:ellipsis;white-space:nowrap;max-width:100%;overflow:hidden}.kc-drawer__stat-value{font-size:var(--text-base);font-weight:var(--font-semibold);color:var(--color-text-primary);font-variant-numeric:tabular-nums;text-overflow:ellipsis;white-space:nowrap;max-width:100%;line-height:1.25;overflow:hidden}.kc-drawer__stat-value.tone-success{color:var(--color-success)}.kc-drawer__stat-value.tone-error{color:var(--color-error)}.kc-drawer__fields{border-top:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-direction:column;display:flex}.kc-drawer__field{border-bottom:var(--border-width) solid var(--color-border);flex-direction:column;gap:.25rem;min-width:0;padding-block:.75rem;display:flex}.kc-drawer__field-value{font-size:var(--text-sm);font-weight:var(--font-medium);color:var(--color-text-primary);overflow-wrap:anywhere}.kc-drawer__field-value.is-mono{font-family:monospace;font-size:var(--text-xs)}.kc-drawer{inset:var(--header-height) 0 0 auto;z-index:var(--z-fixed);box-sizing:border-box;background-color:var(--color-drawer-bg,var(--color-super-raised-bg));width:24rem;min-width:0;min-height:0;color:var(--color-text-primary);border-inline-start:var(--border-width) solid var(--color-border);visibility:hidden;flex-direction:column;transition:translate .3s cubic-bezier(0,0,.2,1),visibility .3s;display:flex;position:fixed;translate:100%}.kc-drawer.is-open{visibility:visible;translate:0}.kc-drawer__header{height:var(--touch-target-min);padding:0 var(--drawer-inset-x);border-bottom:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-shrink:0;align-items:center;gap:.5rem;display:flex}.kc-drawer__title{text-align:left;min-width:0;font-size:var(--text-sm);font-weight:var(--font-semibold);color:var(--color-text-primary);text-overflow:ellipsis;white-space:nowrap;flex:1;margin:0;padding-inline:0;overflow:hidden}.kc-drawer__end{flex-shrink:0;align-items:center;gap:.25rem;margin-inline-end:-.5rem;display:inline-flex}.kc-drawer__pagination{--pagination-bg:transparent;--pagination-border-top:none;--pagination-padding:0;--pagination-radius:0;width:100%}.kc-drawer__body{min-height:0;padding:1rem var(--drawer-inset-x);box-sizing:border-box;flex:1;overflow:hidden auto}.kc-drawer__footer{padding:.75rem var(--drawer-inset-x) 1rem;border-top:var(--border-width) solid var(--color-border);box-sizing:border-box;flex-direction:column;flex-shrink:0;gap:.75rem;display:flex}.kc-drawer__footer button-input,.kc-drawer__mobile-footer button-input,.kc-drawer__footer ::slotted(*),.kc-drawer__mobile-footer ::slotted(*){width:100%}.kc-drawer__footer:not(.has-content){display:none}@media (width>=48em){:host([docked]){flex-shrink:0;width:0;height:100%;transition:width .3s cubic-bezier(0,0,.2,1);display:block;position:relative;overflow:hidden}:host([docked][open]){width:24rem}:host([docked][open][resizable]){width:auto}:host([docked]) .kc-drawer{height:100%;position:relative;inset:0}:host([resizable]) .kc-drawer{resize:horizontal;direction:rtl;min-width:18rem;max-width:min(44rem,70vw);overflow:hidden}:host([resizable]) .kc-drawer>*{direction:ltr}}@media (width>=64em){.kc-drawer,:host([docked][open]:not([resizable])),:host([docked]) .kc-drawer{width:26rem}}@media (prefers-reduced-motion:reduce){.kc-drawer,:host([docked]){transition:none}}`})))()}var T;function E(){return(E=e((()=>{x(),h(),v(),S(),g(),i(),s(),p(),u(),w(),T=class extends d{constructor(...e){super(...e),this.open=!1,this.title=``,this.docked=!1,this.resizable=!1,this.stats=[],this.fields=[],this.actions=[],this.mediaQuery=window.matchMedia(`(width < 48em)`),this.isMobile=this.mediaQuery.matches,this.hasFooter=!1,this.close=()=>{this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0})))},this.onFooterSlotChange=e=>{let t=e.target.assignedElements({flatten:!0}).length>0;t!==this.hasFooter&&(this.hasFooter=t)},this.handleMediaChange=e=>{this.isMobile=e.matches}}static{this.styles=[...d.styles,t(C)]}handleEscape(){this.open&&!this.isMobile&&this.close()}connectedCallback(){super.connectedCallback(),this.mediaQuery.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){this.mediaQuery.removeEventListener(`change`,this.handleMediaChange),super.disconnectedCallback()}render(){let e=!!(this.navigation&&this.navigation.total>1),t=this.hasFooter||this.actions.length>0||e;return this.isMobile?r`
        <bottom-sheet-widget .open=${this.open} title=${this.title} @close=${this.close}>
          <div slot="action" class="kc-drawer__end">
            <slot name="action"></slot>
          </div>
          ${this.renderBodyContent()}
          <div
            slot=${t?`footer`:n}
            class="kc-drawer__mobile-footer ${t?`has-content`:``}"
          >
            ${this.renderActions()}
            <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
            ${this.renderNavigation()}
          </div>
        </bottom-sheet-widget>
      `:r`
      <aside
        class="kc-drawer ${this.open?`is-open`:``}"
        part="drawer"
        aria-label=${this.title||`Seitenpanel`}
        ?inert=${!this.open}
      >
        <header class="kc-drawer__header" part="header">
          <h2 class="kc-drawer__title" part="title">${this.title}</h2>
          <div class="kc-drawer__end">
            <slot name="action"></slot>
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

        <footer class="kc-drawer__footer ${t?`has-content`:``}" part="footer">
          ${this.renderActions()}
          <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
          ${this.renderNavigation()}
        </footer>
      </aside>
    `}renderNavigation(){let e=this.navigation;if(!e||e.total<=1)return n;let t=e.index<=0,i=e.index>=e.total-1;return r`
      <pagination-widget
        class="kc-drawer__pagination"
        .disablePrevious=${t}
        .disableNext=${i}
        @previous=${()=>e.onNavigate(e.index-1)}
        @next=${()=>e.onNavigate(e.index+1)}
      >
        <span slot="previous" data-id="drawer-nav-prev" ?disabled=${t}>
          <i class="fa-solid fa-chevron-left" aria-hidden="true"></i> Zurück
        </span>
        <span slot="info" data-id="drawer-nav-counter">${e.index+1} / ${e.total}</span>
        <span slot="next" data-id="drawer-nav-next" ?disabled=${i}>
          Weiter <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </span>
      </pagination-widget>
    `}renderProfile(){let e=this.profile;if(e)return r`
      <div class="kc-drawer__profile">
        ${m(e.spielerId!==void 0,()=>r`
            <avatar-widget
              class="kc-drawer__avatar"
              .spielerId=${e.spielerId??``}
              .playerName=${e.playerName||e.title}
            ></avatar-widget>
          `,()=>m(e.icon,()=>r`
                <div
                  class="kc-drawer__profile-icon"
                  style=${f(e.iconBg?`background: ${e.iconBg}; color: white; border-color: transparent;`:void 0)}
                >
                  <i class=${e.icon} aria-hidden="true"></i>
                </div>
              `))}
        <div class="kc-drawer__profile-info">
          <strong class="kc-drawer__profile-title">${e.title}</strong>
          ${m(e.subtitle,()=>r`<span class="kc-drawer__profile-sub">${e.subtitle}</span>`)}
        </div>
      </div>
    `}renderActions(){return r`
      ${y(this.actions,e=>r`
          <button-input
            appearance=${e.appearance??`secondary`}
            variant=${e.variant??`full`}
            ?disabled=${e.disabled}
            data-id=${f(e.dataId)}
            @click=${e.onClick}
          >
            ${m(e.icon,()=>r`<i class=${e.icon} aria-hidden="true"></i>`)} ${e.label}
          </button-input>
        `)}
    `}renderBodyContent(){let e=this.fields.filter(e=>!!e.value?.trim());return r`
      <div class="kc-drawer__stack">
        ${this.renderProfile()}
        <slot name="profile"></slot>
        ${m(this.stats.length>0,()=>r`
            <div class="kc-drawer__stats">
              ${y(this.stats,e=>r`
                  <div class="kc-drawer__stat">
                    <span class="kc-drawer__stat-label">${e.label}</span>
                    <strong class="kc-drawer__stat-value ${e.tone?`tone-${e.tone}`:``}">
                      ${e.value}
                    </strong>
                  </div>
                `)}
            </div>
          `)}
        ${m(e.length>0,()=>r`
            <div class="kc-drawer__fields">
              ${y(e,e=>r`
                  <div class="kc-drawer__field">
                    <span class="kc-drawer__field-label">${e.label}</span>
                    <span class="kc-drawer__field-value ${e.mono?`is-mono`:``}">${e.value}</span>
                  </div>
                `)}
            </div>
          `)}
        <slot></slot>
      </div>
    `}updated(e){super.updated(e),e.has(`open`)&&this.dispatchEvent(new CustomEvent(`drawer-state-change`,{detail:{open:this.open},bubbles:!0,composed:!0}))}},l([c({type:Boolean,reflect:!0})],T.prototype,`open`,void 0),l([c({type:String})],T.prototype,`title`,void 0),l([c({type:Boolean,reflect:!0})],T.prototype,`docked`,void 0),l([c({type:Boolean,reflect:!0})],T.prototype,`resizable`,void 0),l([c({attribute:!1})],T.prototype,`profile`,void 0),l([c({type:Array})],T.prototype,`stats`,void 0),l([c({type:Array})],T.prototype,`fields`,void 0),l([c({type:Array})],T.prototype,`actions`,void 0),l([c({attribute:!1})],T.prototype,`navigation`,void 0),l([a()],T.prototype,`isMobile`,void 0),l([a()],T.prototype,`hasFooter`,void 0),l([_(`Escape`)],T.prototype,`handleEscape`,null),T=l([o(`drawer-widget`)],T)})))()}var D,O,k,A,j;function M(){return(M=e((()=>{E(),h(),b(),i(),D={title:`Widgets/Drawer`,component:`drawer-widget`,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`Titeltext in der Kopfzeile des Drawers`},open:{control:`boolean`,description:`Steuert, ob der Drawer geöffnet ist`},docked:{control:`boolean`,description:`Bindet den Drawer ab 48em als angedocktes Flex-Panel ein`},resizable:{control:`boolean`,description:`Erlaubt horizontales Ändern der Breite per CSS`}},args:{title:`Einstellungen`,open:!0,docked:!1,resizable:!1},render:e=>r`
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
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Seitenpanel (`<drawer-widget>`)."}}}},O={},k={args:{title:`Details`,open:!0,docked:!0,resizable:!0}},A={args:{open:!1}},j=[`defaultStory`,`dockedResizable`,`closed`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Details",
    open: true,
    docked: true,
    resizable: true
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...A.parameters?.docs?.source}}}})))()}M();export{j as __namedExportsOrder,A as closed,D as default,O as defaultStory,k as dockedResizable};