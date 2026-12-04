import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./slider.input-CruNQERP.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{r(),n(),i={title:`Compositores/Form/Slider`,component:`slider-input`,tags:[`autodocs`],argTypes:{min:{control:`number`,description:`Kleinster erlaubter Zahlenwert des Schiebereglers`},max:{control:`number`,description:`Größter erlaubter Zahlenwert des Schiebereglers`},step:{control:`number`,description:`Schrittweite für Wertänderungen`},low:{control:`number`,description:`Aktueller Wert des Einzelreglers bzw. unterer Wert im Bereichsmodus`},high:{control:`number`,description:`Oberer Wert im Bereichsmodus`},variant:{control:`select`,options:[`slider`,`range`],description:`Betriebsmodus des Reglers (Einzelwert oder Wertebereich)`},orientation:{control:`select`,options:[`horizontal`,`vertical`],description:`Ausrichtung der Reglerbahn`},disabled:{control:`boolean`,description:`Deaktiviert die Bedienung des Schiebereglers`}},args:{min:0,max:100,step:1,low:35,high:75,variant:`slider`,orientation:`horizontal`,disabled:!1},render:e=>t`
    <div style="padding: 32px 16px;">
      <slider-input
        .min=${e.min}
        .max=${e.max}
        .step=${e.step}
        .low=${e.low}
        .high=${e.high}
        variant=${e.variant}
        orientation=${e.orientation}
        ?disabled=${e.disabled}
      ></slider-input>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Komponente `slider-input` ({@link SliderInput})."}}}},a={},o={args:{min:0,max:100,step:5,low:65,variant:`slider`}},s={args:{variant:`range`,min:10,max:50,step:1,low:20,high:40}},c={args:{low:50,disabled:!0}},l=[`defaultStory`,`percentageSlider`,`rangeSlider`,`disabled`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source},description:{story:`Standard-Story des Schiebereglers mit vollständig konfigurierbaren Grenzwerten, Schrittweite und Ausrichtung.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    min: 0,
    max: 100,
    step: 5,
    low: 65,
    variant: "slider"
  }
}`,...o.parameters?.docs?.source},description:{story:`Beispiel eines einfachen Prozent-Schiebereglers von 0 bis 100 in 5er-Schritten.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "range",
    min: 10,
    max: 50,
    step: 1,
    low: 20,
    high: 40
  }
}`,...s.parameters?.docs?.source},description:{story:'Beispiel eines Bereichs-Schiebereglers (`variant="range"`) mit unterem und oberem Griff.',...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    low: 50,
    disabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:`Story eines deaktivierten Schiebereglers.`,...c.parameters?.docs?.description}}}})))()}u();export{l as __namedExportsOrder,i as default,a as defaultStory,c as disabled,o as percentageSlider,s as rangeSlider};