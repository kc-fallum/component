import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{t as i}from"./button.input-B2Zy8tvK.js";import{t as a}from"./text.input-z4Pnq1jW.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{i(),a(),r(),o={title:`Compositores/Form/TextInput`,component:`text-input`,tags:[`autodocs`],argTypes:{value:{control:`text`,description:`Aktueller Eingabewert des Felds`},placeholder:{control:`text`,description:`Platzhaltertext bei leerem Eingabefeld`},variant:{control:`select`,options:[`text`,`search`,`password`,`email`,`number`,`date`,`time`],description:`Technischer HTML-Eingabetyp des Felds`},appearance:{control:`select`,options:[`outline`,`ghost`],description:`Visuelle Darstellung (mit Rahmen oder rahmenlos)`},type:{control:`select`,options:[``,`email`,`username`,`name`,`password`],description:`Fachlicher Validierungstyp für Checkliste und Icon`},name:{control:`text`,description:`Feldname für Formulare und Fallback-Icon-Erkennung`},step:{control:`number`,description:`Optionale Schrittweite für Zahlenfelder`},autocomplete:{control:`text`,description:`Browser-Autofill-Hinweis für das innere Eingabefeld`},requirements:{control:`object`,description:`Zusätzliche native Validierungsregeln (z. B. minlength, maxlength, min, max)`},disabled:{control:`boolean`,description:`Deaktiviert das Eingabefeld`},required:{control:`boolean`,description:`Markiert das Eingabefeld als Pflichtfeld`}},args:{value:``,placeholder:`Text eingeben...`,variant:`text`,appearance:`outline`,type:``,name:`default_input`,step:void 0,autocomplete:``,requirements:null,disabled:!1,required:!1},render:e=>n`
    <text-input
      value=${e.value}
      placeholder=${e.placeholder}
      variant=${e.variant}
      appearance=${e.appearance}
      .type=${e.type||null}
      name=${e.name}
      .step=${e.step}
      autocomplete=${e.autocomplete||t}
      .requirements=${e.requirements}
      ?disabled=${e.disabled}
      ?required=${e.required}
    ></text-input>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `text-input` ({@link TextInput})."}}}},s={},c={args:{variant:`password`,type:`password`,placeholder:`Neues Passwort`,name:`password`,required:!0}},l={args:{variant:`email`,type:`email`,placeholder:`max.mustermann@example.com`,name:`email`,autocomplete:`email`}},u={args:{variant:`number`,type:``,placeholder:`Beitrag in €`,name:`beitrag`,step:.5,requirements:{min:0,max:500}}},d={args:{value:`Gesperrter Wert`,disabled:!0}},f={render:()=>n`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
      <text-input variant="text" type="name" placeholder="Vorname" name="firstname"></text-input>
      <text-input variant="text" type="name" placeholder="Nachname" name="lastname"></text-input>
      <text-input
        variant="email"
        type="email"
        placeholder="E-Mail Adresse"
        name="email"
      ></text-input>
      <button-input appearance="primary" variant="full" style="margin-top: 1rem;"
        >Registrieren</button-input
      >
    </div>
  `},p=[`defaultStory`,`passwordInput`,`emailInput`,`numberInput`,`disabled`,`formCombination`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Standard-Story des Texteingabefelds mit anpassbarem Platzhalter, Variante, Stil und Validierungstyp.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "password",
    type: "password",
    placeholder: "Neues Passwort",
    name: "password",
    required: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Beispiel für ein Passwort-Eingabefeld mit Sichtbarkeits-Umschalter und Validierungsregeln.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "email",
    type: "email",
    placeholder: "max.mustermann@example.com",
    name: "email",
    autocomplete: "email"
  }
}`,...l.parameters?.docs?.source},description:{story:`Beispiel für ein E-Mail-Eingabefeld mit Briefumschlag-Icon und E-Mail-Prüfung.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "number",
    type: "",
    placeholder: "Beitrag in €",
    name: "beitrag",
    step: 0.5,
    requirements: {
      min: 0,
      max: 500
    }
  }
}`,...u.parameters?.docs?.source},description:{story:"Beispiel für ein Zahlenfeld mit definierter Schrittweite (`0.5`).",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Gesperrter Wert",
    disabled: true
  }
}`,...d.parameters?.docs?.source},description:{story:`Beispiel für ein deaktiviertes Texteingabefeld.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px;">
      <text-input variant="text" type="name" placeholder="Vorname" name="firstname"></text-input>
      <text-input variant="text" type="name" placeholder="Nachname" name="lastname"></text-input>
      <text-input
        variant="email"
        type="email"
        placeholder="E-Mail Adresse"
        name="email"
      ></text-input>
      <button-input appearance="primary" variant="full" style="margin-top: 1rem;"
        >Registrieren</button-input
      >
    </div>
  \`
}`,...f.parameters?.docs?.source},description:{story:`Beispiel einer Formular-Kombination aus mehreren Textfeldern und einem Absende-Button.`,...f.parameters?.docs?.description}}}})))()}m();export{p as __namedExportsOrder,o as default,s as defaultStory,d as disabled,l as emailInput,f as formCombination,u as numberInput,c as passwordInput};