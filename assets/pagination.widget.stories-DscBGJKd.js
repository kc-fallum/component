import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-DP91cwI6.js";import{t as i}from"./pagination.widget-CJh4jsDi.js";var a,o,s,c,l;function u(){return(u=e((()=>{i(),r(),n(),a={title:`Compositores/Container/Pagination`,component:`pagination-widget`,tags:[`autodocs`],argTypes:{disablePrevious:{control:`boolean`,description:`Deaktiviert die Schaltfläche für die vorherige Seite`},disableNext:{control:`boolean`,description:`Deaktiviert die Schaltfläche für die nächste Seite`}},args:{disablePrevious:!1,disableNext:!1},render:e=>t`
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
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für das Paginierungs-Widget `pagination-widget` ({@link PaginationWidget})."}}}},o={},s={args:{disablePrevious:!0,disableNext:!1}},c={args:{disablePrevious:!1,disableNext:!0}},l=[`defaultStory`,`firstPage`,`lastPage`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:`Standard-Story für das Paginierungs-Widget auf einer mittleren Seite.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    disablePrevious: true,
    disableNext: false
  }
}`,...s.parameters?.docs?.source},description:{story:`Zustand auf der ersten Seite mit deaktivierter Zurück-Schaltfläche.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    disablePrevious: false,
    disableNext: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Zustand auf der letzten Seite mit deaktivierter Weiter-Schaltfläche.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,a as default,o as defaultStory,s as firstPage,c as lastPage};