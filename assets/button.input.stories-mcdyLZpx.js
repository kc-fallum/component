import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{t as i}from"./button.input-CHhIAEUY.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{i(),r(),a={title:`Compositores/Form/Button`,component:`button-input`,tags:[`autodocs`],argTypes:{text:{control:`text`,description:`Beschriftungstext im Standard-Slot des Buttons`},appearance:{control:`select`,options:[`primary`,`secondary`,`destructive`],description:`Farbliche Gewichtung des Buttons`},variant:{control:`select`,options:[`full`,`outline`,`underline`,`ghost`],description:`Visuelle Stilvariante des Buttons`},size:{control:`select`,options:[`default`,`icon`,`small`,`medium`,`large`],description:`Größenstufe des Buttons`},state:{control:`select`,options:[`default`,`active`,`loading`,`disabled`],description:`Aktueller interaktiver Zustand des Buttons`},type:{control:`select`,options:[`button`,`submit`,`reset`,`menu`],description:`Nativer HTML-Button-Typ`},label:{control:`text`,description:`Barrierefreies aria-label für Screenreader`},className:{control:`text`,description:`Zusätzliche CSS-Klassen für das innere Button-Element`},disabled:{control:`boolean`,description:`Deaktiviert den Button unabhängig vom Zustand`},required:{control:`boolean`,description:`Markiert das Button-Element als Pflichtfeld`}},args:{text:`Speichern`,appearance:`primary`,variant:`full`,size:`default`,state:`default`,type:`button`,label:``,className:``,disabled:!1,required:!1},render:e=>n`
    <button-input
      appearance=${e.appearance||t}
      variant=${e.variant||t}
      size=${e.size||t}
      state=${e.state||t}
      type=${e.type||t}
      label=${e.label||t}
      className=${e.className||t}
      ?disabled=${e.disabled}
      ?required=${e.required}
    >
      ${e.text}
    </button-input>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die Button-Komponente `button-input` ({@link ButtonInput})."}}}},o={args:{text:`Standard Button`,appearance:`secondary`}},s={args:{text:`Speichern`,appearance:`primary`,variant:`full`}},c={args:{text:`Löschen`,appearance:`destructive`,variant:`outline`}},l={args:{appearance:`secondary`,variant:`ghost`,size:`icon`,label:`Herunterladen`},render:e=>n`
    <button-input
      appearance=${e.appearance||t}
      variant=${e.variant||t}
      size=${e.size||t}
      state=${e.state||t}
      type=${e.type||t}
      label=${e.label||t}
      className=${e.className||t}
      ?disabled=${e.disabled}
      ?required=${e.required}
      title="Herunterladen"
    >
      <i class="fas fa-download"></i>
    </button-input>
  `},u={args:{text:`Bitte warten...`,appearance:`primary`,state:`loading`}},d={args:{text:`Aktiv`,appearance:`secondary`,state:`active`}},f={args:{text:`Nicht verfügbar`,appearance:`primary`,disabled:!0}},p={render:()=>n`
    <div style="display: flex; gap: 1rem;">
      <button-input appearance="secondary" variant="outline">Abbrechen</button-input>
      <button-input appearance="primary" variant="full">Änderungen speichern</button-input>
    </div>
  `},m={render:()=>n`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <button-input appearance="primary" variant="full">Standard (var(--radius-md))</button-input>
      <button-input
        appearance="secondary"
        variant="full"
        style="--button-border-radius: var(--radius-full);"
        >Pill (var(--radius-full))</button-input
      >
      <button-input appearance="destructive" variant="outline" style="--button-border-radius: 0px;"
        >Sharp (0px)</button-input
      >
    </div>
  `},h=[`defaultStory`,`primary`,`destructive`,`ghostIcon`,`withLoadingState`,`withActiveState`,`disabled`,`buttonGroupCombinations`,`customBorderRadius`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Standard Button",
    appearance: "secondary"
  }
}`,...o.parameters?.docs?.source},description:{story:`Interaktive Standard-Story für den Button mit frei konfigurierbarer Größe, Optik, Variante, Zustand und Typ.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Speichern",
    appearance: "primary",
    variant: "full"
  }
}`,...s.parameters?.docs?.source},description:{story:`Story für einen primären, ausgefüllten Aktions-Button.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Löschen",
    appearance: "destructive",
    variant: "outline"
  }
}`,...c.parameters?.docs?.source},description:{story:"Story für einen destruktiven Button im Rahmen-Stil (`outline`), z. B. für Löschaktionen.",...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "secondary",
    variant: "ghost",
    size: "icon",
    label: "Herunterladen"
  },
  render: args => html\`
    <button-input
      appearance=\${args["appearance"] || nothing}
      variant=\${args["variant"] || nothing}
      size=\${args["size"] || nothing}
      state=\${args["state"] || nothing}
      type=\${args["type"] || nothing}
      label=\${args["label"] || nothing}
      className=\${args["className"] || nothing}
      ?disabled=\${args["disabled"]}
      ?required=\${args["required"]}
      title="Herunterladen"
    >
      <i class="fas fa-download"></i>
    </button-input>
  \`
}`,...l.parameters?.docs?.source},description:{story:"Story für einen kompakten Icon-Button im transparenten `ghost`-Stil.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Bitte warten...",
    appearance: "primary",
    state: "loading"
  }
}`,...u.parameters?.docs?.source},description:{story:'Story für einen Button im Ladezustand (`state="loading"`), der das Lade-Widget anzeigt und gesperrt ist.',...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Aktiv",
    appearance: "secondary",
    state: "active"
  }
}`,...d.parameters?.docs?.source},description:{story:'Story für einen Button im aktiv gedrückten Zustand (`state="active"`).',...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Nicht verfügbar",
    appearance: "primary",
    disabled: true
  }
}`,...f.parameters?.docs?.source},description:{story:`Story für einen deaktivierten Button.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; gap: 1rem;">
      <button-input appearance="secondary" variant="outline">Abbrechen</button-input>
      <button-input appearance="primary" variant="full">Änderungen speichern</button-input>
    </div>
  \`
}`,...p.parameters?.docs?.source},description:{story:`Story zur Demonstration typischer Button-Kombinationen wie Abbrechen und Bestätigen nebeneinander.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <button-input appearance="primary" variant="full">Standard (var(--radius-md))</button-input>
      <button-input
        appearance="secondary"
        variant="full"
        style="--button-border-radius: var(--radius-full);"
        >Pill (var(--radius-full))</button-input
      >
      <button-input appearance="destructive" variant="outline" style="--button-border-radius: 0px;"
        >Sharp (0px)</button-input
      >
    </div>
  \`
}`,...m.parameters?.docs?.source},description:{story:"Story zur Demonstration benutzerdefinierter Eckenrundungen über die CSS-Variable `--button-border-radius`.",...m.parameters?.docs?.description}}}})))()}g();export{h as __namedExportsOrder,p as buttonGroupCombinations,m as customBorderRadius,a as default,o as defaultStory,c as destructive,f as disabled,l as ghostIcon,s as primary,d as withActiveState,u as withLoadingState};