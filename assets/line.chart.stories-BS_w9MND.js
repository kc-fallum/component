import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{s as t,t as n}from"./lit-BzOKRm_T.js";import{l as r,r as i,s as a,t as o}from"./decorate-D65bOL3R.js";import{n as s}from"./map-zJDtNh_9.js";import{t as c}from"./lib-B5R9YQbU.js";import{n as l,r as u,t as d}from"./base.chart-C1meufod.js";import{n as f,t as p}from"./average-line.plugin-yXHgrZ-Z.js";var m;function h(){return(h=e((()=>{c(),n(),i(),l(),f(),m=class extends d{constructor(...e){super(...e),this.lineType=`default`,this.hasSecondaryAxis=!1,this.color=[u(`color-info`),u(`color-error`)],this.scrollable=!1,this.minPointWidth=35}shouldRecreateChart(e){return super.shouldRecreateChart(e)||e.has(`lineType`)||e.has(`hasSecondaryAxis`)||e.has(`step`)||e.has(`color`)||e.has(`average`)||e.has(`scrollable`)||e.has(`minPointWidth`)}getContainerWidth(){return this.scrollable&&this.data?.labels?.length?`max(100%, ${this.data.labels.length*this.minPointWidth}px)`:super.getContainerWidth()}onContainerResize(e){let t=this.chartInstance?.options.scales?.x;if(!t?.ticks)return;let n=e>=400;t.ticks.display!==n&&(t.ticks.display=n,this.chartInstance?.update(`none`))}getChartConfig(){let e=this.clientWidth===0||this.clientWidth>=400,t={type:`line`,data:this.data,plugins:[p,{id:`iconsSyncPlugin`,afterRender:()=>{this.icons&&this.icons.length>0&&this.requestUpdate()}}],options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:this.options.legend!==!1,position:`bottom`},tooltip:{mode:`index`,intersect:!1,callbacks:{label:e=>{let t=e.dataset.label||``;t&&(t+=`: `);let n=e.parsed;return n&&n.y!=null&&(t+=new Intl.NumberFormat(`de-DE`,{minimumFractionDigits:t.includes(`€`)?2:0,maximumFractionDigits:2}).format(n.y)),t}}},averageLinePlugin:{average:this.average,color:u(`color-error`,this)}},interaction:{mode:`nearest`,axis:`x`,intersect:!1},scales:{x:{display:this.options.axis?.x!==!1,grid:{display:!1},ticks:{display:e,color:u(`color-text-default`)}},y:{ticks:{color:this.color[0],...this.step?.[0]==null?{}:{stepSize:this.step[0]}},type:`linear`,display:this.options.axis?.y!==!1,position:`left`,beginAtZero:!0},...this.hasSecondaryAxis&&{y1:{ticks:{color:this.color[1],...this.step?.[1]==null?{}:{stepSize:this.step[1]}},type:`linear`,display:!0,position:`right`,beginAtZero:!0,grid:{drawOnChartArea:!1}}}},elements:{line:{stepped:this.lineType===`step`,tension:this.lineType===`linear`?0:.4},point:{radius:this.options.dots===!1?0:4,hoverRadius:this.options.dots===!1?0:6}}}};return this.applyColors(t)}renderOverlay(){if(!this.chartInstance||!this.icons||this.icons.length===0)return t``;let e=this.chartInstance.getDatasetMeta(0);return!e||!e.data?t``:t`
      ${s(this.icons,(n,r)=>{let i=e.data[r];return!n||!i?t``:t`
          <div
            style="position: absolute; left: ${i.x}px; top: ${i.y-18}px; transform: translateX(-50%); pointer-events: none; z-index: 2;"
          >
            ${n}
          </div>
        `})}
    `}},o([a({type:String})],m.prototype,`lineType`,void 0),o([a({type:Boolean})],m.prototype,`hasSecondaryAxis`,void 0),o([a({type:Array})],m.prototype,`step`,void 0),o([a({type:Array})],m.prototype,`color`,void 0),o([a({type:Number})],m.prototype,`average`,void 0),o([a({type:Boolean})],m.prototype,`scrollable`,void 0),o([a({type:Number})],m.prototype,`minPointWidth`,void 0),o([a({type:Array})],m.prototype,`icons`,void 0),m=o([r(`line-chart`)],m)})))()}var g,_,v,y,b;function x(){return(x=e((()=>{h(),n(),g={title:`Compositores/Chart/LineChart`,component:`line-chart`,tags:[`autodocs`],argTypes:{lineType:{control:`select`,options:[`default`,`linear`,`step`],description:`Linienverlauf zwischen den Datenpunkten`},hasSecondaryAxis:{control:`boolean`,description:`Aktiviert eine zweite Y-Achse auf der rechten Seite`},step:{control:`object`,description:`Optionale Schrittweiten für primäre und sekundäre Y-Achse`},color:{control:`object`,description:`Farben der Achsenbeschriftungen für primäre und sekundäre Y-Achse`},average:{control:`number`,description:`Optionaler Durchschnittswert für die horizontale Referenzlinie`},scrollable:{control:`boolean`,description:`Aktiviert horizontales Scrollen bei vielen Datenpunkten`},minPointWidth:{control:`number`,description:`Mindestbreite pro Datenpunkt in Pixeln im Scroll-Modus`},icons:{control:`object`,description:`Optionale Icon-Overlays oberhalb der Datenpunkte des ersten Datensatzes`},header:{control:`text`,description:`Optionale Überschrift oberhalb des Diagramms`},description:{control:`text`,description:`Optionale Kurzbeschreibung unterhalb der Überschrift`},data:{control:`object`,description:`Chart.js-Datenobjekt mit Labels und Datensätzen`},options:{control:`object`,description:`Darstellungsoptionen wie Legende, Achsen und Datenpunkte`},colors:{control:`object`,description:`Farbpalette aus Hex-Werten oder CSS-Variablennamen`}},args:{lineType:`default`,hasSecondaryAxis:!1,step:void 0,color:[`#3b82f6`,`#ef4444`],average:540.7,scrollable:!1,minPointWidth:35,icons:void 0,header:`Kassenverlauf 2026`,description:`Monatliche Entwicklung des Kassenstands inkl. Durchschnittslinie`,data:{labels:[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`,`Jul`],datasets:[{label:`Kassenstand (€)`,data:[420,485,460,540,610,590,680]}]},options:{legend:!0,dots:!0,axis:{x:!0,y:!0}},colors:[`#3b82f6`,`#ef4444`]},render:e=>t`
    <div style="height: 360px; width: 100%;">
      <line-chart
        lineType=${e.lineType}
        ?hasSecondaryAxis=${e.hasSecondaryAxis}
        .step=${e.step}
        .color=${e.color}
        .average=${e.average}
        ?scrollable=${e.scrollable}
        .minPointWidth=${e.minPointWidth}
        .icons=${e.icons}
        header=${e.header}
        description=${e.description}
        .data=${e.data}
        .options=${e.options}
        .colors=${e.colors}
      ></line-chart>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die {@link LineChart}-Komponente (`line-chart`).\nKonfiguriert Titel, automatische Dokumentation und interaktive Steuerelemente."}}}},_={},v={args:{hasSecondaryAxis:!0,average:void 0,header:`Kassenstand & Teilnehmer`,description:`Vergleich zwischen Kassenstand (€) und anwesenden Spielern`,data:{labels:[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`],datasets:[{label:`Kassenstand (€)`,data:[420,485,460,540,610,590],yAxisID:`y`},{label:`Teilnehmer`,data:[8,10,7,11,12,9],yAxisID:`y1`}]}}},y={args:{lineType:`step`,options:{legend:!0,dots:!1,axis:{x:!0,y:!0}}}},b=[`defaultStory`,`secondaryAxis`,`stepped`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`Standard-Story der {@link LineChart}-Komponente mit geglätteter Linie und Durchschnittslinie.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    hasSecondaryAxis: true,
    average: undefined,
    header: "Kassenstand & Teilnehmer",
    description: "Vergleich zwischen Kassenstand (€) und anwesenden Spielern",
    data: {
      labels: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun"],
      datasets: [{
        label: "Kassenstand (€)",
        data: [420, 485, 460, 540, 610, 590],
        yAxisID: "y"
      }, {
        label: "Teilnehmer",
        data: [8, 10, 7, 11, 12, 9],
        yAxisID: "y1"
      }]
    }
  }
}`,...v.parameters?.docs?.source},description:{story:`Liniendiagramm mit zweiter Y-Achse auf der rechten Seite.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    lineType: "step",
    options: {
      legend: true,
      dots: false,
      axis: {
        x: true,
        y: true
      }
    }
  }
}`,...y.parameters?.docs?.source},description:{story:`Gestufter Linienverlauf ohne Datenpunkte.`,...y.parameters?.docs?.description}}}})))()}x();export{b as __namedExportsOrder,g as default,_ as defaultStory,v as secondaryAxis,y as stepped};