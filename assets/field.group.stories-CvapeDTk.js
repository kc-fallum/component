import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-CNs4eG76.js";import{t as i}from"./text.input-W-mNyDGr.js";import{t as a}from"./field.group-B_GTcgY8.js";var o,s,c,l;function u(){return(u=e((()=>{r(),i(),a(),n(),o={title:`Compositores/Form/FieldGroup`,component:`field-group`,tags:[`autodocs`],argTypes:{orientation:{control:`select`,options:[`vertical`,`horizontal`],description:`Ausrichtung der Kindelemente im Slot`},variant:{control:`select`,options:[`inline`,`group`],description:`Darstellungsart der Gruppierung (mit Abstand oder nahtlos verbunden)`},label:{control:`text`,description:`Optionale Überschrift oberhalb der Formularelemente`},description:{control:`text`,description:`Optionaler Hilfs- oder Beschreibungstext unterhalb der Formularelemente`}},args:{orientation:`vertical`,variant:`inline`,label:`E-Mail-Adresse`,description:`Wird für Benachrichtigungen und die Anmeldung verwendet.`},render:e=>t`
    <field-group
      orientation=${e.orientation}
      variant=${e.variant}
      label=${e.label}
      description=${e.description}
    >
      <text-input variant="email" placeholder="name@kcfallum.de"></text-input>
    </field-group>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `field-group` ({@link FieldGroup})."}}}},s={},c={args:{orientation:`horizontal`,variant:`group`,label:`Einladungscode`,description:`Gib deinen Code ein und bestätige direkt daneben.`},render:e=>t`
    <field-group
      orientation=${e.orientation}
      variant=${e.variant}
      label=${e.label}
      description=${e.description}
    >
      <text-input variant="text" placeholder="FALLUM-2026"></text-input>
      <button-input appearance="primary" variant="full">Einlösen</button-input>
    </field-group>
  `},l=[`defaultStory`,`horizontalGroup`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Standard-Story einer Feldgruppe mit Label, Textfeld und Hilfstext.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal",
    variant: "group",
    label: "Einladungscode",
    description: "Gib deinen Code ein und bestätige direkt daneben."
  },
  render: args => html\`
    <field-group
      orientation=\${args["orientation"]}
      variant=\${args["variant"]}
      label=\${args["label"]}
      description=\${args["description"]}
    >
      <text-input variant="text" placeholder="FALLUM-2026"></text-input>
      <button-input appearance="primary" variant="full">Einlösen</button-input>
    </field-group>
  \`
}`,...c.parameters?.docs?.source},description:{story:`Story einer horizontal nahtlos verbundenen Feldgruppe aus Eingabefeld und Aktionsbutton.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,o as default,s as defaultStory,c as horizontalGroup};