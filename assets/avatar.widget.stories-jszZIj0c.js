import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{t as i}from"./avatar.widget-DKUI8coc.js";var a,o,s,c,l;function u(){return(u=e((()=>{i(),r(),a={title:`Widgets/Avatar`,component:`avatar-widget`,tags:[`autodocs`],argTypes:{spielerId:{control:`text`,description:`Kennung des Spielers zur Suche im Avatar-Cache`},playerName:{control:`text`,description:`Spielername für den Alternativtext des Bildes`},url:{control:`text`,description:`Optionale direkte Bild-URL des Profilbilds`},icon:{control:`text`,description:`FontAwesome-Icon-Klasse für das Badge oberhalb des Avatars`},iconColor:{control:`color`,description:`Farbe des optionalen Badge-Icons`}},args:{spielerId:`123`,playerName:`Max Mustermann`,url:`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,icon:``,iconColor:``},render:e=>n`
    <div
      style="margin-top: 16px; width: 56px; height: 56px; border-radius: 50%; border: 1px solid var(--color-border, #ccc); background: var(--surface-2, #e5e7eb); display: flex; align-items: center; justify-content: center; font-size: 22px;"
    >
      <avatar-widget
        spielerId=${e.spielerId||``}
        playerName=${e.playerName||`Avatar`}
        url=${e.url||``}
        icon=${e.icon||t}
        iconColor=${e.iconColor||t}
      ></avatar-widget>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Profilbild-Widget (`<avatar-widget>`)."}}}},o={},s={args:{icon:`fa-solid fa-crown`,iconColor:`#f59e0b`}},c={args:{spielerId:``,playerName:`Gast`,url:``}},l=[`defaultStory`,`withBadge`,`fallbackIcon`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    icon: "fa-solid fa-crown",
    iconColor: "#f59e0b"
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    spielerId: "",
    playerName: "Gast",
    url: ""
  }
}`,...c.parameters?.docs?.source}}}})))()}u();export{l as __namedExportsOrder,a as default,o as defaultStory,c as fallbackIcon,s as withBadge};