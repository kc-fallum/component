import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-Db4iiTiA.js";import{t as i}from"./sidebar.widget-lB4-ZVAt.js";var a,o,s,c;function l(){return(l=e((()=>{r(),i(),n(),a={title:`Widgets/SidebarWidget`,component:`sidebar-widget`,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:"Storybook-Konfiguration für das Seitenleisten-Widget (`<sidebar-widget>`)."}}},argTypes:{collapsed:{control:`boolean`,description:`Klappt die Seitenleiste im Desktop-Modus ein`},mobileOpen:{control:`boolean`,description:`Öffnet die Seitenleiste als mobiles Overlay`}},args:{collapsed:!1,mobileOpen:!1},render:e=>t`
    <div style="height: 500px; position: relative; display: flex;">
      <sidebar-widget ?collapsed=${e.collapsed} ?mobileOpen=${e.mobileOpen}>
        <div slot="header" style="display: flex; align-items: center; gap: 8px; font-weight: 700;">
          <i class="fa-solid fa-bowling-ball"></i>
          <span>KC Fallum</span>
        </div>

        <button-input appearance="secondary" variant="ghost">
          <i class="fa-solid fa-house"></i> Übersicht
        </button-input>
        <button-input appearance="secondary" variant="ghost">
          <i class="fa-solid fa-calendar"></i> Termine
        </button-input>
        <button-input appearance="secondary" variant="ghost">
          <i class="fa-solid fa-users"></i> Mitglieder
        </button-input>
        <button-input appearance="secondary" variant="ghost">
          <i class="fa-solid fa-coins"></i> Kassenbuch
        </button-input>

        <div slot="footer">
          <button-input appearance="secondary" variant="ghost">
            <i class="fa-solid fa-gear"></i> Einstellungen
          </button-input>
        </div>
      </sidebar-widget>
    </div>
  `},o={},s={args:{collapsed:!0}},c=[`defaultStory`,`collapsed`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    collapsed: true
  }
}`,...s.parameters?.docs?.source}}}})))()}l();export{c as __namedExportsOrder,s as collapsed,a as default,o as defaultStory};