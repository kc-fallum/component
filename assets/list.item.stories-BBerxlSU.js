import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./list.item-Docis7h2.js";var i,a,o,s,c;function l(){return(l=e((()=>{r(),n(),i={title:`Compositores/Item/ListComponent`,component:`list-item`,tags:[`autodocs`],argTypes:{name:{control:`text`,description:`Anzeigetitel des Listeneintrags.`},description:{control:`text`,description:`Optionale Zusatzbeschreibung unterhalb des Titels.`},variant:{control:`select`,options:[`list`,`stack`,`inline`],description:`Layout-Variante für Listen- oder Einstellungszeilen.`}},args:{name:`Kegelabend im Mai`,description:`Freitag, 19:00 Uhr · Gasthof zur Linde`,variant:`list`},render:e=>t`
    <list-item name=${e.name} description=${e.description} variant=${e.variant}>
      <span
        slot="badge"
        style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: var(--radius-md); background: var(--surface-3); color: var(--color-identity);"
      >
        <i class="fa-solid fa-calendar-days"></i>
      </span>
      <span
        slot="action"
        style="font-size: var(--text-sm); font-weight: 600; color: var(--color-text-secondary);"
      >
        Zugesagt
      </span>
    </list-item>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Listenkomponente {@link ListComponent} (`<list-item>`).\nDefiniert die Steuerelemente für Titel, Beschreibung und Darstellungsvariante ({@link ListItemVariant})."}}}},a={},o={args:{name:`Weltname`,description:`Anzeigename der Minecraft-Welt auf dem Vereinsserver.`,variant:`stack`}},s={args:{name:`E-Mail-Erinnerungen`,description:`Automatische Benachrichtigung 24 Stunden vor jedem Kegeltermin.`,variant:`inline`}},c=[`defaultStory`,`stackStory`,`inlineStory`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source},description:{story:'Standard-Story für einen klassischen Listeneintrag ({@link ListComponent}) in der Variante `"list"`.',...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Weltname",
    description: "Anzeigename der Minecraft-Welt auf dem Vereinsserver.",
    variant: "stack"
  }
}`,...o.parameters?.docs?.source},description:{story:'Einstellungszeile in der Variante `"stack"`, bei der das Steuerelement unterhalb von Titel und Beschreibung steht.',...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: "E-Mail-Erinnerungen",
    description: "Automatische Benachrichtigung 24 Stunden vor jedem Kegeltermin.",
    variant: "inline"
  }
}`,...s.parameters?.docs?.source},description:{story:'Einstellungszeile in der Variante `"inline"`, bei der das Steuerelement rechts neben Titel und Beschreibung steht.',...s.parameters?.docs?.description}}}})))()}l();export{c as __namedExportsOrder,i as default,a as defaultStory,s as inlineStory,o as stackStory};