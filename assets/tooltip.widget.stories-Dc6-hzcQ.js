import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{t as r}from"./button.input-DcTEDp9D.js";import{t as i}from"./tooltip.widget-aQw1_Irz.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),i(),n(),a={title:`Widgets/Tooltip`,component:`tooltip-widget`,tags:[`autodocs`],argTypes:{text:{control:`text`,description:`Hinweistext im Tooltip`},position:{control:`select`,options:[`top`,`bottom`,`left`,`right`],description:`Platzierung des Tooltips relativ zum Auslöser`},icon:{control:`text`,description:`FontAwesome-Icon-Klasse des Standard-Auslösers`},open:{control:`boolean`,description:`Steuert, ob das Tooltip-Popover sichtbar ist`}},args:{text:`Dies ist ein hilfreicher Tooltip-Text mit wichtigen Informationen.`,position:`top`,icon:`fas fa-info-circle`,open:!1},render:e=>t`
    <div style="padding: 80px; display: flex; justify-content: center; align-items: center;">
      <tooltip-widget
        text=${e.text}
        position=${e.position}
        icon=${e.icon}
        ?open=${e.open}
      ></tooltip-widget>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Tooltip-Komponente (`<tooltip-widget>`)."}}}},o={},s={args:{position:`bottom`,open:!0}},c={render:e=>t`
    <div style="padding: 80px; display: flex; justify-content: center; align-items: center;">
      <tooltip-widget
        text=${e.text}
        position=${e.position}
        icon=${e.icon}
        ?open=${e.open}
      >
        <button-input slot="trigger" appearance="primary" variant="full">
          <i class="fas fa-question-circle"></i> Hilfe
        </button-input>
      </tooltip-widget>
    </div>
  `,args:{text:`Klicken oder schweben Sie über mich, um Details zu erfahren.`,position:`bottom`}},l=[`defaultStory`,`openedBottom`,`customTrigger`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    position: "bottom",
    open: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <div style="padding: 80px; display: flex; justify-content: center; align-items: center;">
      <tooltip-widget
        text=\${args["text"]}
        position=\${args["position"]}
        icon=\${args["icon"]}
        ?open=\${args["open"]}
      >
        <button-input slot="trigger" appearance="primary" variant="full">
          <i class="fas fa-question-circle"></i> Hilfe
        </button-input>
      </tooltip-widget>
    </div>
  \`,
  args: {
    text: "Klicken oder schweben Sie über mich, um Details zu erfahren.",
    position: "bottom"
  }
}`,...c.parameters?.docs?.source}}}})))()}u();export{l as __namedExportsOrder,c as customTrigger,a as default,o as defaultStory,s as openedBottom};