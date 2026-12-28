import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-afgVxshg.js";import{n as i,t as a}from"./repeat-CNei7SfR.js";import{t as o}from"./tabs.switch-CqpsFIoB.js";var s,c,l,u,d;function f(){return(f=e((()=>{o(),r(),n(),a(),s={title:`Compositores/Container/TabSwitch`,component:`tabs-switch`,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`header`,`container`,`bar`],description:`Visuelle Darstellungsvariante der Tab-Leiste`},tabs:{control:`object`,description:`Liste der Tabs mit eindeutiger ID und Beschriftung`},activeTab:{control:`text`,description:`Kennung des vorselektierten Tabs`},disabled:{control:`boolean`,description:`Deaktiviert alle Tab-Schaltflächen und die Tastaturnavigation`}},args:{variant:`header`,tabs:[{id:`overview`,label:`Übersicht`},{id:`members`,label:`Mitglieder`},{id:`finances`,label:`Kasse`}],activeTab:`overview`,disabled:!1},render:e=>{let n=e.tabs??[];return t`
      <tabs-switch
        variant=${e.variant}
        .tabs=${n}
        activeTab=${e.activeTab}
        ?disabled=${e.disabled}
      >
        ${i(n,e=>e.id,e=>t`
            <div slot=${e.id} style="padding: 16px;">Inhalt für den Bereich <strong>${e.label}</strong>.</div>
          `)}
      </tabs-switch>
    `},parameters:{docs:{description:{component:"Storybook-Metadaten für die Tab-Komponente `tabs-switch` ({@link TabSwitch})."}}}},c={},l={args:{variant:`bar`,activeTab:`members`}},u={args:{variant:`container`,disabled:!0}},d=[`defaultStory`,`barVariant`,`containerDisabled`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source},description:{story:"Standard-Story für die Tab-Komponente in der Kopfzeilen-Variante (`header`).",...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "bar",
    activeTab: "members"
  }
}`,...l.parameters?.docs?.source},description:{story:"Unterstrichene Leisten-Variante (`bar`) mit vorselektiertem zweiten Tab.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "container",
    disabled: true
  }
}`,...u.parameters?.docs?.source},description:{story:"Container-Variante (`container`) mit deaktivierten Tabs.",...u.parameters?.docs?.description}}}})))()}f();export{d as __namedExportsOrder,l as barVariant,u as containerDisabled,s as default,c as defaultStory};