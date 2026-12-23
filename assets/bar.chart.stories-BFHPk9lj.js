import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{l as r,r as i,s as a,t as o}from"./decorate-DLFAxk7x.js";import{t as s}from"./lib-TH7jAb11.js";import{n as c,r as l,t as u}from"./base.chart-CkX17Fdr.js";import{n as d,t as f}from"./average-line.plugin-yXHgrZ-Z.js";var p;function m(){return(m=e((()=>{s(),i(),c(),d(),p=class extends u{constructor(...e){super(...e),this.alignment=`vertical`,this.multiple=`aside`,this.scrollable=!1,this.minPointWidth=40}shouldRecreateChart(e){return super.shouldRecreateChart(e)||e.has(`alignment`)||e.has(`multiple`)||e.has(`max`)||e.has(`average`)||e.has(`scrollable`)||e.has(`minPointWidth`)}getContainerWidth(){return this.scrollable&&this.data?.labels?.length?`max(100%, ${this.data.labels.length*this.minPointWidth}px)`:super.getContainerWidth()}onContainerResize(e){if(!this.chartInstance?.options.scales)return;let t=e>=400,n=this.alignment===`horizontal`?`y`:`x`,r=this.chartInstance.options.scales[n];r?.ticks&&r.ticks.display!==t&&(r.ticks.display=t,this.chartInstance.update(`none`))}getChartConfig(){let e=this.multiple===`stacked`,t=this.clientWidth===0||this.clientWidth>=400,n={type:`bar`,data:this.data,plugins:[f],options:{plugins:{legend:{display:this.options.legend!==!1},averageLinePlugin:{average:this.average,color:l(`color-error`,this)}},indexAxis:this.alignment===`horizontal`?`y`:`x`,scales:{x:{stacked:e,max:this.alignment===`horizontal`?this.max:void 0,ticks:{display:this.alignment!==`vertical`||t}},y:{stacked:e,max:this.alignment===`vertical`?this.max:void 0,ticks:{display:this.alignment!==`horizontal`||t}}},elements:{bar:{borderWidth:0,hoverBorderWidth:0,hoverBorderColor:l(`color-super-raised-bg`,this),borderSkipped:!1}}}};return this.applyColors(n)}},o([a({type:String})],p.prototype,`alignment`,void 0),o([a({type:String})],p.prototype,`multiple`,void 0),o([a({type:Number})],p.prototype,`max`,void 0),o([a({type:Number})],p.prototype,`average`,void 0),o([a({type:Boolean})],p.prototype,`scrollable`,void 0),o([a({type:Number})],p.prototype,`minPointWidth`,void 0),p=o([r(`bar-chart`)],p)})))()}var h,g,_,v,y;function b(){return(b=e((()=>{m(),n(),h={title:`Compositores/Chart/BarChart`,component:`bar-chart`,tags:[`autodocs`],argTypes:{alignment:{control:`select`,options:[`vertical`,`horizontal`],description:`Ausrichtung der Balken (vertikal oder horizontal)`},multiple:{control:`select`,options:[`aside`,`stacked`],description:`Anordnung mehrerer Datenreihen nebeneinander oder gestapelt`},max:{control:`number`,description:`Optionaler Höchstwert für die Werteachse`},average:{control:`number`,description:`Optionaler Durchschnittswert für die gestrichelte Referenzlinie`},scrollable:{control:`boolean`,description:`Aktiviert horizontales Scrollen bei vielen Datenpunkten`},minPointWidth:{control:`number`,description:`Mindestbreite pro Datenpunkt in Pixeln im Scroll-Modus`},header:{control:`text`,description:`Optionale Überschrift oberhalb des Diagramms`},description:{control:`text`,description:`Optionale Kurzbeschreibung unterhalb der Überschrift`},data:{control:`object`,description:`Chart.js-Datenobjekt mit Labels und Datensätzen`},options:{control:`object`,description:`Darstellungsoptionen wie Legende und Achsen`},colors:{control:`object`,description:`Farbpalette aus Hex-Werten oder CSS-Variablennamen`}},args:{alignment:`vertical`,multiple:`aside`,max:200,average:145.5,scrollable:!1,minPointWidth:40,header:`Kegelergebnisse`,description:`Erreichtes Holz pro Spieler am letzten Kegelabend`,data:{labels:[`Max`,`Anna`,`Lukas`,`Sarah`,`Tim`,`Lena`],datasets:[{label:`Holz gesamt`,data:[142,168,129,155,118,161]}]},options:{legend:!0},colors:[`#3b82f6`,`#10b981`,`#f59e0b`,`#8b5cf6`,`#ec4899`,`#06b6d4`]},render:e=>t`
    <div style="height: 360px; width: 100%;">
      <bar-chart
        alignment=${e.alignment}
        multiple=${e.multiple}
        .max=${e.max}
        .average=${e.average}
        ?scrollable=${e.scrollable}
        .minPointWidth=${e.minPointWidth}
        header=${e.header}
        description=${e.description}
        .data=${e.data}
        .options=${e.options}
        .colors=${e.colors}
      ></bar-chart>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die {@link BarChart}-Komponente (`bar-chart`).\nKonfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente."}}}},g={},_={args:{alignment:`horizontal`,header:`Rangliste (Horizontal)`}},v={args:{multiple:`stacked`,max:void 0,average:void 0,header:`Strafen nach Kategorie`,data:{labels:[`Jan`,`Feb`,`Mär`,`Apr`],datasets:[{label:`Pudel`,data:[12,19,8,15],backgroundColor:`#3b82f6`},{label:`Klingel`,data:[5,8,11,6],backgroundColor:`#f59e0b`}]},colors:[]}},y=[`defaultStory`,`horizontal`,`stacked`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`Standard-Story der {@link BarChart}-Komponente mit vertikalen Balken und Durchschnittslinie.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    alignment: "horizontal",
    header: "Rangliste (Horizontal)"
  }
}`,..._.parameters?.docs?.source},description:{story:`Horizontale Darstellung der Balken.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: "stacked",
    max: undefined,
    average: undefined,
    header: "Strafen nach Kategorie",
    data: {
      labels: ["Jan", "Feb", "Mär", "Apr"],
      datasets: [{
        label: "Pudel",
        data: [12, 19, 8, 15],
        backgroundColor: "#3b82f6"
      }, {
        label: "Klingel",
        data: [5, 8, 11, 6],
        backgroundColor: "#f59e0b"
      }]
    },
    colors: []
  }
}`,...v.parameters?.docs?.source},description:{story:`Gestapelte Darstellung mehrerer Datensätze.`,...v.parameters?.docs?.description}}}})))()}b();export{y as __namedExportsOrder,h as default,g as defaultStory,_ as horizontal,v as stacked};