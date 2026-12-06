import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{l as r,r as i,s as a,t as o}from"./decorate-_d22MQFk.js";import{n as s,t as c}from"./base.chart-DiD3gsDi.js";var l;function u(){return(u=e((()=>{i(),s(),l=class extends c{constructor(...e){super(...e),this.showDots=!0,this.fill=!0}getChartConfig(){let e=`var(--test-color)`,t={type:`radar`,data:this.data,options:{responsive:!0,maintainAspectRatio:!1,scales:{r:{grid:{color:e},angleLines:{color:e},pointLabels:{color:`var(--test-color)`,font:{size:12,family:`sans-serif`}},ticks:{display:!1}}},plugins:{legend:{display:this.options.legend!==!1,position:`bottom`,labels:{usePointStyle:!0,boxWidth:8}}},elements:{line:{borderWidth:2,fill:this.fill?`origin`:!1,tension:0},point:{radius:this.showDots?3:0,hoverRadius:5}}}};return this.applyColors(t)}},o([a({type:Boolean})],l.prototype,`showDots`,void 0),o([a({type:Boolean})],l.prototype,`fill`,void 0),l=o([r(`radar-chart`)],l)})))()}var d,f,p,m;function h(){return(h=e((()=>{u(),n(),d={title:`Compositores/Chart/RadarChart`,component:`radar-chart`,tags:[`autodocs`],argTypes:{showDots:{control:`boolean`,description:`Steuert, ob Datenpunkte auf den Radarlinien angezeigt werden`},fill:{control:`boolean`,description:`Steuert, ob die aufgespannte Fläche ausgefüllt wird`},header:{control:`text`,description:`Optionale Überschrift oberhalb des Diagramms`},description:{control:`text`,description:`Optionale Kurzbeschreibung unterhalb der Überschrift`},data:{control:`object`,description:`Chart.js-Datenobjekt mit Achsenlabels und Datensätzen`},options:{control:`object`,description:`Darstellungsoptionen wie Legende`},colors:{control:`object`,description:`Farbpalette aus Hex-Werten oder CSS-Variablennamen`}},args:{showDots:!0,fill:!0,header:`Spielerprofil-Vergleich`,description:`Stärkenanalyse über sechs Kegel-Kategorien`,data:{labels:[`Volle`,`Abräumen`,`Kranz`,`Alle Neune`,`Konstanz`,`Anwesenheit`],datasets:[{label:`Max Mustermann`,data:[85,72,65,78,90,95]},{label:`Anna Schmidt`,data:[78,88,82,70,84,80]}]},options:{legend:!0},colors:[`rgba(59, 130, 246, 0.35)`,`rgba(16, 185, 129, 0.35)`]},render:e=>t`
    <div style="height: 360px; width: 100%;">
      <radar-chart
        ?showDots=${e.showDots}
        ?fill=${e.fill}
        header=${e.header}
        description=${e.description}
        .data=${e.data}
        .options=${e.options}
        .colors=${e.colors}
      ></radar-chart>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die {@link RadarChart}-Komponente (`radar-chart`).\nKonfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente."}}}},f={},p={args:{showDots:!1,fill:!1,colors:[`#3b82f6`,`#10b981`]}},m=[`defaultStory`,`outlineOnly`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source},description:{story:`Standard-Story der {@link RadarChart}-Komponente mit sichtbaren Datenpunkten
und ausgefüllter Fläche.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    showDots: false,
    fill: false,
    colors: ["#3b82f6", "#10b981"]
  }
}`,...p.parameters?.docs?.source},description:{story:`Kontur-Variante ohne Flächenfüllung und ohne Datenpunkte.`,...p.parameters?.docs?.description}}}})))()}h();export{m as __namedExportsOrder,d as default,f as defaultStory,p as outlineOnly};