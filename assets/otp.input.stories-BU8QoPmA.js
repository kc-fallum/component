import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./otp.input-ELFRIu2A.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{r(),n(),i={title:`Compositores/Form/Code`,component:`otp-input`,tags:[`autodocs`],argTypes:{length:{control:{type:`number`,min:2,max:10},description:`Anzahl der erwarteten Zeichen und angezeigten Eingabekästchen`},value:{control:`text`,description:`Aktuell eingegebener Einmalcode`},mode:{control:`select`,options:[`alphanumeric`,`numeric`],description:`Erlaubter Zeichensatz (nur Ziffern oder alphanumerisch)`},status:{control:`select`,options:[`idle`,`error`,`success`],description:`Visueller Validierungsstatus der Zeichenfelder`},disabled:{control:`boolean`,description:`Deaktiviert die Eingabe`}},args:{length:6,value:`A4K`,mode:`alphanumeric`,status:`idle`,disabled:!1},render:e=>t`
    <otp-input
      .length=${e.length}
      .value=${e.value}
      mode=${e.mode}
      status=${e.status}
      ?disabled=${e.disabled}
    ></otp-input>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für das Einmalcode-Eingabefeld `otp-input` ({@link OtpInput})."}}}},a={},o={args:{length:4,value:`4829`,mode:`numeric`,status:`success`}},s={args:{length:6,value:`WRONG1`,status:`error`}},c={args:{length:6,value:`123456`,disabled:!0}},l=[`defaultStory`,`numericCode`,`errorState`,`disabled`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source},description:{story:`Standard-Story für das alphanumerische sechsstellige Einmalcode-Eingabefeld.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    length: 4,
    value: "4829",
    mode: "numeric",
    status: "success"
  }
}`,...o.parameters?.docs?.source},description:{story:`Story für einen vierstelligen rein numerischen Bestätigungscode.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    length: 6,
    value: "WRONG1",
    status: "error"
  }
}`,...s.parameters?.docs?.source},description:{story:`Story im Fehlerzustand nach Eingabe eines ungültigen Codes.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    length: 6,
    value: "123456",
    disabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Story im deaktivierten Zustand.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,i as default,a as defaultStory,c as disabled,s as errorState,o as numericCode};