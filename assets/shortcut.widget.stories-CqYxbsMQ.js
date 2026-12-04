import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./shortcut.widget-Dzo-pIkd.js";var i,a,o,s,c;function l(){return(l=e((()=>{r(),n(),i={title:`Compositores/Shortcut/ShortcutWidget`,component:`shortcut-widget`,tags:[`autodocs`],argTypes:{keys:{control:`text`,description:`Tastenkombination, die vom ShortcutController überwacht wird (z. B. Ctrl+K).`},icon:{control:`text`,description:`Optionale FontAwesome-Icon-Klasse für das Symbol links im Widget.`},label:{control:`text`,description:`Optionaler Text für das Tastenkürzel-Badge rechts im Widget.`}},args:{keys:`Ctrl+K`,icon:`fa-solid fa-magnifying-glass`,label:`Strg+K`},render:e=>t`
    <shortcut-widget keys=${e.keys} icon=${e.icon} label=${e.label}>
      <span>Schnellsuche öffnen</span>
    </shortcut-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Shortcut-Widget {@link ShortcutWidget} (`<shortcut-widget>`).\nDefiniert die interaktiven Steuerelemente für Tastenkombination, Icon und Badge-Beschriftung."}}}},a={},o={args:{keys:`Ctrl+S`,icon:`fa-solid fa-floppy-disk`,label:`Strg+S`}},s={args:{keys:`Escape`,icon:``,label:`Esc`}},c=[`defaultStory`,`saveShortcutStory`,`withoutIconStory`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source},description:{story:`Standard-Story für ein {@link ShortcutWidget} mit Such-Icon, Text und Tastenkürzel-Badge.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    keys: "Ctrl+S",
    icon: "fa-solid fa-floppy-disk",
    label: "Strg+S"
  }
}`,...o.parameters?.docs?.source},description:{story:"Variante für eine Speicher-Aktion mit Tastenkombination `Ctrl+S`.",...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    keys: "Escape",
    icon: "",
    label: "Esc"
  }
}`,...s.parameters?.docs?.source},description:{story:"Kompakte Variante ohne vorangestelltes Icon für die `Escape`-Taste.",...s.parameters?.docs?.description}}}})))()}l();export{c as __namedExportsOrder,i as default,a as defaultStory,o as saveShortcutStory,s as withoutIconStory};