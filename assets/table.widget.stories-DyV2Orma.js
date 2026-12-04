import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./table.widget-DFfVCl1N.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{r(),n(),i={title:`Compositores/Table/Table`,component:`table-widget`,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`lines`,`grid`,`card`],description:`Optische Darstellungsvariante der Tabelle.`},options:{control:`object`,description:`Optionale Zusatzeinstellungen wie fixierte Kopfzeile und Sortierbarkeit.`},containerClass:{control:`text`,description:`Optionale zusätzliche CSS-Klassen für den Desktop- und Mobil-Container.`},items:{control:`object`,description:`Liste der darzustellenden Datenzeilen.`},columns:{control:`object`,description:`Deklarative Spaltenkonfiguration inklusive Ausrichtung, Sortierung und Mobil-Rollen.`},renderRow:{control:!1,description:`Optionale Render-Funktion für benutzerdefinierte Desktop-Tabellenzeilen.`},renderMobile:{control:!1,description:`Optionale Render-Funktion für benutzerdefinierte Einträge in der Mobilansicht.`},action:{control:!1,description:`Optionales Aktions-Template im Tabellenkopf oder Tabellenfuß.`}},args:{variant:`lines`,options:{sticky:!1,sortable:!0},containerClass:``,items:[{id:1,rank:1,member:`Lukas Weber`,role:`Kegelwart`,points:412,average:51.5},{id:2,rank:2,member:`Anna Schneider`,role:`Kassenwartin`,points:398,average:49.8},{id:3,rank:3,member:`Tobias Richter`,role:`Mitglied`,points:384,average:48},{id:4,rank:4,member:`Julia Becker`,role:`Schriftführerin`,points:371,average:46.4},{id:5,rank:5,member:`Markus Hoffmann`,role:`Mitglied`,points:356,average:44.5}],columns:[{id:`rank`,label:`#`,accessor:`rank`,sortKey:`rank`,width:64,align:`center`,mobile:`badge`},{id:`member`,label:`Mitglied`,accessor:`member`,sortKey:`member`,align:`left`,mobile:`title`},{id:`role`,label:`Rolle`,accessor:`role`,sortKey:`role`,align:`left`,mobile:`subtitle`},{id:`points`,label:`Punkte`,accessor:`points`,sortKey:`points`,width:110,align:`right`,mobile:`action`},{id:`average`,label:`Schnitt`,accessor:`average`,sortKey:`average`,width:110,align:`right`,mobile:`hidden`}],renderRow:void 0,renderMobile:void 0,action:void 0},render:e=>t`
    <table-widget
      variant=${e.variant}
      .options=${e.options}
      containerClass=${e.containerClass}
      .items=${e.items}
      .columns=${e.columns}
      .renderRow=${e.renderRow}
      .renderMobile=${e.renderMobile}
      .action=${e.action}
    ></table-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Tabellenkomponente {@link TableWidget} (`<table-widget>`).\nStellt Steuerelemente für Variante, Optionen, Container-Klasse, Zeilen, Spalten und optionale Render-Hooks bereit."}}}},a={},o={args:{variant:`grid`}},s={args:{variant:`card`}},c={args:{options:{sticky:!0,sortable:!0}}},l=[`defaultStory`,`gridStory`,`cardStory`,`stickyHeaderStory`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source},description:{story:'Standard-Story für ein sortierbares {@link TableWidget} in der Variante `"lines"`.',...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "grid"
  }
}`,...o.parameters?.docs?.source},description:{story:'Gitter-Variante (`"grid"`) des {@link TableWidget} mit sichtbaren Zellenrahmen.',...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "card"
  }
}`,...s.parameters?.docs?.source},description:{story:'Karten-Variante (`"card"`) des {@link TableWidget} für hervorgehobene Tabellenzeilen.',...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    options: {
      sticky: true,
      sortable: true
    }
  }
}`,...c.parameters?.docs?.source},description:{story:"Variante des {@link TableWidget} mit fixierter Kopfzeile (`sticky: true`).",...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,s as cardStory,i as default,a as defaultStory,o as gridStory,c as stickyHeaderStory};