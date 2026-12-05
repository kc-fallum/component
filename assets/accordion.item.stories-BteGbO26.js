import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-CHhIAEUY.js";import{t as i}from"./accordion.item-CVIZFUHL.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),i(),n(),a={title:`Compositores/Item/Accordion`,component:`accordion-item`,tags:[`autodocs`],argTypes:{disabled:{control:`boolean`,description:`Deaktiviert das Auf- und Zuklappen des Akkordeons.`},isOpen:{control:`boolean`,description:`Steuert, ob der Inhaltsbereich aktuell aufgeklappt ist.`},className:{control:`text`,description:`Optionale zusätzliche CSS-Klassen für die Komponente.`},name:{control:`text`,description:`Anzeigetitel in der Kopfzeile des Akkordeons.`},description:{control:`text`,description:`Kurze Zusatzbeschreibung rechts im Aktionsbereich der Kopfzeile.`}},args:{disabled:!1,isOpen:!1,className:``,name:`Kegeltermin – Freitag, 19:00 Uhr`,description:`12 Zusagen · Bahn 1 & 2`},render:e=>t`
    <accordion-item
      ?disabled=${e.disabled}
      ?is-open=${e.isOpen}
      className=${e.className}
      name=${e.name}
      description=${e.description}
    >
      <span
        slot="badge"
        style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: var(--radius-md); background: var(--surface-3); color: var(--color-identity);"
      >
        <i class="fa-solid fa-bowling-ball"></i>
      </span>
      <div slot="content" style="padding: var(--space-3) 0; color: var(--color-text-secondary);">
        <p style="margin: 0 0 var(--space-2) 0;">
          Treffpunkt ist 15 Minuten vor Beginn im Vereinsheim. Gastspieler können vorab eingetragen
          werden.
        </p>
        <p style="margin: 0; font-size: var(--text-sm);">
          <strong>Verantwortlich:</strong> Max Mustermann · <strong>Kasse:</strong> 10,00 €
        </p>
      </div>
    </accordion-item>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das aufklappbare Element {@link AccordionItem} (`<accordion-item>`).\nDefiniert die interaktiven Steuerelemente für Zustand, Darstellung und Texte in Storybook."}}}},o={},s={args:{isOpen:!0}},c={args:{disabled:!0}},l=[`defaultStory`,`openStory`,`disabledStory`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:`Standard-Story für ein eingeklapptes {@link AccordionItem} mit Titel, Beschreibung und Inhalts-Slot.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true
  }
}`,...s.parameters?.docs?.source},description:{story:`Geöffnete Variante des {@link AccordionItem}, die den Inhaltsbereich unmittelbar anzeigt.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Gesperrte Variante des {@link AccordionItem}, bei der das Auf- und Zuklappen deaktiviert ist.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,a as default,o as defaultStory,c as disabledStory,s as openStory};