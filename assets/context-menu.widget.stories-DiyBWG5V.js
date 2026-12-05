import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-B2Zy8tvK.js";import{t as i}from"./context-menu.widget-BEGPOD_O.js";var a,o,s,c;function l(){return(l=e((()=>{r(),i(),n(),a={title:`Widgets/ContextMenu`,component:`context-menu-widget`,tags:[`autodocs`],argTypes:{icon:{control:`text`,description:`FontAwesome-Icon-Klassen für den Menü-Auslöser`},title:{control:`text`,description:`Überschrift des mobilen Bottom-Sheets`},open:{control:`boolean`,description:`Gibt an, ob das Kontextmenü geöffnet ist`}},args:{icon:`fas fa-ellipsis-v`,title:`Aktionen`,open:!1},render:e=>t`
    <div style="padding: 50px; display: flex; justify-content: center;">
      <context-menu-widget icon=${e.icon} title=${e.title} ?open=${e.open}>
        <button-input variant="ghost" appearance="secondary">
          <i class="fa-solid fa-pen"></i> Bearbeiten
        </button-input>
        <button-input variant="ghost" appearance="secondary">
          <i class="fa-solid fa-copy"></i> Duplizieren
        </button-input>
        <button-input variant="ghost" appearance="destructive">
          <i class="fa-solid fa-trash"></i> Löschen
        </button-input>
      </context-menu-widget>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Kontextmenü-Widget (`<context-menu-widget>`)."}}}},o={},s={args:{icon:`fa-solid fa-gear`,title:`Einstellungen`}},c=[`defaultStory`,`customIcon`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    icon: "fa-solid fa-gear",
    title: "Einstellungen"
  }
}`,...s.parameters?.docs?.source}}}})))()}l();export{c as __namedExportsOrder,s as customIcon,a as default,o as defaultStory};