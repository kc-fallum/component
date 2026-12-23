import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-DLFAxk7x.js";import{n as l,t as u}from"./base.widget-CawH3DC2.js";var d;function f(){return(f=e((()=>{d=`*{box-sizing:border-box}:host{display:block}.progress-bar-container{gap:var(--space-3);flex-direction:column;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}.progress-bar-label{font-size:var(--text-sm);color:var(--color-text-secondary);justify-content:space-between;align-items:center;gap:var(--space-2);display:flex}.progress-bar-label>span:first-child{overflow-wrap:anywhere;min-width:0}.progress-bar-value{font-weight:var(--font-bold);color:var(--color-link,var(--color-identity));font-size:var(--text-base);flex-shrink:0}.progress-bar-wrapper{background:var(--color-raised-bg);border-radius:var(--radius-full);border:1px solid var(--color-border);--progress-value:0;width:-webkit-fill-available;width:-moz-available;width:stretch;height:24px;position:relative;overflow:hidden}.progress-bar-fill{width:calc(clamp(0, var(--progress-value), 100) * 1%);background:linear-gradient(90deg, var(--color-identity) 0%, var(--color-identity-highlight) 100%);border-radius:var(--radius-full);height:100%;padding-right:var(--space-2);justify-content:flex-end;align-items:center;transition:width .6s cubic-bezier(.4,0,.2,1);display:flex;position:relative}@supports (width:calc(progress(50, 0, 100) * 100%)){.progress-bar-fill{width:calc(progress(var(--progress-value), 0, 100) * 100%)}}@media (prefers-reduced-motion:reduce){.progress-bar-fill{transition:none}}.progress-segmented-wrapper{gap:var(--space-2);width:-webkit-fill-available;width:-moz-available;width:stretch;height:8px;display:flex}.progress-segment{border-radius:var(--radius-full);background:var(--color-border);border:1px solid var(--color-border);flex:1;transition:background-color .3s cubic-bezier(.16,1,.3,1)}.progress-segment.filled{border:none}.progress-segment.filled.segment-red{background:var(--color-error,#ef4444)}.progress-segment.filled.segment-orange,.progress-segment.filled.segment-yellow{background:var(--color-warning,#f59e0b)}.progress-segment.filled.segment-green{background:var(--color-identity,#26523f)}`})))()}var p;function m(){return(m=e((()=>{i(),o(),l(),f(),p=class extends u{constructor(...e){super(...e),this.variant=`default`,this.segments=4,this.label=``,this.value=0,this.className=``,this.renderValue=!1}static{this.styles=[...u.styles,t(d)]}render(){let e=Math.max(0,Math.min(100,this.value));if(this.variant===`segmented`){let t=Array.from({length:this.segments},(e,t)=>t+1),i=Math.round(e/100*this.segments),a=`segment-red`;return i===2&&(a=`segment-orange`),i===3&&(a=`segment-yellow`),i>=4&&(a=`segment-green`),r`
        <div class="progress-bar-container ${this.className}">
          ${this.label?r`
                  <div class="progress-bar-label">
                    <span>${this.label}</span>
                  </div>
                `:n}
          <div class="progress-segmented-wrapper">
            ${t.map(e=>r`
                <div class="progress-segment ${e<=i?`filled ${a}`:``}"></div>
              `)}
          </div>
        </div>
      `}return r`
      <div class="progress-bar-container ${this.className}">
        <div class="progress-bar-label">
          <span>${this.label}</span>

          <span class="progress-bar-value">${e}%</span>
        </div>
        <div class="progress-bar-wrapper">
          <div class="progress-bar-fill" style="--progress-value: ${this.value};"></div>
        </div>
      </div>
    `}},c([s({type:String})],p.prototype,`variant`,void 0),c([s({type:Number})],p.prototype,`segments`,void 0),c([s({type:String})],p.prototype,`label`,void 0),c([s({type:Number})],p.prototype,`value`,void 0),c([s({type:String})],p.prototype,`className`,void 0),c([s({type:Boolean})],p.prototype,`renderValue`,void 0),p=c([a(`progress-bar`)],p)})))()}var h,g,_,v,y;function b(){return(b=e((()=>{m(),i(),h={title:`Compositores/Bar/Progress`,component:`progress-bar`,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`segmented`],description:`Darstellungsart als durchgehender Balken oder Segmentleiste`},segments:{control:{type:`number`,min:1,max:10},description:`Anzahl der Segmente im segmentierten Modus`},label:{control:`text`,description:`Beschriftung oberhalb der Fortschrittsanzeige`},value:{control:{type:`number`,min:0,max:100},description:`Fortschrittswert in Prozent (0 bis 100)`},className:{control:`text`,description:`Zusätzliche CSS-Klassen für den äußeren Container`},renderValue:{control:`boolean`,description:`Steuerflag für die Wertanzeige der Komponente`}},args:{variant:`default`,segments:4,label:`Jahresziel Kegelbeiträge`,value:68,className:``,renderValue:!0},render:e=>r`
    <progress-bar
      variant=${e.variant}
      .segments=${e.segments}
      label=${e.label}
      .value=${e.value}
      className=${e.className}
      ?renderValue=${e.renderValue}
    ></progress-bar>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für die {@link ProgressWidget}-Komponente (`progress-bar`).\nKonfiguriert Titel, automatische Dokumentation und steuerbare Eigenschaften."}}}},g={},_={args:{variant:`segmented`,segments:4,label:`Passwortstärke`,value:75}},v={args:{variant:`default`,label:`Upload abgeschlossen`,value:100}},y=[`defaultStory`,`segmented`,`completed`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`Standard-Story der {@link ProgressWidget}-Komponente mit durchgehendem Fortschrittsbalken.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "segmented",
    segments: 4,
    label: "Passwortstärke",
    value: 75
  }
}`,..._.parameters?.docs?.source},description:{story:`Segmentierte Darstellung zur Visualisierung diskreter Stufen (z. B. Passwortstärke).`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "default",
    label: "Upload abgeschlossen",
    value: 100
  }
}`,...v.parameters?.docs?.source},description:{story:`Vollständig abgeschlossener Fortschritt bei 100 %.`,...v.parameters?.docs?.description}}}})))()}b();export{y as __namedExportsOrder,v as completed,h as default,g as defaultStory,_ as segmented};