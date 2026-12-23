import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{a as i,l as a,r as o,s,t as c}from"./decorate-DLFAxk7x.js";import{t as l}from"./query-DOHNhzf6.js";import{n as u}from"./when-WXBWJpxe.js";import{n as d,t as f}from"./base.input-Cw6n85jY.js";import{t as p}from"./bottom-sheet.widget-C7T84xJV.js";import{t as m}from"./dropdown-item-DJNbIBLC.js";import{n as h}from"./map-zJDtNh_9.js";import{n as g,t as _}from"./class-map-Cs4I5aWJ.js";var v;function y(){return(y=e((()=>{v=`:host{anchor-scope:--dropdown-anchor;width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:min(160px,100%);display:block}:host([disabled]){pointer-events:none;cursor:not-allowed;opacity:.5}:host([disabled]) .dropdown-button{opacity:1}.dropdown-container{width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:min(160px,100%);color:var(--color-text-default);-webkit-user-select:none;user-select:none;flex-direction:column;display:flex;position:relative}.dropdown-button{--button-border-radius:var(--radius-md);anchor-name:--dropdown-anchor;border-radius:var(--radius-md);width:-webkit-fill-available;width:-moz-available;width:stretch;height:42px;min-height:42px}.dropdown-button::part(button){border-radius:var(--radius-md);padding:0 var(--space-4);box-sizing:border-box;border:1px solid var(--color-border);background:var(--color-super-raised-bg,var(--color-raised-bg));justify-content:space-between;align-items:center;width:-webkit-fill-available;width:-moz-available;width:stretch;height:42px;min-height:42px;transition:border-color .2s cubic-bezier(.16,1,.3,1);display:flex}.dropdown-button:focus-within::part(button){border-color:var(--color-text-secondary)}@media (hover:hover) and (pointer:fine){.dropdown-button:hover::part(button){border-color:var(--color-text-secondary)}}@media (any-pointer:coarse){.dropdown-button,.dropdown-button::part(button){min-height:var(--touch-target-min,48px);height:auto}}:host([embedded]) .dropdown-button{--button-border-radius:0;border-radius:0}:host([embedded]) .dropdown-button::part(button){border:none;border-radius:0}.dropdown-button-label{min-width:0;line-height:1.25;font-size:var(--text-sm);font-weight:var(--font-medium);color:var(--color-text-default);white-space:nowrap;text-overflow:ellipsis;align-items:center;display:inline-flex;overflow:hidden}.dropdown-button-label.open{color:var(--color-text-primary)}.dropdown-button-icon{justify-content:center;align-items:center;line-height:1;transition:transform .2s cubic-bezier(.16,1,.3,1);display:inline-flex}.dropdown-button-icon.open{transform:rotate(0)}.dropdown-button-icon:not(.open){transform:rotate(180deg)}.dropdown-menu{background:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-lg);max-height:250px;box-shadow:var(--shadow-xl,0 20px 25px -5px #0000001a, 0 10px 10px -5px #0000000a);inset:unset;top:calc(100% + var(--space-1));z-index:var(--z-dropdown,900);margin:0;padding:0;list-style:none;position:absolute;left:0;right:0;overflow:hidden auto}@supports (position-anchor:--dropdown-anchor) and (anchor-scope:--dropdown-anchor){.dropdown-menu{position-anchor:--dropdown-anchor;top:anchor(bottom);left:anchor(left);min-width:anchor-size(width);position-try-fallbacks:flip-block, flip-inline, flip-block flip-inline;margin-block-start:var(--space-1);position:fixed;right:auto}}.mobile-dropdown-list{flex-direction:column;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}`})))()}var b;function x(){return(x=e((()=>{m(),p(),r(),o(),_(),d(),y(),b=class extends f{constructor(...e){super(...e),this.label=``,this.items=[],this.embedded=!0,this.mediaQuery=window.matchMedia(`(width < 30em), (pointer: coarse)`),this.isOpen=!1,this.isMobileView=this.mediaQuery.matches,this.searchString=``,this.activeIndex=-1,this.handleMediaChange=e=>{this.isMobileView=e.matches},this.toggleDropdown=e=>{e.stopPropagation(),!this.disabled&&(this.isOpen?this.closeDropdown():(this.openDropdown(),this.updateComplete.then(()=>{this.focusCurrentOrSelectedItem()})))},this.closeDropdown=()=>{if(this.isOpen){if(this.menuEl)try{this.menuEl.hidePopover()}catch{}this.isOpen=!1,this.activeIndex=-1,this.searchString=``,window.clearTimeout(this.searchTimeout)}},this.handleKeyDown=e=>{if(!this.disabled){if(!this.isOpen){if(e.key===`ArrowDown`||e.key===`Enter`||e.key===` `){e.preventDefault(),this.openDropdown(),this.updateComplete.then(()=>{this.focusCurrentOrSelectedItem()});return}if(e.key.length===1&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault(),this.openDropdown(),this.updateComplete.then(()=>{this.performTypeAhead(e.key)});return}}else if(e.key===`Escape`||e.key===`Tab`)this.closeDropdown();else if(e.key===`Enter`){e.preventDefault();let t=this.activeIndex>=0?this.items[this.activeIndex]:void 0;t&&this.onClick(t.id)}else if(e.key===` `){if(e.preventDefault(),this.searchString.length>0)this.performTypeAhead(e.key);else{let e=this.activeIndex>=0?this.items[this.activeIndex]:void 0;e&&this.onClick(e.id)}}else e.key===`ArrowDown`?(e.preventDefault(),this.navigateItems(1)):e.key===`ArrowUp`?(e.preventDefault(),this.navigateItems(-1)):e.key.length===1&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(e.preventDefault(),this.performTypeAhead(e.key))}}}static{this.styles=[...f.styles,t(v)]}connectedCallback(){super.connectedCallback(),this.mediaQuery.addEventListener(`change`,this.handleMediaChange),document.addEventListener(`click`,this.closeDropdown),this.addEventListener(`keydown`,this.handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.mediaQuery.removeEventListener(`change`,this.handleMediaChange),document.removeEventListener(`click`,this.closeDropdown),this.removeEventListener(`keydown`,this.handleKeyDown),window.clearTimeout(this.searchTimeout)}render(){let e=this.items.find(e=>e.id===this.value),t=e?e.name:this.label;return n`
      <div class="dropdown-container">
        <button-input
          appearance="secondary"
          variant="outline"
          ?disabled=${this.disabled}
          @click=${this.toggleDropdown}
          class="dropdown-button"
        >
          <span
            class=${g({"dropdown-button-label":!0,open:this.isOpen})}
          >
            ${t}
          </span>

          <i class="fa-solid fa-caret-up dropdown-button-icon ${this.isOpen?`open`:``}"></i>
        </button-input>

        ${u(this.isOpen&&!this.isMobileView,()=>n`
            <ul popover="manual" class="dropdown-menu" @click=${e=>e.stopPropagation()}>
              ${h(this.items,e=>n`
                  <dropdown-item
                    tabindex="-1"
                    @click=${()=>this.onClick(e.id)}
                    ?selected=${e.id===this.value}
                  >
                    ${e.name}
                  </dropdown-item>
                `)}
            </ul>
          `)}
        ${u(this.isOpen&&this.isMobileView,()=>n`
            <bottom-sheet-widget
              .open=${this.isOpen}
              .title=${this.label||`Optionen auswählen`}
              @close=${this.closeDropdown}
            >
              <div class="mobile-dropdown-list">
                ${h(this.items,e=>n`
                    <dropdown-item
                      tabindex="-1"
                      @click=${()=>this.onClick(e.id)}
                      ?selected=${e.id===this.value}
                    >
                      ${e.name}
                    </dropdown-item>
                  `)}
              </div>
            </bottom-sheet-widget>
          `)}
      </div>
    `}updated(e){super.updated(e),(e.has(`isOpen`)||e.has(`isMobileView`))&&this.isOpen&&!this.isMobileView&&this.menuEl&&typeof this.menuEl.showPopover==`function`&&!this.menuEl.matches(`:popover-open`)&&this.menuEl.showPopover()}openDropdown(){this.disabled||this.isOpen||(this.isOpen=!0)}onClick(e){this.value=e,this.closeDropdown(),this.dispatchEvent(new CustomEvent(`selected`,{detail:{value:e},bubbles:!0,composed:!0}))}performTypeAhead(e){window.clearTimeout(this.searchTimeout),this.searchString+=e.toLocaleLowerCase(),this.searchTimeout=window.setTimeout(()=>{this.searchString=``},700);let t=this.searchString,n=this.items;if(n.length===0)return;let r=Array.from(this.renderRoot.querySelectorAll(`dropdown-item`));if(r.length===0)return;let i=t.length>1&&t.split(``).every(e=>e===t[0]),a=-1;if(i&&t[0]){let e=t[0],r=this.activeIndex>=0?(this.activeIndex+1)%n.length:0;for(let t=0;t<n.length;t++){let i=(r+t)%n.length,o=n[i];if(o&&o.name.toLocaleLowerCase().startsWith(e)){a=i;break}}}else a=n.findIndex(e=>e.name.toLocaleLowerCase().startsWith(t)),a===-1&&(a=n.findIndex(e=>e.name.toLocaleLowerCase().includes(t)));let o=a>=0?r[a]:void 0;a>=0&&o&&(this.activeIndex=a,this.focusItemElement(o))}navigateItems(e){let t=Array.from(this.renderRoot.querySelectorAll(`dropdown-item`));if(t.length===0)return;let n=this.activeIndex+e;this.activeIndex===-1?n=e>0?0:t.length-1:n<0?n=t.length-1:n>=t.length&&(n=0);let r=t[n];r&&(this.activeIndex=n,this.focusItemElement(r))}focusCurrentOrSelectedItem(){let e=Array.from(this.renderRoot.querySelectorAll(`dropdown-item`));if(e.length===0)return;let t=this.items.findIndex(e=>e.id===this.value),n=t>=0?t:0,r=e[n];r&&(this.activeIndex=n,this.focusItemElement(r))}focusItemElement(e){e.tabIndex=-1,e.focus(),e.scrollIntoView({block:`nearest`,inline:`nearest`})}},c([s({type:String})],b.prototype,`label`,void 0),c([s({type:Array})],b.prototype,`items`,void 0),c([s({type:Boolean,reflect:!0,converter:{fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null}})],b.prototype,`embedded`,void 0),c([i()],b.prototype,`isOpen`,void 0),c([i()],b.prototype,`isMobileView`,void 0),c([l(`.dropdown-menu`)],b.prototype,`menuEl`,void 0),b=c([a(`dropdown-input`)],b)})))()}export{x as t};