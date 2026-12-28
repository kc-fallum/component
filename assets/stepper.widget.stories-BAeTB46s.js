import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-HVDAbQnJ.js";import{n as c,t as l}from"./base.widget-DSGq0O7b.js";import{n as u}from"./when-WXBWJpxe.js";import{t as d}from"./button.input-BVgvtwkU.js";import{t as f}from"./text.input-CudbtI9N.js";import{t as p}from"./field.group-DEOnNfYe.js";var m;function h(){return(h=e((()=>{m=`:host{width:100%;display:block;container:stepper/inline-size}.title{min-width:0;font-size:var(--text-sm);font-weight:var(--font-semibold);color:var(--color-text-primary);white-space:nowrap;text-overflow:ellipsis;margin:0;overflow:hidden}.description{font-size:var(--text-xs);color:var(--color-text-secondary);flex-shrink:0;margin:0}header{align-items:center;gap:var(--space-2);width:-webkit-fill-available;width:-moz-available;width:stretch;margin-bottom:var(--space-2);display:flex}@container stepper (width<11.25rem){.description{display:none}}.stepper-row{flex-direction:row;align-items:stretch;width:100%;display:flex}.stepper-btn{--button-size:42px;flex-shrink:0}.stepper-btn--dec{--button-border-radius:var(--radius-md) 0 0 var(--radius-md)}.stepper-btn--inc{--button-border-radius:0 var(--radius-md) var(--radius-md) 0;margin-left:-1px}.stepper-input{--input-padding:0 var(--space-2);flex:1;min-width:0;height:42px;margin-left:-1px;border-radius:0!important}@media (any-pointer:coarse){.stepper-btn{--button-size:var(--touch-target-min,48px)}.stepper-input{min-height:var(--touch-target-min,48px);height:auto}}`})))()}var g;function _(){return(_=e((()=>{p(),d(),f(),r(),a(),c(),h(),g=class extends l{constructor(...e){super(...e),this.step=1,this.min=0,this.max=0,this.value=this.min,this.label=``,this.description=``,this.disabled=!1}static{this.styles=[...l.styles,t(m)]}get _cleanValue(){return Number(this.value)}get _cleanStep(){return Number(this.step)}connectedCallback(){super.connectedCallback()}render(){return n`
      ${u(this.label||this.description,()=>n`
          <header>
            ${u(this.label,()=>n`<span class="title">${this.label}</span>`)}
            ${u(this.label&&this.description,()=>n`<span class="description">•</span>`)}
            ${u(this.description,()=>n`<span class="description">${this.description}</span>`)}
          </header>
        `)}
      <div class="stepper-row">
        <button-input
          class="stepper-btn stepper-btn--dec"
          size="icon"
          variant="outline"
          appearance="secondary"
          ?disabled=${this.disabled||this._cleanValue<=Number(this.min)}
          @click=${this.decrement}
        >
          ${u(Number((this._cleanValue-this._cleanStep).toFixed(6))<=Number(this.min),()=>n`<i class="fa-solid fa-trash"></i>`,()=>n`<i class="fa-solid fa-minus"></i>`)}
        </button-input>
        <text-input
          class="stepper-input"
          .value="${String(this.value)}"
          variant="number"
          ?disabled=${this.disabled}
          .requirements=${{min:this.min}}
          @value-changed=${e=>{this.disabled||(this.value=Number(e.detail.value),this.dispatchEvent(new CustomEvent(`value-changed`,{detail:{value:this.value},bubbles:!0,composed:!0})))}}
        ></text-input>
        <button-input
          class="stepper-btn stepper-btn--inc"
          size="icon"
          variant="outline"
          appearance="secondary"
          ?disabled=${this.disabled||this.max!==0&&this._cleanValue>=Number(this.max)}
          @click=${this.increment}
        >
          <i class="fa-solid fa-plus"></i>
        </button-input>
      </div>
    `}getEffectiveStep(e){let t=this._cleanStep,n=e;return n.shiftKey?t*=10:n.altKey&&(t/=10),t}decrement(e){if(this.disabled)return;let t=this.getEffectiveStep(e);if(this._cleanValue>Number(this.min)){let e=Number((this._cleanValue-t).toFixed(6));e<Number(this.min)&&(e=Number(this.min)),this.value=e,this.dispatchEvent(new CustomEvent(`value-changed`,{detail:{value:e},bubbles:!0,composed:!0}))}}increment(e){if(this.disabled)return;let t=this.getEffectiveStep(e);if(this.max===0||this._cleanValue<Number(this.max)){let e=Number((this._cleanValue+t).toFixed(6));this.max!==0&&e>Number(this.max)&&(e=Number(this.max)),this.value=e,this.dispatchEvent(new CustomEvent(`value-changed`,{detail:{value:e},bubbles:!0,composed:!0}))}}},s([o({type:Number})],g.prototype,`step`,void 0),s([o({type:Number})],g.prototype,`min`,void 0),s([o({type:Number})],g.prototype,`max`,void 0),s([o({type:Number})],g.prototype,`value`,void 0),s([o({type:String})],g.prototype,`label`,void 0),s([o({type:String})],g.prototype,`description`,void 0),s([o({type:Boolean})],g.prototype,`disabled`,void 0),g=s([i(`stepper-widget`)],g)})))()}var v,y,b,x;function S(){return(S=e((()=>{_(),r(),v={title:`Compositores/Container/Stepper`,component:`stepper-widget`,tags:[`autodocs`],argTypes:{step:{control:`number`,description:`Standard-Schrittweite beim Klick auf Plus oder Minus`},min:{control:`number`,description:`Kleinster erlaubter Wert`},max:{control:`number`,description:`Größter erlaubter Wert (0 bedeutet keine Obergrenze)`},value:{control:`number`,description:`Aktueller numerischer Wert des Steppers`},label:{control:`text`,description:`Optionale Überschrift oberhalb der Eingabegruppe`},description:{control:`text`,description:`Optionale ergänzende Kurzbeschreibung neben der Überschrift`}},args:{step:1,min:0,max:10,value:3,label:`Anzahl Runden`,description:`Shift = ×10 · Alt = ÷10`},render:e=>n`
    <stepper-widget
      .step=${e.step}
      .min=${e.min}
      .max=${e.max}
      .value=${e.value}
      label=${e.label}
      description=${e.description}
    ></stepper-widget>
  `,parameters:{docs:{description:{component:"Storybook-Metadaten für das Stepper-Widget `stepper-widget` ({@link StepperWidget})."}}}},y={},b={args:{step:.5,min:0,max:0,value:2.5,label:`Strafbetrag (€)`,description:`In 50-Cent-Schritten`}},x=[`defaultStory`,`currencySteps`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source},description:{story:"Standard-Story für das Stepper-Widget mit Schrittweite `1` und begrenztem Wertebereich.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    step: 0.5,
    min: 0,
    max: 0,
    value: 2.5,
    label: "Strafbetrag (€)",
    description: "In 50-Cent-Schritten"
  }
}`,...b.parameters?.docs?.source},description:{story:"Variante für Geldbeträge mit feiner Schrittweite (`0.5`) ohne Obergrenze.",...b.parameters?.docs?.description}}}})))()}S();export{x as __namedExportsOrder,b as currencySteps,v as default,y as defaultStory};