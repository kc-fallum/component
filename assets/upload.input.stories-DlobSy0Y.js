import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-Djp9NpWE.js";import{t as i}from"./upload.input-B4944Bg5.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),i(),n(),a={title:`Compositores/Form/Upload`,component:`upload-input`,tags:[`autodocs`],argTypes:{fileTypes:{control:`text`,description:`Erlaubte Dateitypen im Format des HTML-accept-Attributs`},text:{control:`text`,description:`Haupttext innerhalb der Drag-and-Drop-Fläche`},description:{control:`text`,description:`Hinweistext zu erlaubten Dateiformaten und Maximalgrößen`},filesLimit:{control:{type:`number`,min:1},description:`Maximale Anzahl gleichzeitig erlaubter Dateien bzw. Ordner`},maxFileSize:{control:{type:`number`,min:1},description:`Maximal erlaubte Dateigröße pro Datei in Kilobyte`},allowDirectory:{control:`boolean`,description:`Aktiviert die zusätzliche Schaltfläche zur Ordnerauswahl`},directoryText:{control:`text`,description:`Beschriftung der Schaltfläche zur Ordnerauswahl`},disabled:{control:`boolean`,description:`Deaktiviert Datei- und Ordnerauswahl`},required:{control:`boolean`,description:`Markiert das Upload-Feld als Pflichtfeld`}},args:{fileTypes:`image/*,.pdf`,text:`Datei hier ablegen oder klicken`,description:`PDF, DOC, DOCX, PNG, JPG (max. 1 MB)`,filesLimit:1,maxFileSize:1024,allowDirectory:!1,directoryText:`Ordner auswählen`,disabled:!1,required:!1},render:e=>t`
    <upload-input
      fileTypes=${e.fileTypes}
      text=${e.text}
      description=${e.description}
      .filesLimit=${e.filesLimit}
      .maxFileSize=${e.maxFileSize}
      ?allowDirectory=${e.allowDirectory}
      directoryText=${e.directoryText}
      ?disabled=${e.disabled}
      ?required=${e.required}
    ></upload-input>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `upload-input` ({@link UploadWidget})."}}}},o={},s={args:{fileTypes:`image/*`,text:`Bilder oder Ordner hier ablegen`,description:`PNG, JPG, WEBP – bis zu 10 Elemente (max. 5 MB pro Datei)`,filesLimit:10,maxFileSize:5120,allowDirectory:!0,directoryText:`Ordner auswählen`}},c={args:{disabled:!0}},l=[`defaultStory`,`withDirectoryUpload`,`disabled`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:`Standard-Story des Datei-Upload-Felds mit konfigurierbaren Dateitypen, Limits und Hinweistexten.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    fileTypes: "image/*",
    text: "Bilder oder Ordner hier ablegen",
    description: "PNG, JPG, WEBP – bis zu 10 Elemente (max. 5 MB pro Datei)",
    filesLimit: 10,
    maxFileSize: 5120,
    allowDirectory: true,
    directoryText: "Ordner auswählen"
  }
}`,...s.parameters?.docs?.source},description:{story:`Story für Mehrfach-Upload mit aktivierter Ordnerauswahl.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Story im deaktivierten Zustand.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,a as default,o as defaultStory,c as disabled,s as withDirectoryUpload};