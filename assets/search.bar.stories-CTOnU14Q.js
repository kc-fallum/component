import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-DcTEDp9D.js";import{t as i}from"./search.bar-BT_n3haf.js";var a,o,s,c;function l(){return(l=e((()=>{i(),r(),n(),a={title:`Compositores/Bar/Search`,component:`search-bar`,tags:[`autodocs`],argTypes:{data:{control:`object`,description:`Durchsuchbare Liste von Einträgen mit id, label und description`},showResults:{control:`boolean`,description:`Steuert, ob gefilterte Treffer direkt als Dropdown angezeigt werden`},placeholder:{control:`text`,description:`Platzhaltertext im Suchfeld`}},args:{data:[{id:`1`,label:`Max Mustermann`,description:`Kassenwart · Aktiv seit 2019`},{id:`2`,label:`Anna Schmidt`,description:`Schriftführerin · Aktiv seit 2020`},{id:`3`,label:`Lukas Weber`,description:`Mitglied · 12 Kegelabende`},{id:`4`,label:`Sarah Klein`,description:`Mitglied · Kegelbahn 2`},{id:`5`,label:`Tim Hoffmann`,description:`Gastspieler · Letzter Besuch Mai`}],showResults:!0,placeholder:`Mitglieder durchsuchen...`},render:e=>t`
    <search-bar
      .data=${e.data}
      ?showResults=${e.showResults}
      placeholder=${e.placeholder}
    >
      <button-input slot="action" appearance="secondary" variant="outline">
        <i class="fa-solid fa-sliders"></i>
      </button-input>
    </search-bar>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die {@link SearchWidget}-Komponente (`search-bar`).\nKonfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente."}}}},o={},s={args:{showResults:!1,placeholder:`Tabelle filtern...`}},c=[`defaultStory`,`withoutDropdown`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:`Standard-Story der {@link SearchWidget}-Komponente mit Ergebnis-Dropdown und Aktions-Slot.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    showResults: false,
    placeholder: "Tabelle filtern..."
  }
}`,...s.parameters?.docs?.source},description:{story:`Reine Filter-Suchleiste ohne eigenes Ergebnis-Dropdown (z. B. zum Filtern externer Tabellen).`,...s.parameters?.docs?.description}}}})))()}l();export{c as __namedExportsOrder,a as default,o as defaultStory,s as withoutDropdown};