import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-DecBq06V.js";import{n as l,t as u}from"./base.widget-DSGq0O7b.js";import{r as d,t as f}from"./if-defined-C_V-C1Ku.js";import{n as p}from"./when-WXBWJpxe.js";import{t as m}from"./button.input-B2hXKtsa.js";import{n as h}from"./map-zJDtNh_9.js";import{t as g}from"./skeleton.widget-BsbxL7LT.js";import{t as _}from"./card.item-nn0SWo4u.js";import{t as v}from"./context-menu.widget-BeZQq5-N.js";var y;function b(){return(b=e((()=>{y=`:host{box-sizing:border-box;width:100%;min-width:0;height:100%;display:block}.termin-card-item{--card-padding:var(--termin-card-padding,var(--space-4));--card-gap:var(--termin-card-gap,var(--space-3));--card-header-bg:transparent;--card-header-border-bottom:1px solid var(--color-border);--card-header-padding:0 0 var(--space-3) 0;--card-header-align:flex-start;--card-title-font-size:var(--text-base);--card-title-font-weight:var(--font-semibold);--card-title-white-space:normal;--card-title-overflow-wrap:anywhere;--card-title-line-height:var(--leading-normal);height:100%}.card-body{gap:var(--space-3);flex-direction:column;flex:1;min-width:0;height:100%;display:flex}.card-description-row{min-width:0;font-size:var(--text-sm);color:var(--color-text-default);flex:1 0 auto;align-items:flex-start;display:flex}.card-info-text{overflow-wrap:anywhere;flex:1;min-width:0}.card-stats-row{align-items:center;gap:var(--space-2);font-size:var(--text-sm);color:var(--color-text-default);margin-top:auto;display:flex}.stat-col{min-width:0;padding:var(--space-2) var(--space-3);text-align:center;flex:1}.stat-label{font-size:var(--text-xs);color:var(--color-text-secondary);font-weight:var(--font-medium);margin-bottom:var(--space-1);text-transform:uppercase;letter-spacing:.5px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.stat-value{font-size:var(--text-base);font-weight:var(--font-semibold);color:var(--color-text-primary);white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.stat-divider{background:var(--color-border);flex-shrink:0;width:1px;height:32px}.card-footer{align-self:end;width:100%;display:block}.card-detail-btn{--button-border-radius:var(--radius-lg);--skeleton-radius:var(--radius-lg);width:100%;display:block}.card-detail-btn::part(button){width:100%}.termin-card-skeleton-header{gap:var(--space-1);padding-bottom:var(--space-3);border-bottom:1px solid var(--color-border);flex-direction:column;display:flex}.termin-card-skeleton-title{font-size:var(--text-base);line-height:var(--leading-normal);margin:0}.termin-card-skeleton-date{font-size:var(--text-sm);margin:0}.stat-col skeleton-widget{margin-inline:auto}`})))()}var x;function S(){return(S=e((()=>{m(),_(),g(),i(),o(),f(),l(),b(),x=class extends u{constructor(...e){super(...e),this.title=``,this.date=``,this.description=``,this.stats=[],this.actionLabel=`Termin öffnen`,this.actionDisabled=!1,this.loading=!1,this.handleOpen=()=>{this.dispatchEvent(new CustomEvent(`termin-open`,{bubbles:!0,composed:!0}))}}static{this.styles=[...u.styles,t(y)]}render(){return r`
      <card-item
        class="termin-card-item"
        .title=${this.loading?``:this.title}
        .description=${this.loading?``:this.date}
        aria-busy=${this.loading?`true`:n}
      >
        ${p(this.loading,()=>r`
            <div slot="header" class="termin-card-skeleton-header">
              <h2 class="termin-card-skeleton-title"><skeleton-widget type="text" size="md"></skeleton-widget></h2>
              <p class="termin-card-skeleton-date"><skeleton-widget type="text" size="sm"></skeleton-widget></p>
            </div>
          `,()=>r`<slot name="action" slot="action"></slot>`)}

        <div slot="content" class="card-body">
          <div class="card-description-row">
            ${p(this.loading,()=>r`<skeleton-widget type="text" size="lg"></skeleton-widget>`,()=>r`<span class="card-info-text" data-id="termin-description">${this.description}</span>`)}
          </div>

          ${p(this.loading,()=>r`
              <div class="card-stats-row">
                ${h([0,1,2],e=>r`
                    ${p(e>0,()=>r`<div class="stat-divider"></div>`)}
                    <div class="stat-col">
                      <div class="stat-label"><skeleton-widget type="text" size="sm"></skeleton-widget></div>
                      <div class="stat-value"><skeleton-widget type="text" size="md"></skeleton-widget></div>
                    </div>
                  `)}
              </div>
            `,()=>p(this.stats.length>0,()=>r`
                  <div class="card-stats-row">
                    ${h(this.stats,(e,t)=>r`
                        ${p(t>0,()=>r`<div class="stat-divider"></div>`)}
                        <div class="stat-col">
                          <div class="stat-label">${this.renderStatLabel(e)}</div>
                          <div class="stat-value" data-id=${d(e.dataId)} title=${d(e.tooltip)}>
                            ${e.value}
                          </div>
                        </div>
                      `)}
                  </div>
                `))}
        </div>

        <div slot="footer" class="card-footer">
          ${p(this.loading,()=>r`<skeleton-widget type="control" size="full" class="card-detail-btn"></skeleton-widget>`,()=>r`
              <button-input
                appearance="primary"
                variant="full"
                class="card-detail-btn"
                data-id="termin-detail-btn"
                ?disabled=${this.actionDisabled}
                @click=${this.handleOpen}
              >
                ${this.actionLabel}
              </button-input>
            `)}
        </div>
      </card-item>
    `}renderStatLabel(e){if(e.icon){let t=e.iconColor?`color: ${e.iconColor};`:n;return r`<i class=${e.icon} style=${t}></i>`}return e.label?r`${e.label}`:n}},c([s({type:String})],x.prototype,`title`,void 0),c([s({type:String})],x.prototype,`date`,void 0),c([s({type:String})],x.prototype,`description`,void 0),c([s({type:Array})],x.prototype,`stats`,void 0),c([s({type:String})],x.prototype,`actionLabel`,void 0),c([s({type:Boolean})],x.prototype,`actionDisabled`,void 0),c([s({type:Boolean,reflect:!0})],x.prototype,`loading`,void 0),x=c([a(`termin-card`)],x)})))()}var C,w,T,E,D,O,k;function A(){return(A=e((()=>{S(),v(),m(),i(),C=[{icon:`fas fa-users`,value:12},{label:`€`,value:`38.50`},{icon:`fa-solid fa-crown`,iconColor:`var(--color-warning)`,value:`Max`,tooltip:`Max Mustermann`}],w={title:`Widgets/TerminCard`,component:`termin-card`,tags:[`autodocs`],args:{title:`Kegelabend März`,date:`14.03.2026`,description:`Regulärer Kegelabend auf den Bahnen 1 und 2.`,actionLabel:`Termin öffnen`,actionDisabled:!1,loading:!1},render:e=>r`
    <div style="max-width: 340px;">
      <termin-card
        .title=${e.title}
        .date=${e.date}
        .description=${e.description}
        .stats=${C}
        .actionLabel=${e.actionLabel}
        ?actionDisabled=${e.actionDisabled}
        ?loading=${e.loading}
      ></termin-card>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Terminkarte {@link TerminCardWidget} (`<termin-card>`)."}}}},T={},E={render:e=>r`
    <div style="max-width: 340px;">
      <termin-card
        .title=${e.title}
        .date=${e.date}
        .description=${e.description}
        .stats=${[{label:`Ø`,value:`3.21`},{label:`€`,value:`38.50`},{icon:`fa-solid fa-crown`,iconColor:`var(--color-warning)`,value:`Max`,tooltip:`Max Mustermann`}]}
      >
        <context-menu-widget slot="action">
          <button-input appearance="secondary" variant="ghost">Verwalten</button-input>
          <button-input appearance="secondary" variant="ghost">Exportieren</button-input>
          <button-input appearance="secondary" variant="ghost">Bearbeiten</button-input>
          <button-input appearance="destructive" variant="ghost">Löschen</button-input>
        </context-menu-widget>
      </termin-card>
    </div>
  `},D={args:{loading:!0}},O={render:()=>r`
    <div style="display: grid; grid-template-columns: repeat(2, minmax(260px, 340px)); gap: var(--space-4);">
      <termin-card title="Kurzer Termin" date="01.05.2026" description="Kurz" .stats=${C}></termin-card>
      <termin-card
        title="Sehr langer Termin mit mehrzeiliger Beschreibung"
        date="02.05.2026"
        description="Eine deutlich längere Beschreibung, die über mehrere Zeilen umbricht. Der zusätzliche Platz öffnet sich oberhalb der Statistikzeile, während der Abstand zwischen Statistikzeile und Button konstant bleibt."
        .stats=${C}
      ></termin-card>
    </div>
  `},k=[`defaultStory`,`withActionMenuStory`,`loadingStory`,`gridAlignmentStory`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <div style="max-width: 340px;">
      <termin-card
        .title=\${args["title"]}
        .date=\${args["date"]}
        .description=\${args["description"]}
        .stats=\${[{
    label: "Ø",
    value: "3.21"
  }, {
    label: "€",
    value: "38.50"
  }, {
    icon: "fa-solid fa-crown",
    iconColor: "var(--color-warning)",
    value: "Max",
    tooltip: "Max Mustermann"
  }]}
      >
        <context-menu-widget slot="action">
          <button-input appearance="secondary" variant="ghost">Verwalten</button-input>
          <button-input appearance="secondary" variant="ghost">Exportieren</button-input>
          <button-input appearance="secondary" variant="ghost">Bearbeiten</button-input>
          <button-input appearance="destructive" variant="ghost">Löschen</button-input>
        </context-menu-widget>
      </termin-card>
    </div>
  \`
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: grid; grid-template-columns: repeat(2, minmax(260px, 340px)); gap: var(--space-4);">
      <termin-card title="Kurzer Termin" date="01.05.2026" description="Kurz" .stats=\${SAMPLE_STATS}></termin-card>
      <termin-card
        title="Sehr langer Termin mit mehrzeiliger Beschreibung"
        date="02.05.2026"
        description="Eine deutlich längere Beschreibung, die über mehrere Zeilen umbricht. Der zusätzliche Platz öffnet sich oberhalb der Statistikzeile, während der Abstand zwischen Statistikzeile und Button konstant bleibt."
        .stats=\${SAMPLE_STATS}
      ></termin-card>
    </div>
  \`
}`,...O.parameters?.docs?.source}}}})))()}A();export{k as __namedExportsOrder,w as default,T as defaultStory,O as gridAlignmentStory,D as loadingStory,E as withActionMenuStory};