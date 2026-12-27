import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{n as i,t as a}from"./form.types-BBuM4dA0.js";import{t as o}from"./form.widget-CHgQlZiD.js";var s,c,l,u;function d(){return(d=e((()=>{o(),r(),i(),s={title:`Compositores/Form/Form`,component:`form-widget`,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`modal`,`message`],description:`Darstellungsvariante des Dialogs (Eingabeformular oder Hinweistext)`},modalTitle:{control:`text`,description:`Überschrift im Kopfbereich des Dialogs`},body:{control:`text`,description:`Beschreibungstext im Untertitel oder Nachrichtenbereich`},cancelLabel:{control:`text`,description:`Beschriftung des Abbrechen-Buttons (leer blendet den Button aus)`},submitLabel:{control:`text`,description:`Beschriftung des Bestätigen-Buttons (leer blendet den Button aus)`},height:{control:`text`,description:`Optionale feste CSS-Höhe für das Modal-Fenster (z. B. 480px)`},items:{control:`object`,description:`Liste der dynamisch gerenderten Formularzeilen und -gruppen`}},args:{variant:`modal`,modalTitle:`Neuen Spieltag anlegen`,body:`Trage die Eckdaten für den nächsten Kegelabend ein.`,cancelLabel:`Abbrechen`,submitLabel:`Speichern`,height:``,items:[{isGroup:!1,inputs:[{type:a.TEXTFIELD,label:`Spieltag-Bezeichnung`,value:`Kegelabend März`,placeholder:`z. B. Kegelabend März`,globalIndex:0}]},{isGroup:!1,inputs:[{type:a.DROPDOWN,label:`Kegelbahn`,value:0,options:{items:[{name:`Bahn 1`},{name:`Bahn 2`},{name:`Bahn 3`}],default:0},globalIndex:1}]},{isGroup:!1,inputs:[{type:a.TOGGLE,label:`Teilnehmer automatisch benachrichtigen`,value:!0,globalIndex:2}]}]},render:e=>n`
    <form-widget
      variant=${e.variant}
      modalTitle=${e.modalTitle}
      body=${e.body}
      cancelLabel=${e.cancelLabel}
      submitLabel=${e.submitLabel}
      height=${e.height||t}
      .items=${e.items}
    ></form-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `form-widget` ({@link FormWidget})."}}}},c={},l={args:{variant:`message`,modalTitle:`Spieltag löschen`,body:`Möchtest du den Spieltag wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.`,cancelLabel:`Abbrechen`,submitLabel:`Löschen`,items:[]}},u=[`defaultStory`,`messageDialog`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source},description:{story:`Standard-Story des modalen Formular-Widgets mit dynamischen Eingabefeldern.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "message",
    modalTitle: "Spieltag löschen",
    body: "Möchtest du den Spieltag wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    cancelLabel: "Abbrechen",
    submitLabel: "Löschen",
    items: []
  }
}`,...l.parameters?.docs?.source},description:{story:"Story für einen Bestätigungs- bzw. Nachrichtendialog im `message`-Modus.",...l.parameters?.docs?.description}}}})))()}d();export{u as __namedExportsOrder,s as default,c as defaultStory,l as messageDialog};