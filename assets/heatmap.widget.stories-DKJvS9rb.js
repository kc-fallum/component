import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-BEG2B5zm.js";import{n as c,t as l}from"./base.widget-DSGq0O7b.js";import{n as u}from"./when-WXBWJpxe.js";import{n as d,t as f}from"./repeat-CNei7SfR.js";import{n as p}from"./map-zJDtNh_9.js";var m;function h(){return(h=e((()=>{m=`:host{width:100%;display:block;container:heatmap/inline-size}.heatmap-container{gap:var(--space-2);flex-direction:column;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}.batch-row{align-items:center;gap:var(--space-3);padding:var(--space-2) var(--space-3);box-sizing:border-box;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}.batch-label{flex:0 0 var(--heatmap-label-width,60px);align-items:center;min-width:0;display:flex}.batch-action{justify-content:flex-end;align-items:center;min-width:0;display:none}.batch-action:has(::slotted(*)){flex:0 0 var(--heatmap-action-width,auto);display:flex}::slotted([slot^=label-]){font-size:var(--text-sm);font-weight:var(--font-semibold,600);color:var(--color-text-secondary);white-space:nowrap;text-overflow:ellipsis;width:-webkit-fill-available;width:-moz-available;width:stretch;overflow:hidden}::slotted([slot^=action-]){font-size:var(--text-sm);font-weight:var(--font-bold,700);color:var(--color-text-primary);text-align:right;width:-webkit-fill-available;width:-moz-available;width:stretch}.cells-wrapper{flex:auto;width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:0;container:heatmap-cells/inline-size}.cells-grid{grid-template-columns:repeat(var(--heatmap-columns,12), 1fr);gap:var(--space-2,8px);align-items:center;width:-webkit-fill-available;width:-moz-available;width:stretch;display:grid}.cell{border-radius:var(--radius-sm,6px);border:1px solid var(--cell-border,var(--color-border,#ffffff1a));background:var(--cell-bg,var(--color-surface-bg,#ffffff0d));width:-webkit-fill-available;width:-moz-available;width:stretch;height:38px;color:var(--cell-text,var(--color-text-primary));-webkit-user-select:none;user-select:none;box-sizing:border-box;justify-content:center;align-items:center;display:flex}:host([interactive]) .cell{cursor:pointer}@media (hover:hover) and (pointer:fine){:host([interactive]) .cell:hover{opacity:.85}}@media (any-pointer:coarse){:host([interactive]) .cell{min-height:44px}}:host(:not([interactive])) .cell{cursor:default}.cell .cell-label{font-size:var(--text-xs,12px);font-weight:var(--font-semibold,600);text-align:center;line-height:1}@container heatmap-cells (width<38.75rem){.cells-grid{grid-template-columns:repeat(6,1fr)}}@container heatmap-cells (width<23.75rem){.cells-grid{grid-template-columns:repeat(4,1fr)}}@container heatmap (width<48rem){.batch-row{gap:var(--space-2);padding:var(--space-2);flex-wrap:wrap}.batch-label{flex:auto}.batch-action{flex:none}.cells-wrapper{margin-top:var(--space-1);flex:0 0 100%;order:3}.cell{height:34px}}`})))()}var g;function _(){return(_=e((()=>{r(),a(),f(),c(),h(),g=class extends l{constructor(...e){super(...e),this.batches=[],this.interactive=!1}static{this.styles=[...l.styles,t(m)]}render(){return n`
      <div class="heatmap-container">
        ${d(this.batches,e=>e.id,e=>this.renderBatchRow(e))}
      </div>
    `}renderBatchRow(e){return n`
      <div class="batch-row" role="row">
        <div class="batch-label" role="rowheader">
          <slot name="label-${e.id}"></slot>
        </div>

        <div class="cells-wrapper">
          <div class="cells-grid">${p(e.items,t=>this.renderCell(e.id,t))}</div>
        </div>

        <div class="batch-action">
          <slot name="action-${e.id}"></slot>
        </div>
      </div>
    `}renderCell(e,t){let r=`
      ${t.bgColor?`--cell-bg: ${t.bgColor};`:``}
      ${t.textColor?`--cell-text: ${t.textColor};`:``}
      ${t.borderColor?`--cell-border: ${t.borderColor};`:``}
    `;return n`
      <div class="cell" style="${r}" role="gridcell" @click=${()=>this.handleCellClick(e,t)}>
        ${u(t.label,()=>n`<span class="cell-label">${t.label}</span>`)}
      </div>
    `}handleCellClick(e,t){if(!this.interactive)return;let n={batchId:e,itemId:t.id,payload:t.payload};this.dispatchEvent(new CustomEvent(`cell-click`,{detail:n,bubbles:!0,composed:!0}))}},s([o({type:Array})],g.prototype,`batches`,void 0),s([o({type:Boolean,reflect:!0})],g.prototype,`interactive`,void 0),g=s([i(`heatmap-widget`)],g)})))()}var v,y,b,x,S;function C(){return(C=e((()=>{_(),r(),v={title:`Widgets/Heatmap`,component:`heatmap-widget`,tags:[`autodocs`],argTypes:{batches:{control:`object`,description:`Datenzeilen (Batches) und deren Zellen`},interactive:{control:`boolean`,description:`Aktiviert Klick-Interaktionen auf den einzelnen Zellen`}},args:{batches:[{id:`row-1`,items:[{id:`c1`,label:`100`,bgColor:`var(--color-success, #22c55e)`,textColor:`#fff`},{id:`c2`,label:`85`,bgColor:`#86efac`,textColor:`#166534`},{id:`c3`,label:`40`,bgColor:`#fef08a`,textColor:`#854d0e`},{id:`c4`,label:`15`,bgColor:`#fca5a5`,textColor:`#991b1b`},{id:`c5`,label:`0`,bgColor:`var(--color-destructive, #ef4444)`,textColor:`#fff`}]},{id:`row-2`,items:[{id:`c6`,label:`90`,bgColor:`#4ade80`,textColor:`#fff`},{id:`c7`,label:`95`,bgColor:`#22c55e`,textColor:`#fff`},{id:`c8`,label:`70`,bgColor:`#fef08a`,textColor:`#854d0e`},{id:`c9`,label:`50`,bgColor:`#fcd34d`,textColor:`#78350f`},{id:`c10`,label:`20`,bgColor:`#fca5a5`,textColor:`#991b1b`}]}],interactive:!1},render:e=>n`
    <heatmap-widget .batches=${e.batches} ?interactive=${e.interactive}>
      <span slot="label-row-1" style="font-weight: 600; padding-right: 8px;">Kegler A</span>
      <span slot="label-row-2" style="font-weight: 600; padding-right: 8px;">Kegler B</span>
    </heatmap-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Heatmap-Widget (`<heatmap-widget>`)."}}}},y={},b={args:{interactive:!0}},x={args:{interactive:!0,batches:[{id:`row-1`,items:[{id:`k1`,label:`Holz 9`,bgColor:`#22c55e`,textColor:`#fff`},{id:`k2`,label:`Holz 7`,bgColor:`#86efac`,textColor:`#166534`},{id:`k3`,label:`Pudel`,bgColor:`#ef4444`,textColor:`#fff`}]},{id:`row-2`,items:[{id:`k4`,label:`Holz 8`,bgColor:`#4ade80`,textColor:`#fff`},{id:`k5`,label:`Holz 9`,bgColor:`#22c55e`,textColor:`#fff`},{id:`k6`,label:`Holz 6`,bgColor:`#fef08a`,textColor:`#854d0e`}]}]}},S=[`defaultStory`,`interactive`,`kegelabendErgebnisse`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    interactive: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    interactive: true,
    batches: [{
      id: "row-1",
      items: [{
        id: "k1",
        label: "Holz 9",
        bgColor: "#22c55e",
        textColor: "#fff"
      }, {
        id: "k2",
        label: "Holz 7",
        bgColor: "#86efac",
        textColor: "#166534"
      }, {
        id: "k3",
        label: "Pudel",
        bgColor: "#ef4444",
        textColor: "#fff"
      }]
    }, {
      id: "row-2",
      items: [{
        id: "k4",
        label: "Holz 8",
        bgColor: "#4ade80",
        textColor: "#fff"
      }, {
        id: "k5",
        label: "Holz 9",
        bgColor: "#22c55e",
        textColor: "#fff"
      }, {
        id: "k6",
        label: "Holz 6",
        bgColor: "#fef08a",
        textColor: "#854d0e"
      }]
    }] satisfies HeatmapBatch[]
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{S as __namedExportsOrder,v as default,y as defaultStory,b as interactive,x as kegelabendErgebnisse};