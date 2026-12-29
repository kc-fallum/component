import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{r,t as i}from"./if-defined-C_V-C1Ku.js";import{t as a}from"./skeleton.widget-BsbxL7LT.js";import{t as o}from"./card.item-nn0SWo4u.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{a(),o(),n(),i(),s={title:`Widgets/SkeletonWidget`,component:`skeleton-widget`,tags:[`autodocs`],argTypes:{type:{control:`select`,options:[`box`,`text`,`control`,`media`]},shape:{control:`select`,options:[`rounded`,`rect`,`pill`,`circle`]},size:{control:`select`,options:[void 0,`xs`,`sm`,`md`,`lg`,`full`,`icon`]},lines:{control:{type:`number`,min:1,max:6}},aspect:{control:`text`},animation:{control:`select`,options:[`shimmer`,`pulse`,`none`]}},args:{type:`text`,shape:`rounded`,size:`md`,lines:1,aspect:void 0,animation:`shimmer`},render:e=>t`
    <div style="width: 320px;">
      <skeleton-widget
        type=${e.type}
        shape=${e.shape}
        size=${r(e.size)}
        .lines=${e.lines}
        aspect=${r(e.aspect)}
        animation=${e.animation}
      ></skeleton-widget>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Ladeplatzhalter-Widget (`<skeleton-widget>`).\nDemonstriert die orthogonale Kombination aus `type` (Größenverhalten) und `shape` (Form)\nsowie optionale Proportions- und Animationsattribute."}}}},c={},l={render:()=>t`
    <div style="display: flex; flex-direction: column; gap: var(--space-3); max-width: 420px;">
      <h1 style="margin: 0;"><skeleton-widget type="text" size="md"></skeleton-widget></h1>
      <h2 style="margin: 0;"><skeleton-widget type="text" size="lg"></skeleton-widget></h2>
      <p style="margin: 0;"><skeleton-widget type="text" lines="3"></skeleton-widget></p>
      <div style="display: flex; flex-direction: column; gap: var(--space-2);">
        <skeleton-widget type="text" size="xs"></skeleton-widget>
        <skeleton-widget type="text" size="sm"></skeleton-widget>
        <skeleton-widget type="text" size="md"></skeleton-widget>
        <skeleton-widget type="text" size="lg"></skeleton-widget>
        <skeleton-widget type="text" size="full"></skeleton-widget>
      </div>
    </div>
  `},u={render:()=>t`
    <div style="display: flex; flex-direction: column; gap: var(--space-3); max-width: 320px;">
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3);">
        <skeleton-widget type="control" size="xs"></skeleton-widget>
        <skeleton-widget type="control" size="sm"></skeleton-widget>
        <skeleton-widget type="control" size="md"></skeleton-widget>
        <skeleton-widget type="control" size="lg"></skeleton-widget>
      </div>
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3);">
        <skeleton-widget type="control" shape="pill" size="md"></skeleton-widget>
        <skeleton-widget type="control" shape="circle" size="icon"></skeleton-widget>
        <skeleton-widget type="control" shape="rect" size="sm"></skeleton-widget>
      </div>
      <skeleton-widget type="control" size="full"></skeleton-widget>
    </div>
  `},d={render:()=>t`
    <div
      style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4); max-width: 640px;"
    >
      <skeleton-widget type="media" aspect="16/9"></skeleton-widget>
      <skeleton-widget type="media" aspect="4/3" shape="rect"></skeleton-widget>
      <skeleton-widget type="media" aspect="1/1" shape="circle"></skeleton-widget>
      <skeleton-widget type="box" shape="circle" size="sm"></skeleton-widget>
      <skeleton-widget type="box" shape="circle" size="md"></skeleton-widget>
      <skeleton-widget type="box" shape="circle" size="lg"></skeleton-widget>
    </div>
  `},f={render:()=>t`
    <div style="max-width: 340px;">
      <card-item>
        <skeleton-widget slot="cover" type="media" shape="rect" aspect="16/9"></skeleton-widget>
        <div
          slot="header"
          style="display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--color-border);"
        >
          <skeleton-widget type="box" shape="circle" size="md"></skeleton-widget>
          <div style="flex: 1; display: flex; flex-direction: column; gap: var(--space-1);">
            <h3 style="margin: 0; font-size: var(--text-base);">
              <skeleton-widget type="text" size="md"></skeleton-widget>
            </h3>
            <p style="margin: 0; font-size: var(--text-sm);">
              <skeleton-widget type="text" size="sm"></skeleton-widget>
            </p>
          </div>
        </div>
        <div slot="content" style="padding: var(--space-4);">
          <p style="margin: 0;"><skeleton-widget type="text" lines="3"></skeleton-widget></p>
        </div>
        <div slot="footer" style="width: 100%; padding: 0 var(--space-4) var(--space-4);">
          <skeleton-widget type="control" size="full"></skeleton-widget>
        </div>
      </card-item>
    </div>
  `},p={render:()=>t`
    <div style="display: flex; flex-direction: column; gap: var(--space-3); max-width: 320px;">
      <skeleton-widget type="control" size="full" animation="shimmer"></skeleton-widget>
      <skeleton-widget type="control" size="full" animation="pulse"></skeleton-widget>
      <skeleton-widget type="control" size="full" animation="none"></skeleton-widget>
    </div>
  `},m=[`defaultStory`,`textStory`,`controlsStory`,`mediaAndShapesStory`,`composedCardStory`,`animationsStory`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: var(--space-3); max-width: 420px;">
      <h1 style="margin: 0;"><skeleton-widget type="text" size="md"></skeleton-widget></h1>
      <h2 style="margin: 0;"><skeleton-widget type="text" size="lg"></skeleton-widget></h2>
      <p style="margin: 0;"><skeleton-widget type="text" lines="3"></skeleton-widget></p>
      <div style="display: flex; flex-direction: column; gap: var(--space-2);">
        <skeleton-widget type="text" size="xs"></skeleton-widget>
        <skeleton-widget type="text" size="sm"></skeleton-widget>
        <skeleton-widget type="text" size="md"></skeleton-widget>
        <skeleton-widget type="text" size="lg"></skeleton-widget>
        <skeleton-widget type="text" size="full"></skeleton-widget>
      </div>
    </div>
  \`
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: var(--space-3); max-width: 320px;">
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3);">
        <skeleton-widget type="control" size="xs"></skeleton-widget>
        <skeleton-widget type="control" size="sm"></skeleton-widget>
        <skeleton-widget type="control" size="md"></skeleton-widget>
        <skeleton-widget type="control" size="lg"></skeleton-widget>
      </div>
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3);">
        <skeleton-widget type="control" shape="pill" size="md"></skeleton-widget>
        <skeleton-widget type="control" shape="circle" size="icon"></skeleton-widget>
        <skeleton-widget type="control" shape="rect" size="sm"></skeleton-widget>
      </div>
      <skeleton-widget type="control" size="full"></skeleton-widget>
    </div>
  \`
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-4); max-width: 640px;"
    >
      <skeleton-widget type="media" aspect="16/9"></skeleton-widget>
      <skeleton-widget type="media" aspect="4/3" shape="rect"></skeleton-widget>
      <skeleton-widget type="media" aspect="1/1" shape="circle"></skeleton-widget>
      <skeleton-widget type="box" shape="circle" size="sm"></skeleton-widget>
      <skeleton-widget type="box" shape="circle" size="md"></skeleton-widget>
      <skeleton-widget type="box" shape="circle" size="lg"></skeleton-widget>
    </div>
  \`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="max-width: 340px;">
      <card-item>
        <skeleton-widget slot="cover" type="media" shape="rect" aspect="16/9"></skeleton-widget>
        <div
          slot="header"
          style="display: flex; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--color-border);"
        >
          <skeleton-widget type="box" shape="circle" size="md"></skeleton-widget>
          <div style="flex: 1; display: flex; flex-direction: column; gap: var(--space-1);">
            <h3 style="margin: 0; font-size: var(--text-base);">
              <skeleton-widget type="text" size="md"></skeleton-widget>
            </h3>
            <p style="margin: 0; font-size: var(--text-sm);">
              <skeleton-widget type="text" size="sm"></skeleton-widget>
            </p>
          </div>
        </div>
        <div slot="content" style="padding: var(--space-4);">
          <p style="margin: 0;"><skeleton-widget type="text" lines="3"></skeleton-widget></p>
        </div>
        <div slot="footer" style="width: 100%; padding: 0 var(--space-4) var(--space-4);">
          <skeleton-widget type="control" size="full"></skeleton-widget>
        </div>
      </card-item>
    </div>
  \`
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: var(--space-3); max-width: 320px;">
      <skeleton-widget type="control" size="full" animation="shimmer"></skeleton-widget>
      <skeleton-widget type="control" size="full" animation="pulse"></skeleton-widget>
      <skeleton-widget type="control" size="full" animation="none"></skeleton-widget>
    </div>
  \`
}`,...p.parameters?.docs?.source}}}})))()}h();export{m as __namedExportsOrder,p as animationsStory,f as composedCardStory,u as controlsStory,s as default,c as defaultStory,d as mediaAndShapesStory,l as textStory};