import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{t as i}from"./card.item-Ch4VvRj3.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{i(),r(),a=`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20360%22%3E%0A%20%20%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231e293b%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230f766e%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22360%22%20fill%3D%22url(%23bg)%22%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%22650%22%20cy%3D%2290%22%20r%3D%22120%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.08%22%2F%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%2248%22%20y%3D%22200%22%20fill%3D%22%23f8fafc%22%20font-family%3D%22sans-serif%22%20font-size%3D%2236%22%20font-weight%3D%22700%22%3EKC%20Fallum%20%C2%B7%20Vereinsabend%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fsvg%3E`,o={title:`Compositores/Item/Card`,component:`card-item`,tags:[`autodocs`],argTypes:{title:{control:`text`,description:`Überschrift der Karte im Kopfbereich.`},description:{control:`text`,description:`Optionale Kurzbeschreibung unterhalb des Kartentitels.`},size:{control:`select`,options:[`default`,`small`,`big`],description:`Größenvariante der Karte.`},className:{control:`text`,description:`Zusätzliche CSS-Klassen für den inneren Karten-Container.`},variant:{control:`select`,options:[`primary`,`ghost`],description:`Optische Darstellungsvariante der Karte.`},image:{control:`text`,description:`Optionale Bild-URL für das Titelbild oberhalb der Kopfzeile.`}},args:{title:`Vereinsmeisterschaft 2026`,description:`Aktuelle Auswertung nach dem 8. Spieltag`,size:`default`,className:``,variant:`primary`,image:``},render:e=>n`
    <card-item
      title=${e.title}
      description=${e.description}
      size=${e.size||t}
      className=${e.className}
      variant=${e.variant}
      image=${e.image||t}
    >
      <span
        slot="badge"
        style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: var(--radius-md); background: var(--surface-3); color: var(--color-identity);"
      >
        <i class="fa-solid fa-trophy"></i>
      </span>
      <span slot="action" style="font-size: var(--text-sm); color: var(--color-text-secondary);">
        Aktiv
      </span>
      <div slot="content" style="color: var(--color-text-secondary);">
        <p style="margin: 0;">
          Der nächste Spieltag findet am kommenden Freitag ab 19:00 Uhr auf den Bahnen 1 und 2
          statt. Alle Mitglieder können ihre Teilnahme im Dashboard bestätigen.
        </p>
      </div>
      <div
        slot="footer"
        style="display: flex; justify-content: space-between; align-items: center; padding-top: var(--space-3); border-top: 1px solid var(--color-divider); font-size: var(--text-sm); color: var(--color-text-secondary);"
      >
        <span>14 aktive Spieler</span>
        <span>Stand: Heute</span>
      </div>
    </card-item>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Kartenkomponente {@link CardWidget} (`<card-item>`).\nStellt Steuerelemente für Titel, Beschreibung, Größe, Variante, CSS-Klasse und Bild bereit."}}}},s={},c={args:{variant:`ghost`}},l={args:{size:`big`,image:a}},u={args:{size:`small`}},d=[`defaultStory`,`ghostStory`,`withImageStory`,`smallStory`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Standard-Story für eine primäre Karte ({@link CardWidget}) mit Kopfzeile, Inhalt und Fußzeile.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost"
  }
}`,...c.parameters?.docs?.source},description:{story:`Zurückhaltende Ghost-Variante des {@link CardWidget}.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: "big",
    image: SAMPLE_COVER_IMAGE
  }
}`,...l.parameters?.docs?.source},description:{story:`Große Kartenvariante mit Titelbild oberhalb der Kopfzeile.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: "small"
  }
}`,...u.parameters?.docs?.source},description:{story:`Kompakte kleine Kartenvariante des {@link CardWidget}.`,...u.parameters?.docs?.description}}}})))()}f();export{d as __namedExportsOrder,o as default,s as defaultStory,c as ghostStory,u as smallStory,l as withImageStory};