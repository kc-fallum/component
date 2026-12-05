import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./tab-widget-BG8A-qZM.js";var i,a,o,s;function c(){return(c=e((()=>{r(),n(),i={title:`Widgets/TabWidget`,component:`tab-widget`,tags:[`autodocs`],argTypes:{items:{control:`object`,description:`Liste der ausklappbaren Aktions-Icons`},icon:{control:`text`,description:`FontAwesome-Icon-Klasse im geschlossenen Zustand`},openIcon:{control:`text`,description:`FontAwesome-Icon-Klasse im geöffneten Zustand`},open:{control:`boolean`,description:`Steuert, ob das Aktionsmenü aufgeklappt ist`}},args:{items:[{id:`new`,icon:`fa-solid fa-pen`,action:()=>{}},{id:`upload`,icon:`fa-solid fa-upload`,action:()=>{}},{id:`share`,icon:`fa-solid fa-share-nodes`,action:()=>{}}],icon:`fa-solid fa-plus`,openIcon:`fa-solid fa-xmark`,open:!1},render:e=>t`
    <div
      style="height: 240px; display: flex; align-items: flex-end; justify-content: flex-end; padding: 24px;"
    >
      <tab-widget
        .items=${e.items}
        icon=${e.icon}
        openIcon=${e.openIcon}
        ?open=${e.open}
      ></tab-widget>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für den schwebenden Aktions-Button (`<tab-widget>`)."}}}},a={},o={args:{open:!0}},s=[`defaultStory`,`opened`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...o.parameters?.docs?.source}}}})))()}c();export{s as __namedExportsOrder,i as default,a as defaultStory,o as opened};