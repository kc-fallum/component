import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-D65bOL3R.js";import{t as u}from"./query-DOHNhzf6.js";import{r as d,t as f}from"./shared.styles-g9qs7uF6.js";import{n as p}from"./when-WXBWJpxe.js";import{n as m,t as h}from"./base.input-p0ExcuFw.js";import{t as g}from"./button.input-DP91cwI6.js";import{t as _}from"./bottom-sheet.widget-BWETKPVh.js";import{n as v}from"./map-zJDtNh_9.js";import{t as y}from"./dropdown-item-ByXCGq4C.js";import{t as b}from"./text.input-DJZusaML.js";import{t as x}from"./search.bar-Dwjkniy1.js";import{t as S}from"./toggle.input-Zd1CHErc.js";var C;function w(){return(w=e((()=>{C=`:host{anchor-scope:--select-anchor;width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:min(160px,100%);display:block}.select-wrapper{width:-webkit-fill-available;width:-moz-available;width:stretch;font-family:inherit;position:relative}.select-button{anchor-name:--select-anchor;box-sizing:border-box;border:1px solid var(--color-border);border-radius:var(--radius-md);height:42px;min-height:42px;padding:0 var(--space-4);font-size:var(--text-sm);font-weight:var(--font-medium);background:var(--color-super-raised-bg,var(--color-raised-bg));cursor:pointer;justify-content:space-between;align-items:center;transition:border-color .2s cubic-bezier(.16,1,.3,1);display:flex}.select-button:focus-within{border-color:var(--color-text-secondary)}@media (hover:hover) and (pointer:fine){.select-button:hover{border-color:var(--color-text-secondary)}}@media (any-pointer:coarse){.select-button{min-height:var(--touch-target-min,48px);height:auto}}.select-button.open{border-color:var(--color-text-secondary);box-shadow:var(--shadow-sm)}:host([embedded]) .select-button{border:1px solid var(--color-border);border-top:none;border-radius:0}.select-button:disabled{cursor:not-allowed;opacity:.5}.select-value{white-space:nowrap;text-overflow:ellipsis;min-width:0;color:var(--color-text-default);align-items:center;line-height:1.25;display:inline-flex;overflow:hidden}.select-value.placeholder{color:var(--color-text-secondary)}.select-icon{line-height:1;font-size:var(--text-sm);color:var(--color-text-secondary);justify-content:center;align-items:center;transition:transform .2s cubic-bezier(.16,1,.3,1);display:inline-flex}.select-icon.open{transform:rotate(180deg)}.select-dropdown{top:calc(100% + var(--space-1));z-index:var(--z-dropdown,900);background:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-lg);width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:150px;box-shadow:var(--shadow-xl,0 20px 25px -5px #0000001a, 0 10px 10px -5px #0000000a);flex-direction:column;animation:.15s cubic-bezier(.16,1,.3,1) fadeIn;display:flex;position:absolute;left:0;right:0}@supports (position-anchor:--select-anchor) and (anchor-scope:--select-anchor){.select-dropdown{position-anchor:--select-anchor;top:anchor(bottom);left:anchor(left);width:anchor-size(width);position-try-fallbacks:flip-block, flip-inline, flip-block flip-inline;margin-block-start:var(--space-1);position:fixed;right:auto}}.select-dropdown:not([popover]){box-sizing:border-box;width:100%;min-width:0;box-shadow:none;background:0 0;border:none;outline:none;position:static}.select-dropdown:not([popover]) .select-search{padding:0 0 var(--space-3) 0}.select-dropdown:not([popover]) .select-options{max-height:none;padding:0;overflow-y:visible}.select-dropdown:not([popover]) dropdown-item{--dropdown-item-padding-inline:0}.select-mobile-footer,.select-mobile-footer button-input{width:100%}.select-dropdown:focus,.select-dropdown:focus-within{outline:none}.select-search{border-bottom:1px solid var(--color-border)}.select-options{padding:var(--space-1);box-sizing:border-box;max-height:240px;margin:0;list-style:none;overflow:hidden auto}.select-option-icon{width:var(--space-6);height:var(--space-6);flex-shrink:0;justify-content:center;align-items:center;display:flex}.select-option-icon toggle-input{--toggle-touch-size:var(--space-6);justify-content:center;align-items:center;display:inline-flex}.select-option-content{flex-direction:column;flex:1;align-items:flex-start;gap:2px;min-width:0;display:flex}.option-label{font-size:var(--text-sm);color:var(--color-text-primary);text-overflow:ellipsis;white-space:nowrap;max-width:100%;line-height:1.3;overflow:hidden}.option-description{font-size:var(--text-xs);color:var(--color-text-secondary);text-overflow:ellipsis;white-space:nowrap;max-width:100%;line-height:1.25;overflow:hidden}.select-option .fa-check{color:var(--color-identity);font-size:var(--text-sm)}.select-footer{padding:var(--space-2);border-top:1px solid var(--color-border);justify-content:flex-end;align-items:center;gap:var(--space-2);flex-wrap:wrap;display:flex}@keyframes fadeIn{0%{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}`})))()}var T;function E(){return(E=e((()=>{x(),g(),y(),b(),S(),_(),i(),s(),d(),m(),w(),T=class extends h{constructor(...e){super(...e),this.options=[],this.selected=[],this.renderSearchbar=!0,this.multiple=!0,this.placeholder=`Option wählen`,this.embedded=!0,this.mediaQuery=window.matchMedia(`(width < 30em), (pointer: coarse)`),this.isOpen=!1,this.searchQuery=``,this.useBottomSheet=this.mediaQuery.matches,this.handleOutsideClick=e=>{this.isOpen&&!this.useBottomSheet&&!e.composedPath().includes(this)&&(this.isOpen=!1)},this.handleMediaChange=e=>{this.useBottomSheet=e.matches}}static{this.styles=[...h.styles,f,t(C)]}connectedCallback(){super.connectedCallback(),this.mediaQuery.addEventListener(`change`,this.handleMediaChange),document.addEventListener(`click`,this.handleOutsideClick)}disconnectedCallback(){super.disconnectedCallback(),this.mediaQuery.removeEventListener(`change`,this.handleMediaChange),document.removeEventListener(`click`,this.handleOutsideClick)}render(){let e=this.selected.length;return r`
      <div class="select-wrapper">
        <div
          class="select-button ${this.isOpen?`open`:``}"
          @click=${()=>{this.disabled||(this.isOpen=!this.isOpen)}}
        >
          <div class="select-value ${e===0?`placeholder`:``}">${this.getDisplayValue()}</div>
          <i class="fas fa-chevron-down select-icon ${this.isOpen?`open`:``}"></i>
        </div>

        ${p(this.useBottomSheet,()=>r`
            <bottom-sheet-widget .open=${this.isOpen} title="Optionen auswählen" @close=${()=>this.isOpen=!1}>
              ${p(this.isOpen,()=>this.renderDropdown(!0))}
              ${p(this.isOpen&&this.multiple,()=>r`
                  <div slot="footer" class="select-mobile-footer">
                    <button-input
                      type="button"
                      appearance="primary"
                      variant="full"
                      data-id="select-submit-btn"
                      @click=${e=>{e.stopPropagation(),this.isOpen=!1,this.onSubmit()}}
                    >
                      Auswahl übernehmen
                    </button-input>
                  </div>
                `)}
            </bottom-sheet-widget>
          `,()=>p(this.isOpen,()=>this.renderDropdown(!1)))}
      </div>
    `}updated(e){super.updated(e),this.dropdownEl?.hasAttribute(`popover`)&&typeof this.dropdownEl.showPopover==`function`&&!this.dropdownEl.matches(`:popover-open`)&&this.dropdownEl.showPopover()}getDisplayValue(){let e=this.selected.length;return e===0?this.placeholder:this.multiple&&e>1?`${e} ausgewählt`:this.options.find(e=>e.value===this.selected[0])?.label||this.selected[0]||this.placeholder}renderDropdown(e=!1){let t=(this.searchQuery||``).toLowerCase(),i=this.options.filter(e=>{let n=e.label||e.value,r=e.description||``;return n.toLowerCase().includes(t)||r.toLowerCase().includes(t)});return r`
      <div class="select-dropdown" popover=${e?n:`manual`}>
        ${p(this.renderSearchbar,()=>r`
            <div class="select-search">
              <slot name="search">
                <search-bar
                  .showResults=${!1}
                  @input=${e=>{this.searchQuery=e.detail.query}}
                ></search-bar>
              </slot>
            </div>
          `)}

        <div class="select-options dropdown-menu">
          ${v(i,e=>r`
              <dropdown-item
                ?selected=${this.selected.includes(e.value)}
                @click=${()=>this.toggleSelection(e.value)}
              >
                <span class="select-option-icon">
                  ${p(this.multiple,()=>r`<toggle-input
                        variant="checkbox"
                        .checked=${this.selected.includes(e.value)}
                        style="pointer-events: none"
                      ></toggle-input>`,()=>p(this.selected.includes(e.value),()=>r`<i class="fas fa-check"></i>`))}
                </span>
                <span class="select-option-content">
                  <span class="option-label">${e.label||e.value}</span>
                  ${p(e.description,()=>r`<span class="option-description">${e.description}</span>`)}
                </span>
              </dropdown-item>
            `)}
        </div>

        ${p(!e&&this.multiple,()=>r`
            <div class="select-footer">
              <button-input
                type="button"
                size="small"
                data-id="select-submit-btn"
                @click=${e=>{e.stopPropagation(),this.isOpen=!1,this.onSubmit()}}
              >
                Auswahl übernehmen
              </button-input>
            </div>
          `)}
      </div>
    `}toggleSelection(e){this.multiple?(this.selected=this.selected.includes(e)?this.selected.filter(t=>t!==e):[...this.selected,e],this.dispatchEvent(new CustomEvent(`selection-change`,{detail:[...this.selected],bubbles:!0,composed:!0}))):(this.selected=[e],this.isOpen=!1,this.onSubmit())}onSubmit(){this.dispatchEvent(new CustomEvent(`change`,{detail:[...this.selected],bubbles:!0,composed:!0}))}},l([c({type:Array})],T.prototype,`options`,void 0),l([c({type:Array})],T.prototype,`selected`,void 0),l([c({type:Boolean})],T.prototype,`renderSearchbar`,void 0),l([c({type:Boolean})],T.prototype,`multiple`,void 0),l([c({type:String})],T.prototype,`placeholder`,void 0),l([c({type:Boolean,reflect:!0,converter:{fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null}})],T.prototype,`embedded`,void 0),l([a()],T.prototype,`isOpen`,void 0),l([a()],T.prototype,`searchQuery`,void 0),l([a()],T.prototype,`useBottomSheet`,void 0),l([u(`.select-dropdown`)],T.prototype,`dropdownEl`,void 0),T=l([o(`selection-input`)],T)})))()}export{E as t};