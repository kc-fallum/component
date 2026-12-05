import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./toggle.input-D3hbwMDU.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{r(),n(),i={title:`Compositores/Form/Toggle`,component:`toggle-input`,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Beschriftungstext im Standard-Slot neben dem Schalter`},checked:{control:`boolean`,description:`Gibt an, ob die Checkbox bzw. der Schalter aktiviert ist`},variant:{control:`select`,options:[`checkbox`,`switch`],description:`Visuelle Darstellungsform (Checkbox oder Schiebeschalter)`},disabled:{control:`boolean`,description:`Deaktiviert Benutzerinteraktionen mit dem Schalter`},required:{control:`boolean`,description:`Markiert das Feld als Pflichtfeld`}},args:{label:`Strafen automatisch buchen`,checked:!1,variant:`checkbox`,disabled:!1,required:!1},render:e=>t`
    <toggle-input
      ?checked=${e.checked}
      variant=${e.variant}
      ?disabled=${e.disabled}
      ?required=${e.required}
    >
      ${e.label}
    </toggle-input>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `toggle-input` ({@link ToggleInput})."}}}},a={},o={args:{checked:!0,variant:`checkbox`}},s={args:{label:`E-Mail-Benachrichtigungen aktivieren`,variant:`switch`,checked:!0}},c={args:{label:`Option gesperrt`,variant:`switch`,checked:!0,disabled:!0}},l=[`defaultStory`,`checkedState`,`switchVariant`,`disabled`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source},description:{story:`Standard-Story des Toggle-Elements mit umschaltbarem Zustand und auswählbarer Darstellungsvariante.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    checked: true,
    variant: "checkbox"
  }
}`,...o.parameters?.docs?.source},description:{story:`Beispiel einer aktivierten Checkbox.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "E-Mail-Benachrichtigungen aktivieren",
    variant: "switch",
    checked: true
  }
}`,...s.parameters?.docs?.source},description:{story:'Beispiel der Schalter-Variante (`variant="switch"`) im aktivierten Zustand.',...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Option gesperrt",
    variant: "switch",
    checked: true,
    disabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Beispiel eines deaktivierten Schalters.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,o as checkedState,i as default,a as defaultStory,c as disabled,s as switchVariant};