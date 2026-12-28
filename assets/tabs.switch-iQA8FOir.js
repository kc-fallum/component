import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{a as i,l as a,r as o,s,t as c}from"./decorate-cs3atIWV.js";import{n as l,t as u}from"./base.widget-DSGq0O7b.js";import{n as d,t as f}from"./repeat-51KfWUT1.js";var p;function m(){return(m=e((()=>{p=`:host([disabled]),.tabs-widget[disabled]{cursor:not-allowed;pointer-events:none!important}.tabs-widget{flex-direction:column;min-width:0;height:100%;display:flex}.tabs-header{align-items:center;display:flex}.tabs-content{flex:1;min-width:0}.tab-content{height:100%}.tabs-widget[variant=header] .tabs-header{background-color:var(--color-raised-bg);border-radius:0}.tabs-widget[variant=header] button-input{--button-border-radius:0;border-radius:0;flex:1;min-width:0;display:block}.tabs-widget[variant=header] button-input::part(button){font-weight:var(--font-medium);border-radius:0;flex-direction:column;display:flex;overflow:hidden}.tabs-widget[variant=header] button-input h1{font-size:var(--text-xl);color:var(--color-text-default);text-overflow:ellipsis;width:-webkit-fill-available;width:-moz-available;width:stretch;margin:0;overflow:hidden}.tabs-widget[variant=header] button-input p{color:var(--color-text-secondary);font-size:var(--text-sm);text-overflow:ellipsis;width:-webkit-fill-available;width:-moz-available;width:stretch;margin:0;overflow:hidden}.tabs-widget[variant=container] .tabs-header{background-color:var(--color-raised-bg);padding:var(--space-2);gap:var(--space-1);scrollbar-width:none;-webkit-overflow-scrolling:touch;overflow-x:auto}.tabs-widget[variant=container] .tabs-header::-webkit-scrollbar{display:none}.tabs-widget[variant=container] button-input{--button-border-radius:calc(var(--radius-lg) - var(--space-1));flex:1;display:block}.tabs-widget[variant=container] button-input::part(button){height:auto;min-height:40px;padding:var(--space-3) var(--space-2)}.tabs-widget[variant=bar] .tabs-header{gap:var(--space-6);margin-bottom:var(--space-6);scrollbar-width:none;min-width:0;max-width:100%;overflow-x:auto}.tabs-widget[variant=bar] .tabs-header::-webkit-scrollbar{display:none}.tabs-widget[variant=bar] button-input{flex:none;display:block}.tabs-widget[variant=bar] button-input::part(button){padding:var(--space-3) 0;font-weight:var(--font-medium);font-size:var(--font-size-lg)}.tabs-widget[variant=bar] button-input::part(button):after{width:-webkit-fill-available;width:-moz-available;width:stretch;bottom:-2px}@media (any-pointer:coarse){.tabs-header button-input::part(button){min-height:44px}}`})))()}var h;function g(){return(g=e((()=>{r(),o(),f(),l(),m(),h=class extends u{constructor(...e){super(...e),this.variant=`header`,this.tabs=[],this.disabled=!1,this.activeIndex=0,this.handleKeydown=e=>{if(this.disabled||!this.tabs.length)return;let t=-1;e.key===`ArrowRight`||e.key===`ArrowDown`?(e.preventDefault(),t=(this.activeIndex+1)%this.tabs.length):e.key===`ArrowLeft`||e.key===`ArrowUp`?(e.preventDefault(),t=(this.activeIndex-1+this.tabs.length)%this.tabs.length):e.key===`Home`?(e.preventDefault(),t=0):e.key===`End`&&(e.preventDefault(),t=this.tabs.length-1),t>=0&&t!==this.activeIndex&&(this.onClick(t),this.updateComplete.then(()=>{(this.shadowRoot?.querySelectorAll(`button-input[role='tab']`)?.[t])?.focus()}))},this.handleLocationChange=()=>{this.queryParam&&this.syncFromQuery(!0)}}static{this.styles=[...u.styles,t(p)]}connectedCallback(){super.connectedCallback(),window.addEventListener(`popstate`,this.handleLocationChange),window.addEventListener(`router-navigate`,this.handleLocationChange)}disconnectedCallback(){window.removeEventListener(`popstate`,this.handleLocationChange),window.removeEventListener(`router-navigate`,this.handleLocationChange),super.disconnectedCallback()}willUpdate(e){if(super.willUpdate(e),!(this.queryParam&&(e.has(`queryParam`)||e.has(`tabs`))&&this.syncFromQuery(!1))&&(e.has(`activeTab`)||e.has(`tabs`))&&this.activeTab!==void 0){let e=this.tabs.findIndex(e=>String(e.id)===String(this.activeTab));e!==-1&&this.activeIndex!==e&&(this.activeIndex=e)}}render(){return n`
      <style>
        /* Sichert ab, dass hidden respektiert wird und das aktive Panel den Raum füllt */
        .tab-content[hidden] {
          display: none !important;
        }
        .tab-content:not([hidden]) {
          display: flex;
          flex-direction: column;
          flex: 1;
          width: stretch;
          height: 100%;
        }
        .tabs-widget,
        .tabs-content {
          display: flex;
          flex-direction: column;
          flex: 1;
          width: stretch;
          min-width: 0;
        }
      </style>
      <div class="tabs-widget" variant="${this.variant}">
        <div class="tabs-header" role="tablist" @keydown=${this.handleKeydown}>
          ${d(this.tabs,e=>e.id,(e,t)=>{let r=this.activeIndex===t,i=`secondary`,a=r?`full`:`ghost`;return this.variant===`bar`?(i=r?`primary`:`secondary`,a=`underline`):this.variant===`container`&&(i=r?`primary`:`secondary`,a=r?`full`:`ghost`),n`
                <button-input
                  appearance=${i}
                  variant=${a}
                  state=${r?`active`:`default`}
                  ?disabled=${this.disabled}
                  @click="${()=>this.onClick(t)}"
                  role="tab"
                  aria-selected="${String(r)}"
                  tabindex="${r?0:-1}"
                >
                  ${e.label}
                </button-input>
              `})}
        </div>

        <div class="tabs-content">
          ${d(this.tabs,e=>e.id,(e,t)=>n`
              <div
                class="tab-content"
                role="tabpanel"
                ?hidden=${this.activeIndex!==t}
                aria-hidden="${String(this.activeIndex!==t)}"
              >
                <slot name="${e.id}"></slot>
              </div>
            `)}
        </div>
      </div>
    `}syncFromQuery(e){if(!this.queryParam)return!1;let t=new URLSearchParams(window.location.search).get(this.queryParam);if(!t)return!1;let n=this.tabs.findIndex(e=>String(e.id)===t);if(n===-1)return!1;let r=this.activeIndex!==n;return this.activeIndex=n,e&&r&&this.dispatchEvent(new CustomEvent(`tab-change`,{bubbles:!0,composed:!0,detail:{activeIndex:n,tabId:this.tabs[n]?.id}})),!0}onClick(e){if(this.disabled||this.activeIndex===e)return;this.activeIndex=e;let t=this.tabs[e]?.id;if(this.queryParam&&t){let e=new URL(window.location.href);e.searchParams.set(this.queryParam,String(t)),window.history.replaceState(window.history.state,``,e.pathname+e.search+e.hash)}this.dispatchEvent(new CustomEvent(`tab-change`,{bubbles:!0,composed:!0,detail:{activeIndex:e,tabId:t}}))}},c([s({type:String})],h.prototype,`variant`,void 0),c([s({type:Array})],h.prototype,`tabs`,void 0),c([s({type:String})],h.prototype,`activeTab`,void 0),c([s({type:String,attribute:`query-param`})],h.prototype,`queryParam`,void 0),c([s({type:Boolean,reflect:!0})],h.prototype,`disabled`,void 0),c([i()],h.prototype,`activeIndex`,void 0),h=c([a(`tabs-switch`)],h)})))()}export{g as t};