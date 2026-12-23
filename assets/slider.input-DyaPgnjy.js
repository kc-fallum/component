import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{c as t,h as n,i as r,o as i,s as a,t as o}from"./lit-BzOKRm_T.js";import{a as s,i as c,o as l}from"./iframe-C2_Nwtd1.js";import{a as u,l as d,r as f,s as p,t as m}from"./decorate-DLFAxk7x.js";import{n as h,t as g}from"./base.input-Cw6n85jY.js";import{i as _,n as v,r as y,t as b}from"./directive-CZiujxgm.js";import{t as x}from"./tooltip.widget-BScCoPM5.js";import{r as S,t as C}from"./style-map-lYfSEcSW.js";var w;function T(){return(T=e((()=>{t(),y(),c(),w=b(class extends v{constructor(e){if(super(e),e.type!==_.PROPERTY&&e.type!==_.ATTRIBUTE&&e.type!==_.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!l(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===i||t===r)return t;let n=e.element,a=e.name;if(e.type===_.PROPERTY){if(t===n[a])return i}else if(e.type===_.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(a))return i}else if(e.type===_.ATTRIBUTE&&n.getAttribute(a)===t+``)return i;return s(e),t}})})))()}function E(){return(E=e((()=>{T()})))()}var D;function O(){return(O=e((()=>{D=`:host{box-sizing:border-box;width:-webkit-fill-available;width:-moz-available;width:stretch;display:inline-block}:host([orientation=vertical]){width:auto;height:200px}.slider-wrapper{touch-action:none;-webkit-user-select:none;user-select:none;display:flex;position:relative}.slider-wrapper.horizontal{align-items:center;width:-webkit-fill-available;width:-moz-available;width:stretch;height:20px}.slider-wrapper.vertical{justify-content:center;width:20px;height:100%}.slider-anchor{pointer-events:none;position:absolute}.slider-track{border-radius:var(--radius-full);background-color:var(--color-border);pointer-events:none;position:absolute}.slider-wrapper.horizontal .slider-track{width:-webkit-fill-available;width:-moz-available;width:stretch;height:6px}.slider-wrapper.vertical .slider-track{width:6px;height:100%}.slider-fill{background-color:var(--color-identity);border-radius:var(--radius-full);position:absolute}.slider-wrapper.horizontal .slider-fill{top:0;bottom:0}.slider-wrapper.vertical .slider-fill{left:0;right:0}.slider-thumb{appearance:none;pointer-events:none;cursor:pointer;background:0 0;outline:none;width:-webkit-fill-available;width:-moz-available;width:stretch;height:100%;margin:0;padding:0;position:absolute}.slider-wrapper.slider .slider-thumb{pointer-events:all}.slider-thumb::-webkit-slider-thumb{appearance:none;background:var(--color-identity);pointer-events:all;cursor:grab;width:20px;height:20px;box-shadow:var(--shadow-sm);border-radius:50%;transition:transform .15s cubic-bezier(.16,1,.3,1)}.slider-thumb::-moz-range-thumb{background:var(--color-identity);pointer-events:all;cursor:grab;width:20px;height:20px;box-shadow:var(--shadow-sm);border:none;border-radius:50%;transition:transform .15s cubic-bezier(.16,1,.3,1)}@media (hover:hover) and (pointer:fine){.slider-thumb::-webkit-slider-thumb:hover{transform:scale(1.15)}.slider-thumb::-moz-range-thumb:hover{transform:scale(1.15)}}.slider-thumb::-webkit-slider-thumb:active{cursor:grabbing;transform:scale(1.25)}.slider-thumb::-moz-range-thumb:active{cursor:grabbing;transform:scale(1.25)}.slider-thumb:disabled{pointer-events:none;opacity:.5}.slider-thumb.vertical{writing-mode:vertical-lr;direction:rtl}.slider-thumb:focus-visible::-webkit-slider-thumb{outline:2px solid var(--color-identity);outline-offset:3px;box-shadow:0 0 0 4px var(--color-identity-highlight);transform:scale(1.15)}.slider-thumb:focus-visible::-moz-range-thumb{outline:2px solid var(--color-identity);outline-offset:3px;box-shadow:0 0 0 4px var(--color-identity-highlight);transform:scale(1.15)}@media (any-pointer:coarse){.slider-wrapper.horizontal{min-height:44px}.slider-wrapper.vertical{min-width:44px}.slider-thumb::-webkit-slider-thumb{width:28px;height:28px}.slider-thumb::-moz-range-thumb{width:28px;height:28px}}`})))()}var k;function A(){return(A=e((()=>{x(),o(),f(),E(),C(),h(),O(),k=class extends g{constructor(...e){super(...e),this.min=0,this.max=10,this.step=1,this.low=0,this.high=10,this.variant=`slider`,this.orientation=`horizontal`,this.isDraggingLow=!1,this.isDraggingHigh=!1,this.isHoveringLow=!1,this.isHoveringHigh=!1,this.handlePointerDownLow=()=>{this.isDraggingLow=!0;let e=()=>{this.isDraggingLow=!1,window.removeEventListener(`pointerup`,e),window.removeEventListener(`pointercancel`,e)};window.addEventListener(`pointerup`,e),window.addEventListener(`pointercancel`,e)},this.handlePointerDownHigh=()=>{this.isDraggingHigh=!0;let e=()=>{this.isDraggingHigh=!1,window.removeEventListener(`pointerup`,e),window.removeEventListener(`pointercancel`,e)};window.addEventListener(`pointerup`,e),window.addEventListener(`pointercancel`,e)}}static{this.styles=[...g.styles,n(D)]}get fillStyles(){let e=this.orientation===`vertical`,t=e?`bottom`:`left`,n=e?`height`:`width`;if(this.variant===`range`){let e=this.getProcent(this.low),r=this.getProcent(this.high);return S({[t]:`${e}%`,[n]:`${Math.max(0,r-e)}%`})}return S({[t]:`0%`,[n]:`${this.getProcent(this.low)}%`})}willUpdate(e){if(super.willUpdate(e),this.variant===`range`){if(this.low>this.high&&(e.has(`high`)&&!e.has(`low`)?this.low=this.high:this.high=this.low),e.has(`value`)&&!e.has(`low`)&&!e.has(`high`)&&Array.isArray(this.value)){let[e,t]=this.value;e!==void 0&&(this.low=Number(e)),t!==void 0&&(this.high=Number(t))}Array.isArray(this._rangeValue)||(this._rangeValue=[this.low,this.high])}else e.has(`low`)?this.value=this.low:e.has(`value`)&&this.value!==``&&this.value!==void 0&&!Array.isArray(this.value)&&(this.low=Number(this.value))}render(){let e=this.orientation===`vertical`,t=e?`bottom`:`left`,n=this.isDraggingHigh||this.low>=this.max?`6`:`4`,i=this.isDraggingLow||this.low>=this.max?`5`:`3`;return a`
      <div class="slider-wrapper ${this.orientation} ${this.variant}">
        <div
          class="slider-anchor"
          style=${S({position:`absolute`,[t]:`calc(10px + (100% - 20px) * ${this.getProcent(this.low)} / 100)`,[e?`left`:`top`]:`50%`,transform:`translate(-50%, -50%)`,width:`20px`,height:`20px`,pointerEvents:`none`,display:`flex`,alignItems:`center`,justifyContent:`center`})}
        >
          <tooltip-widget
            position=${e?`right`:`top`}
            icon=""
            .open=${this.isDraggingLow||this.isHoveringLow}
            .text=${String(this.low)}
            ><div slot="trigger" style="width: 20px; height: 20px;"></div
          ></tooltip-widget>
        </div>

        ${this.variant===`range`?a`
                <div
                  class="slider-anchor"
                  style=${S({position:`absolute`,[t]:`calc(10px + (100% - 20px) * ${this.getProcent(this.high)} / 100)`,[e?`left`:`top`]:`50%`,transform:`translate(-50%, -50%)`,width:`20px`,height:`20px`,pointerEvents:`none`,display:`flex`,alignItems:`center`,justifyContent:`center`})}
                >
                  <tooltip-widget
                    position=${e?`right`:`top`}
                    icon=""
                    .open=${this.isDraggingHigh||this.isHoveringHigh}
                    .text=${String(this.high)}
                    ><div slot="trigger" style="width: 20px; height: 20px;"></div
                  ></tooltip-widget>
                </div>
              `:r}

        <div class="slider-track">
          <div class="slider-fill" style=${this.fillStyles}></div>
        </div>

        <input
          type="range"
          class="slider-thumb ${this.orientation}"
          style=${S({zIndex:i})}
          min=${this.min}
          max=${this.max}
          step=${this.step}
          orient=${this.orientation}
          .value=${w(String(this.low))}
          ?disabled=${this.disabled}
          @pointerdown=${this.handlePointerDownLow}
          @pointerenter=${()=>this.isHoveringLow=!0}
          @pointerleave=${()=>this.isHoveringLow=!1}
          @input=${this.handleLowInput}
          @change=${this.handleLowChange}
        />

        ${this.variant===`range`?a`
                <input
                  type="range"
                  class="slider-thumb ${this.orientation}"
                  style=${S({zIndex:n})}
                  min=${this.min}
                  max=${this.max}
                  step=${this.step}
                  orient=${this.orientation}
                  .value=${w(String(this.high))}
                  ?disabled=${this.disabled}
                  @pointerdown=${this.handlePointerDownHigh}
                  @pointerenter=${()=>this.isHoveringHigh=!0}
                  @pointerleave=${()=>this.isHoveringHigh=!1}
                  @input=${this.handleHighInput}
                  @change=${this.handleHighChange}
                />
              `:r}
      </div>
    `}handleLowInput(e){let t=e.target,n=Number(t.value),r=this.variant===`range`?Math.min(n,this.high):n;this.low=r,this.variant===`range`?this._rangeValue=[r,this.high]:this.value=this.low,t.value=String(this.low),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))}handleLowChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}handleHighInput(e){let t=e.target,n=Number(t.value),r=Math.max(n,this.low);this.high=r,this._rangeValue=[this.low,this.high],t.value=String(this.high),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))}handleHighChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}getProcent(e){return(e-this.min)/(this.max-this.min)*100}},m([p({type:Number})],k.prototype,`min`,void 0),m([p({type:Number})],k.prototype,`max`,void 0),m([p({type:Number})],k.prototype,`step`,void 0),m([p({type:Number})],k.prototype,`low`,void 0),m([p({type:Number})],k.prototype,`high`,void 0),m([p({reflect:!0})],k.prototype,`variant`,void 0),m([p({reflect:!0})],k.prototype,`orientation`,void 0),m([u()],k.prototype,`isDraggingLow`,void 0),m([u()],k.prototype,`isDraggingHigh`,void 0),m([u()],k.prototype,`isHoveringLow`,void 0),m([u()],k.prototype,`isHoveringHigh`,void 0),k=m([d(`slider-input`)],k)})))()}export{A as t};