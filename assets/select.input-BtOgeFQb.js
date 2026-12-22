import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-2XKLoLGQ.js";import{t as u}from"./query-DOHNhzf6.js";import{n as d}from"./when-WXBWJpxe.js";import{n as f,t as p}from"./base.input-DJEDQcI1.js";import{t as m}from"./button.input-DryMJYHE.js";import{t as h}from"./bottom-sheet.widget-hVJ-Ejkb.js";import{t as g}from"./dropdown-item-D8VPA4wX.js";import{n as _}from"./map-zJDtNh_9.js";import{t as v}from"./text.input-DNT-ZfO1.js";import{t as y}from"./search.bar-By9kIeFu.js";import{t as b}from"./toggle.input-mh0VRgCE.js";var x;function S(){return(S=e((()=>{x=`:host{anchor-scope:--select-anchor;width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:min(160px,100%);display:block}:host([disabled]){pointer-events:none;cursor:not-allowed;opacity:.5}.select-wrapper{width:-webkit-fill-available;width:-moz-available;width:stretch;font-family:inherit;position:relative}.select-button{anchor-name:--select-anchor;box-sizing:border-box;border:1px solid var(--color-border);border-radius:var(--radius-md);height:42px;min-height:42px;padding:0 var(--space-4);font-size:var(--text-sm);font-weight:var(--font-medium);background:var(--color-super-raised-bg,var(--color-raised-bg));cursor:pointer;justify-content:space-between;align-items:center;transition:border-color .2s cubic-bezier(.16,1,.3,1);display:flex}.select-button:focus-within{border-color:var(--color-text-secondary)}@media (hover:hover) and (pointer:fine){.select-button:hover{border-color:var(--color-text-secondary)}}@media (any-pointer:coarse){.select-button{min-height:var(--touch-target-min,48px);height:auto}}.select-button.open{border-color:var(--color-text-secondary);box-shadow:var(--shadow-sm)}:host([embedded]) .select-button{border:none;border-left:1px solid var(--color-border);border-right:1px solid var(--color-border);border-bottom:1px solid var(--color-border);border-radius:0}.select-button:disabled{cursor:not-allowed;opacity:.5}.select-value{white-space:nowrap;text-overflow:ellipsis;min-width:0;color:var(--color-text-default);align-items:center;line-height:1.25;display:inline-flex;overflow:hidden}.select-value.placeholder{color:var(--color-text-secondary)}.select-icon{line-height:1;font-size:var(--text-sm);color:var(--color-text-secondary);justify-content:center;align-items:center;transition:transform .2s cubic-bezier(.16,1,.3,1);display:inline-flex}.select-icon.open{transform:rotate(180deg)}.select-dropdown{top:calc(100% + var(--space-1));z-index:var(--z-dropdown,900);background:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-lg);width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:150px;box-shadow:var(--shadow-xl,0 20px 25px -5px #0000001a, 0 10px 10px -5px #0000000a);flex-direction:column;animation:.15s cubic-bezier(.16,1,.3,1) fadeIn;display:flex;position:absolute;left:0;right:0}@supports (position-anchor:--select-anchor) and (anchor-scope:--select-anchor){.select-dropdown{position-anchor:--select-anchor;top:anchor(bottom);left:anchor(left);width:anchor-size(width);position-try-fallbacks:flip-block, flip-inline, flip-block flip-inline;margin-block-start:var(--space-1);position:fixed;right:auto}}.select-dropdown:not([popover]){width:100%;min-width:0;position:static}.select-search{border-bottom:1px solid var(--color-border)}.select-options{padding:var(--space-1);max-height:240px;margin:0;list-style:none;overflow-y:auto}.select-option-icon{flex-shrink:0;justify-content:center;align-items:center;width:16px;height:16px;display:flex}.select-option .fa-check{color:var(--color-identity);font-size:var(--text-sm)}.select-footer{padding:var(--space-2);border-top:1px solid var(--color-border);justify-content:flex-end;display:flex}@keyframes fadeIn{0%{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}`})))()}var C;function w(){return(w=e((()=>{y(),m(),g(),v(),b(),h(),i(),s(),f(),S(),C=class extends p{constructor(...e){super(...e),this.options=[],this.selected=[],this.renderSearchbar=!0,this.multiple=!0,this.placeholder=`Option wählen`,this.embedded=!0,this.mediaQuery=window.matchMedia(`(width < 30em), (pointer: coarse)`),this.isOpen=!1,this.searchQuery=``,this.useBottomSheet=this.mediaQuery.matches,this.handleMediaChange=e=>{this.useBottomSheet=e.matches}}static{this.styles=[...p.styles,t(x)]}connectedCallback(){super.connectedCallback(),this.mediaQuery.addEventListener(`change`,this.handleMediaChange)}disconnectedCallback(){super.disconnectedCallback(),this.mediaQuery.removeEventListener(`change`,this.handleMediaChange)}render(){let e=this.selected.length;return r`
      <div class="select-wrapper">
        <div
          class="select-button ${this.isOpen?`open`:``}"
          @click=${()=>{this.disabled||(this.isOpen=!this.isOpen)}}
        >
          <div class="select-value ${e===0?`placeholder`:``}">
            ${e===0?this.placeholder:this.multiple&&e>1?`${e} ausgewählt`:this.options.find(e=>e.value===this.selected[0])?.label||this.selected[0]}
          </div>
          <i class="fas fa-chevron-down select-icon ${this.isOpen?`open`:``}"></i>
        </div>

        ${d(this.isOpen,()=>this.useBottomSheet?r`<bottom-sheet-widget
              .open=${this.isOpen}
              title="Optionen auswählen"
              @close=${()=>this.isOpen=!1}
            >
              ${this.renderDropdown(!0)}
            </bottom-sheet-widget>`:this.renderDropdown())}
      </div>
    `}updated(e){super.updated(e),this.dropdownEl?.hasAttribute(`popover`)&&typeof this.dropdownEl.showPopover==`function`&&!this.dropdownEl.matches(`:popover-open`)&&this.dropdownEl.showPopover()}renderDropdown(e=!1){let t=(this.searchQuery||``).toLowerCase(),i=this.options.filter(e=>(e.label||e.value||String(e)||``).toLowerCase().includes(t));return r`
      <div class="select-dropdown" popover=${e?n:`manual`}>
        ${d(this.renderSearchbar,()=>r`
            <div class="select-search">
              <search-bar
                .showResults=${!1}
                @input=${e=>{this.searchQuery=e.detail.query}}
              >
              </search-bar>
            </div>
          `)}

        <div class="select-options dropdown-menu">
          ${_(i,e=>r`
              <dropdown-item
                ?selected=${this.selected.includes(e.value)}
                @click=${()=>this.toggleSelection(e.value)}
              >
                <span class="select-option-icon">
                  ${d(this.multiple,()=>r`<toggle-input
                        variant="checkbox"
                        .checked=${this.selected.includes(e.value)}
                        style="pointer-events: none"
                      ></toggle-input>`,()=>d(this.selected.includes(e.value),()=>r`<i class="fas fa-check"></i>`))}
                </span>
                <span class="option-label">${e.label||e.value||String(e)}</span>
              </dropdown-item>
            `)}
        </div>

        ${d(this.multiple,()=>r`
            <div class="select-footer">
              <button-input
                @click=${e=>{e.stopPropagation(),this.isOpen=!1,this.onSubmit()}}
              >
                Auswahl übernehmen
              </button-input>
            </div>
          `)}
      </div>
    `}toggleSelection(e){this.multiple?this.selected=this.selected.includes(e)?this.selected.filter(t=>t!==e):[...this.selected,e]:(this.selected=[e],this.isOpen=!1,this.onSubmit())}onSubmit(){this.dispatchEvent(new CustomEvent(`change`,{detail:[...this.selected],bubbles:!0,composed:!0}))}},l([c({type:Array})],C.prototype,`options`,void 0),l([c({type:Array})],C.prototype,`selected`,void 0),l([c({type:Boolean})],C.prototype,`renderSearchbar`,void 0),l([c({type:Boolean})],C.prototype,`multiple`,void 0),l([c({type:String})],C.prototype,`placeholder`,void 0),l([c({type:Boolean,reflect:!0,converter:{fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null}})],C.prototype,`embedded`,void 0),l([a()],C.prototype,`isOpen`,void 0),l([a()],C.prototype,`searchQuery`,void 0),l([a()],C.prototype,`useBottomSheet`,void 0),l([u(`.select-dropdown`)],C.prototype,`dropdownEl`,void 0),C=l([o(`selection-input`)],C)})))()}export{w as t};