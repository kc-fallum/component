import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./select.input-ukPdSBhK.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{r(),n(),i=[{value:`all`,label:`Alle`},{value:`active`,label:`Aktiv`},{value:`inactive`,label:`Inaktiv`}],a=[{value:`u1`,label:`Max Mustermann`},{value:`u2`,label:`Erika Musterfrau`},{value:`u3`,label:`Hans Meier`}],o={title:`Compositores/Form/SelectionInput`,component:`selection-input`,tags:[`autodocs`],argTypes:{options:{control:`object`,description:`Liste aller verfügbaren Auswahloptionen mit label und value`},selected:{control:`object`,description:`Liste der aktuell ausgewählten Optionswerte`},placeholder:{control:`text`,description:`Platzhaltertext, solange keine Option ausgewählt ist`},multiple:{control:`boolean`,description:`Aktiviert die Mehrfachauswahl mit Checkboxen und Bestätigen-Button`},renderSearchbar:{control:`boolean`,description:`Zeigt im aufgeklappten Menü eine Suchleiste zum Filtern an`},disabled:{control:`boolean`,description:`Deaktivierungsstatus der Komponente`}},args:{options:i,selected:[],placeholder:`Bitte wählen...`,multiple:!1,renderSearchbar:!0,disabled:!1},render:e=>t`
    <selection-input
      .options=${e.options}
      .selected=${e.selected}
      ?multiple=${e.multiple}
      ?renderSearchbar=${e.renderSearchbar}
      placeholder=${e.placeholder}
      ?disabled=${e.disabled}
    ></selection-input>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `selection-input` ({@link SelectWidget})."}}}},s={},c={args:{options:i,selected:[`all`],multiple:!1,renderSearchbar:!1,placeholder:`Status auswählen`}},l={args:{options:a,selected:[`u1`,`u3`],multiple:!0,renderSearchbar:!0,placeholder:`Spieler auswählen...`}},u=[`defaultStory`,`singleSelectWithoutSearch`,`multiSelectWithSearch`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Standard-Story des Auswahlfelds mit konfigurierbarem Modus, Suchfeld und Platzhalter.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    options: sampleOptions,
    selected: ["all"],
    multiple: false,
    renderSearchbar: false,
    placeholder: "Status auswählen"
  }
}`,...c.parameters?.docs?.source},description:{story:`Beispiel für eine Einzelauswahl ohne Suchleiste mit vorausgewählter Status-Option.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    options: userOptions,
    selected: ["u1", "u3"],
    multiple: true,
    renderSearchbar: true,
    placeholder: "Spieler auswählen..."
  }
}`,...l.parameters?.docs?.source},description:{story:`Beispiel für eine Mehrfachauswahl mit Suchleiste und mehreren vorausgewählten Spielern.`,...l.parameters?.docs?.description}}}})))()}d();export{u as __namedExportsOrder,o as default,s as defaultStory,l as multiSelectWithSearch,c as singleSelectWithoutSearch};