import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-Djp9NpWE.js";import{t as i}from"./tabs.switch-BQW_utZ4.js";var a,o,s,c,l;function u(){return(u=e((()=>{i(),r(),n(),a={title:`Compositores/Container/TabSwitch`,component:`tabs-switch`,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`header`,`container`,`bar`],description:`Visuelle Darstellungsvariante der Tab-Leiste`},tabs:{control:`object`,description:`Liste der Tabs mit eindeutiger ID und Beschriftung`},activeTab:{control:`text`,description:`Kennung des vorselektierten Tabs`},disabled:{control:`boolean`,description:`Deaktiviert alle Tab-Schaltflächen und die Tastaturnavigation`}},args:{variant:`header`,tabs:[{id:`overview`,label:`Übersicht`},{id:`members`,label:`Mitglieder`},{id:`finances`,label:`Kasse`}],activeTab:`overview`,disabled:!1},render:e=>{let n=e.tabs??[];return t`
      <tabs-switch
        variant=${e.variant}
        .tabs=${n}
        activeTab=${e.activeTab}
        ?disabled=${e.disabled}
      >
        ${n.map(e=>t`
            <div slot=${e.id} style="padding: 16px;">
              Inhalt für den Bereich <strong>${e.label}</strong>.
            </div>
          `)}
      </tabs-switch>
    `},parameters:{docs:{description:{component:"Storybook-Metadaten für die Tab-Komponente `tabs-switch` ({@link TabSwitch})."}}}},o={},s={args:{variant:`bar`,activeTab:`members`}},c={args:{variant:`container`,disabled:!0}},l=[`defaultStory`,`barVariant`,`containerDisabled`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:"Standard-Story für die Tab-Komponente in der Kopfzeilen-Variante (`header`).",...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "bar",
    activeTab: "members"
  }
}`,...s.parameters?.docs?.source},description:{story:"Unterstrichene Leisten-Variante (`bar`) mit vorselektiertem zweiten Tab.",...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "container",
    disabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:"Container-Variante (`container`) mit deaktivierten Tabs.",...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,s as barVariant,c as containerDisabled,a as default,o as defaultStory};