import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-UamKzeXl.js";import{t as i}from"./dropdown.input-CZv2_slS.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),i(),n(),a={title:`Compositores/Form/Dropdown`,component:`dropdown-input`,tags:[`autodocs`],argTypes:{label:{control:`text`,description:`Beschriftungstext, solange kein Eintrag ausgewählt ist`},value:{control:`text`,description:`ID des aktuell ausgewählten Eintrags`},items:{control:`object`,description:`Liste der auswählbaren Einträge mit id und name`},disabled:{control:`boolean`,description:`Deaktiviert die Auswahl im Dropdown`},required:{control:`boolean`,description:`Markiert das Dropdown als Pflichtfeld`}},args:{label:`Kegelbahn wählen`,value:``,items:[{id:`bahn-1`,name:`Kegelbahn 1`},{id:`bahn-2`,name:`Kegelbahn 2`},{id:`bahn-3`,name:`Kegelbahn 3`},{id:`bahn-4`,name:`Kegelbahn 4`}],disabled:!1,required:!1},render:e=>t`
    <dropdown-input
      label=${e.label}
      value=${e.value}
      .items=${e.items}
      ?disabled=${e.disabled}
      ?required=${e.required}
    ></dropdown-input>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `dropdown-input` ({@link DropdownInput})."}}}},o={},s={args:{value:`bahn-2`}},c={args:{value:`bahn-1`,disabled:!0}},l=[`defaultStory`,`preselected`,`disabled`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:`Standard-Story des Dropdown-Eingabefelds mit auswählbaren Einträgen.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: "bahn-2"
  }
}`,...s.parameters?.docs?.source},description:{story:`Story mit bereits vorausgewähltem Eintrag.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    value: "bahn-1",
    disabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Story im deaktivierten Zustand.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,a as default,o as defaultStory,c as disabled,s as preselected};