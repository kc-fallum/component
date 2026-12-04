import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-CNs4eG76.js";import{t as i}from"./bottom-sheet.widget-Bb3Xr9mc.js";var a,o,s,c;function l(){return(l=e((()=>{i(),r(),n(),a={title:`Widgets/BottomSheet`,component:`bottom-sheet-widget`,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`Titeltext in der Kopfzeile des Sheets`},open:{control:`boolean`,description:`Steuert, ob das Bottom-Sheet geöffnet ist`}},args:{title:`Optionen auswählen`,open:!0},render:e=>t`
    <bottom-sheet-widget title=${e.title} ?open=${e.open}>
      <div
        style="padding: 16px; color: var(--color-text-default); display: flex; flex-direction: column; gap: 8px;"
      >
        <p style="margin: 0 0 8px 0;">Wähle eine Aktion für diesen Eintrag aus:</p>
        <button-input appearance="secondary" variant="outline">
          <i class="fa-solid fa-pen"></i> Bearbeiten
        </button-input>
        <button-input appearance="secondary" variant="outline">
          <i class="fa-solid fa-share-nodes"></i> Teilen
        </button-input>
        <button-input appearance="destructive" variant="outline">
          <i class="fa-solid fa-trash"></i> Löschen
        </button-input>
      </div>
    </bottom-sheet-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das modale Bottom-Sheet (`<bottom-sheet-widget>`)."}}}},o={},s={args:{open:!1}},c=[`defaultStory`,`closed`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...s.parameters?.docs?.source}}}})))()}l();export{c as __namedExportsOrder,s as closed,a as default,o as defaultStory};