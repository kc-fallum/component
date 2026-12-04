import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./checklist.widget-CBGp6Yw1.js";var i,a,o,s;function c(){return(c=e((()=>{r(),n(),i={title:`Compositores/Container/Checklist`,component:`checklist-widget`,tags:[`autodocs`],argTypes:{requirements:{control:`object`,description:`Liste der Prüfbedingungen mit Text und Erfüllungsstatus`},title:{control:`text`,description:`Optionale Überschrift über der Anforderungsliste`}},args:{requirements:[{message:`Mindestens 8 Zeichen`,valid:!0},{message:`Mindestens ein Großbuchstabe`,valid:!0},{message:`Mindestens eine Ziffer`,valid:!1},{message:`Mindestens ein Sonderzeichen`,valid:!1}],title:`Passwort-Anforderungen`},render:e=>t`
    <checklist-widget
      .requirements=${e.requirements}
      title=${e.title}
    ></checklist-widget>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für das Checklisten-Widget `checklist-widget` ({@link ChecklistWidget})."}}}},a={},o={args:{title:``,requirements:[{message:`E-Mail-Adresse ist gültig`,valid:!0},{message:`Nutzungsbedingungen akzeptiert`,valid:!1}]}},s=[`defaultStory`,`withoutTitle`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source},description:{story:`Standard-Story für das Checklisten-Widget mit teilweise erfüllten Passwort-Anforderungen.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: "",
    requirements: [{
      message: "E-Mail-Adresse ist gültig",
      valid: true
    }, {
      message: "Nutzungsbedingungen akzeptiert",
      valid: false
    }]
  }
}`,...o.parameters?.docs?.source},description:{story:`Variante ohne Überschrift mit einer noch offenen Anforderung.`,...o.parameters?.docs?.description}}}})))()}c();export{s as __namedExportsOrder,i as default,a as defaultStory,o as withoutTitle};