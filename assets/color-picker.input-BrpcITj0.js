import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{a as i,l as a,r as o,s,t as c}from"./decorate-BAP5eQo5.js";import{t as l}from"./query-DOHNhzf6.js";import{n as u,t as d}from"./base.input-xwWy_7x3.js";var f;function p(){return(p=e((()=>{f=`:host{width:-webkit-fill-available;width:-moz-available;width:stretch;display:block}.color-picker-container{gap:var(--space-2);margin-bottom:var(--space-4);flex-direction:column;display:flex}.color-label{font-size:var(--text-sm);font-weight:var(--font-semibold);color:var(--color-text-primary);text-transform:capitalize}.color-input-row{gap:var(--space-4);align-items:center;display:flex}.preview-wrapper{border-radius:var(--radius-md);border:2px solid var(--color-border);flex-shrink:0;width:48px;height:48px;position:relative;overflow:hidden}@media (hover:hover) and (pointer:fine){.preview-wrapper:hover{border-color:var(--color-text-secondary)}}.preview-wrapper:active{transform:scale(.98)}.color-preview{pointer-events:none;width:-webkit-fill-available;width:-moz-available;width:stretch;height:100%}input[type=color]{opacity:0;cursor:pointer;width:-webkit-fill-available;width:-moz-available;width:stretch;height:100%;position:absolute;top:0;left:0}.text-input-group{background-color:var(--color-raised-bg);border:1px solid var(--color-divider);border-radius:var(--radius-md);flex:1;align-items:center;min-width:0;height:48px;display:flex}.text-input-group:focus-within{border-color:var(--color-text-secondary)}.hash-prefix{padding-left:var(--space-3);color:var(--color-text-secondary);font-weight:var(--font-semibold);font-size:var(--text-sm);-webkit-user-select:none;user-select:none}input[type=text]{min-width:0;height:100%;padding:0 var(--space-2);color:var(--color-text-primary);font-size:var(--text-sm);text-transform:uppercase;background:0 0;border:none;flex:1;font-family:monospace}@media (pointer:coarse){input[type=text]{font-size:max(16px,1em)}}input[type=text]:focus{outline:2px solid #0000}.copy-button{height:100%;padding:0 var(--space-3);border:none;border-left:1px solid var(--color-divider);color:var(--color-text-secondary);font-size:var(--text-sm);cursor:pointer;background-color:#0000;justify-content:center;align-items:center;display:flex}@media (hover:hover) and (pointer:fine){.copy-button:hover{background-color:var(--color-button-bg);color:var(--color-text-primary)}}.copy-button.copied{background-color:var(--color-success);color:#fff;border-left-color:var(--color-success)}`})))()}var m;function h(){return(h=e((()=>{r(),o(),u(),p(),m=class extends d{constructor(...e){super(...e),this.name=``,this.localValue=``,this.isCopied=!1}static{this.styles=[...d.styles,t(f)]}connectedCallback(){super.connectedCallback(),this.localValue=String(this.value)}render(){let e=this.localValue.replace(`#`,``);return n`
      <div class="color-picker-container">
        <label class="color-label">${this.name}</label>

        <div class="color-input-row">
          <div class="preview-wrapper" title="Farbe auswählen">
            <div class="color-preview" style="background-color: ${this.localValue}"></div>
            <input
              type="color"
              .value=${this.localValue}
              @input=${this.handleLiveInput}
              @change=${this.handleFinalChange}
            />
          </div>

          <div class="text-input-group">
            <span class="hash-prefix">#</span>
            <input
              type="text"
              .value=${e}
              @input=${this.handleTextInput}
              @change=${this.handleFinalChange}
              placeholder="RRGGBB"
              maxlength="6"
              spellcheck="false"
            />
            <button-input
              variant="ghost"
              size="icon"
              @click=${()=>navigator.clipboard.writeText(this.localValue)}
              title=${this.isCopied?`Kopiert`:`In Zwischenablage kopieren`}
            >
              <i class="${this.isCopied?`fa-regular fa-check`:`fa-solid fa-copy`}"></i>
            </button-input>
          </div>
        </div>
      </div>
    `}handleLiveInput(e){let t=e.target;this.localValue=t.value,this.emit(!1)}handleTextInput(e){let t=e.target;/^[0-9A-Fa-f]{0,6}$/.test(t.value)?(this.localValue=`#${t.value}`,this.validationInput.setCustomValidity(``)):this.validationInput.setCustomValidity(`Gib 6 Hex-Zeichen ein, z. B. 26523F.`),this.emit(!1)}handleFinalChange(){this.emit(!0)}emit(e){this.dispatchEvent(new CustomEvent(`color-changed`,{detail:{name:this.name,value:this.localValue,isFinal:e},bubbles:!0,composed:!0}))}},c([s({type:String})],m.prototype,`name`,void 0),c([i()],m.prototype,`localValue`,void 0),c([i()],m.prototype,`isCopied`,void 0),c([l(`input[type='text']`)],m.prototype,`validationInput`,void 0),m=c([a(`color-picker-input`)],m)})))()}export{h as t};