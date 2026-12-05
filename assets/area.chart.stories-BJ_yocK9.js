import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{l as r,r as i,s as a,t as o}from"./decorate-cH5y2Btd.js";import{n as s,t as c}from"./base.chart-DTswfEIB.js";var l;function u(){return(u=e((()=>{i(),s(),l=class extends c{constructor(...e){super(...e),this.type=`default`}getChartConfig(){let e=this.type===`stacked`,t={type:`line`,data:this.data,options:{plugins:{legend:{display:this.options.legend!==!1}},scales:{x:{stacked:e},y:{stacked:e,beginAtZero:!0}},elements:{line:{tension:this.type===`linear`?0:.4,stepped:this.type===`step`}}}};return this.applyColors(t)}},o([a({type:String})],l.prototype,`type`,void 0),l=o([r(`area-chart`)],l)})))()}var d,f,p,m,h;function g(){return(g=e((()=>{u(),n(),d={title:`Compositores/Chart/AreaChart`,component:`area-chart`,tags:[`autodocs`],argTypes:{type:{control:`select`,options:[`default`,`step`,`linear`,`stacked`],description:`Darstellungsvariante des Flächendiagramms`},header:{control:`text`,description:`Optionale Überschrift oberhalb des Diagramms`},description:{control:`text`,description:`Optionale Kurzbeschreibung unterhalb der Überschrift`},data:{control:`object`,description:`Chart.js-Datenobjekt mit Labels und Datensätzen`},options:{control:`object`,description:`Darstellungsoptionen wie Legende, Achsen und Datenpunkte`},colors:{control:`object`,description:`Farbpalette aus Hex-Werten oder CSS-Variablennamen`}},args:{type:`default`,header:`Kassenentwicklung`,description:`Monatliche Einnahmen und Ausgaben im ersten Halbjahr`,data:{labels:[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`],datasets:[{label:`Einnahmen (€)`,data:[320,410,380,520,490,610],fill:!0},{label:`Ausgaben (€)`,data:[180,240,210,290,260,310],fill:!0}]},options:{legend:!0},colors:[`#3b82f6`,`#ef4444`]},render:e=>t`
    <div style="height: 360px; width: 100%;">
      <area-chart
        type=${e.type}
        header=${e.header}
        description=${e.description}
        .data=${e.data}
        .options=${e.options}
        .colors=${e.colors}
      ></area-chart>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die {@link AreaChart}-Komponente (`area-chart`).\nKonfiguriert Titel, automatische Dokumentation und steuerbare Eigenschaften."}}}},f={},p={args:{type:`stacked`,header:`Gestapelte Umsätze`}},m={args:{type:`step`,header:`Stufenverlauf`}},h=[`defaultStory`,`stacked`,`stepped`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source},description:{story:`Standard-Story der {@link AreaChart}-Komponente mit geglätteter Kurve.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    type: "stacked",
    header: "Gestapelte Umsätze"
  }
}`,...p.parameters?.docs?.source},description:{story:`Gestapelte Darstellung mehrerer Datenreihen.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    type: "step",
    header: "Stufenverlauf"
  }
}`,...m.parameters?.docs?.source},description:{story:`Gestufter Linienverlauf zwischen den einzelnen Messpunkten.`,...m.parameters?.docs?.description}}}})))()}g();export{h as __namedExportsOrder,d as default,f as defaultStory,p as stacked,m as stepped};