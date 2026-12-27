import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-Cf2_IFlA.js";import{n as c,t as l}from"./base.widget-DSGq0O7b.js";import{t as u}from"./button.input-B07lcjcu.js";var d;function f(){return(f=e((()=>{d=`*,:before,:after{box-sizing:border-box}:host{width:100%;line-height:var(--leading-normal);display:block;container:pagination/inline-size}.pagination-controls{justify-content:space-between;align-items:center;gap:var(--space-3);padding:var(--space-3);background-color:var(--color-raised-bg);border-top:1px solid var(--color-border);border-bottom-left-radius:var(--radius-xl);border-bottom-right-radius:var(--radius-xl);display:flex}.pagination-button{--button-border-radius:var(--radius-md)}.pagination-button::part(button){align-items:center;gap:var(--space-2);padding:var(--space-2) var(--space-4);background-color:var(--color-super-raised-bg);border:1px solid var(--color-border);color:var(--color-text-default);font-size:var(--text-sm);font-weight:var(--font-medium);cursor:pointer;display:flex}@media (hover:hover) and (pointer:fine){.pagination-button:hover:not(:disabled){background-color:var(--color-hover)}}.pagination-button:disabled{opacity:.5;cursor:not-allowed}.pagination-info{text-align:center;min-width:0;color:var(--color-text-secondary);font-size:var(--text-sm);font-weight:var(--font-medium);flex:auto}@container pagination (width<23rem){.pagination-controls{gap:var(--space-2);padding:var(--space-2)}.pagination-button::part(button){padding:var(--space-2) var(--space-3)}}@media (any-pointer:coarse){.pagination-button::part(button){min-height:44px}}`})))()}var p;function m(){return(m=e((()=>{r(),a(),c(),f(),p=class extends l{constructor(...e){super(...e),this.disablePrevious=!1,this.disableNext=!1}static{this.styles=[...l.styles,t(d)]}render(){return n`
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
    `}handlePrevious(){this.disablePrevious||this.dispatchEvent(new CustomEvent(`previous`,{bubbles:!0,composed:!0}))}handleNext(){this.disableNext||this.dispatchEvent(new CustomEvent(`next`,{bubbles:!0,composed:!0}))}},s([o({type:Boolean})],p.prototype,`disablePrevious`,void 0),s([o({type:Boolean})],p.prototype,`disableNext`,void 0),p=s([i(`pagination-widget`)],p)})))()}var h,g,_,v,y;function b(){return(b=e((()=>{m(),u(),r(),h={title:`Compositores/Container/Pagination`,component:`pagination-widget`,tags:[`autodocs`],argTypes:{disablePrevious:{control:`boolean`,description:`Deaktiviert die Schaltfläche für die vorherige Seite`},disableNext:{control:`boolean`,description:`Deaktiviert die Schaltfläche für die nächste Seite`}},args:{disablePrevious:!1,disableNext:!1},render:e=>n`
    <pagination-widget ?disablePrevious=${e.disablePrevious} ?disableNext=${e.disableNext}>
      <span slot="previous">
        <i class="fa-solid fa-chevron-left" style="margin-right: var(--space-1)"></i>
        Zurück
      </span>
      <span slot="info">Seite 2 von 5</span>
      <span slot="next">
        Weiter
        <i class="fa-solid fa-chevron-right" style="margin-left: var(--space-1)"></i>
      </span>
    </pagination-widget>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für das Paginierungs-Widget `pagination-widget` ({@link PaginationWidget})."}}}},g={},_={args:{disablePrevious:!0,disableNext:!1}},v={args:{disablePrevious:!1,disableNext:!0}},y=[`defaultStory`,`firstPage`,`lastPage`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`Standard-Story für das Paginierungs-Widget auf einer mittleren Seite.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    disablePrevious: true,
    disableNext: false
  }
}`,..._.parameters?.docs?.source},description:{story:`Zustand auf der ersten Seite mit deaktivierter Zurück-Schaltfläche.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    disablePrevious: false,
    disableNext: true
  }
}`,...v.parameters?.docs?.source},description:{story:`Zustand auf der letzten Seite mit deaktivierter Weiter-Schaltfläche.`,...v.parameters?.docs?.description}}}})))()}b();export{y as __namedExportsOrder,h as default,g as defaultStory,_ as firstPage,v as lastPage};