import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-CU8-gcmF.js";import{t as u}from"./query-DOHNhzf6.js";import{n as d}from"./map-zJDtNh_9.js";var f;function p(){return(p=e((()=>{f=`:host{width:-webkit-fill-available;width:-moz-available;width:stretch;display:block}.code-container{cursor:text;justify-content:center;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex;position:relative}.hidden-input{opacity:0;cursor:text;z-index:10;width:-webkit-fill-available;width:-moz-available;width:stretch;height:100%;position:absolute;inset:0}@media (pointer:coarse){.hidden-input{font-size:max(16px,1em)}}.fake-slots-container{gap:var(--space-2);pointer-events:none;justify-content:center;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}.code-box{aspect-ratio:3/4;min-width:0;max-width:48px;height:auto;font-size:var(--text-base);font-weight:var(--font-medium);text-align:center;border:1px solid var(--color-border);border-radius:var(--radius-md);background-color:var(--color-bg);color:var(--color-text-primary);text-transform:uppercase;flex:1;justify-content:center;align-items:center;display:flex;position:relative;overflow:hidden}.code-box.active{border-color:var(--color-button-bg);background-color:var(--color-focus);transform:translateY(-1px)}.code-box.selected{border-color:var(--color-identity)}.code-box.error{border-color:var(--color-error)}.code-box.success{border-color:var(--color-success)}.code-box[disabled]{opacity:.5;background-color:var(--color-bg)}.caret{background-color:var(--color-identity);width:2px;height:24px;animation:1s step-end infinite blink;position:absolute}.caret-end{right:12px}@keyframes blink{0%,to{opacity:1}50%{opacity:0}}`})))()}var m;function h(){return(h=e((()=>{i(),s(),p(),m=class extends n{constructor(...e){super(...e),this.length=6,this.disabled=!1,this.value=``,this.mode=`alphanumeric`,this.status=`idle`,this._isFocused=!1,this._selectionStart=0,this._selectionEnd=0}static{this.styles=[t(f)]}render(){return r`
      <div class="code-container" @click=${this.focusInput}>
        <input
          class="hidden-input"
          type="text"
          autocomplete="one-time-code"
          inputmode="${this.mode===`numeric`?`numeric`:`text`}"
          maxlength="${this.length}"
          .value="${this.value}"
          ?disabled="${this.disabled}"
          @input="${this.handleInput}"
          @focus="${this.handleFocus}"
          @blur="${this.handleBlur}"
          @select="${this.handleSelect}"
          @keyup="${this.handleSelect}"
          @mouseup="${this.handleSelect}"
        />

        <div class="fake-slots-container">
          ${d(Array.from({length:this.length}),(e,t)=>this.renderSlot(t))}
        </div>
      </div>
    `}renderSlot(e){let t=this.value[e]||``,n=this._isFocused&&this._selectionStart===this._selectionEnd&&this._selectionStart===e,i=this._isFocused&&e>=this._selectionStart&&e<this._selectionEnd,a=this._isFocused&&this._selectionStart===this.length&&e===this.length-1,o=`code-box`;return i&&(o+=` selected`),(n||a)&&(o+=` active`),this.status===`error`&&(o+=` error`),this.status===`success`&&(o+=` success`),r`
      <div class="${o}">
        ${t} ${n?r`<div class="caret"></div>`:``}
        ${a?r`<div class="caret caret-end"></div>`:``}
      </div>
    `}focusInput(){this.inputElement?.focus()}handleFocus(){this._isFocused=!0,this.updateSelection()}handleBlur(){this._isFocused=!1}handleSelect(){this.updateSelection()}updateSelection(){this.inputElement&&(this._selectionStart=this.inputElement.selectionStart||0,this._selectionEnd=this.inputElement.selectionEnd||0)}handleInput(e){let t=e.target,n=t.value;(this.mode===`numeric`?/^[0-9]*$/:/^[a-zA-Z0-9]*$/).test(n)||(n=n.replace(this.mode===`numeric`?/[^0-9]/g:/[^a-zA-Z0-9]/g,``)),n=n.toUpperCase().slice(0,this.length),t.value=n,this.value=n,this.status!==`idle`&&(this.status=`idle`),this.updateSelection(),this.dispatchChange()}dispatchChange(){this.dispatchEvent(new CustomEvent(`value-changed`,{detail:{value:this.value,valid:this.value.length===this.length},bubbles:!0,composed:!0}))}},l([c({type:Number})],m.prototype,`length`,void 0),l([c({type:Boolean})],m.prototype,`disabled`,void 0),l([c({type:String})],m.prototype,`value`,void 0),l([c({type:String})],m.prototype,`mode`,void 0),l([c({type:String,reflect:!0})],m.prototype,`status`,void 0),l([a()],m.prototype,`_isFocused`,void 0),l([a()],m.prototype,`_selectionStart`,void 0),l([a()],m.prototype,`_selectionEnd`,void 0),l([u(`.hidden-input`)],m.prototype,`inputElement`,void 0),m=l([o(`otp-input`)],m)})))()}export{h as t};