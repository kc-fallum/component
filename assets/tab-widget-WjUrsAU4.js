import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-BItmx29g.js";import{i as l,n as u,r as d,t as f}from"./variables-BZL0sMhq.js";import{n as p}from"./when-WXBWJpxe.js";import{n as m,t as h}from"./repeat-y8pcrwEU.js";var g;function _(){return(_=e((()=>{g=`:host{-webkit-user-select:none;user-select:none;flex-direction:column;align-items:center;display:flex;position:relative}.backdrop{z-index:var(--z-overlay);background:var(--color-backdrop);position:fixed;inset:0}.stack{left:50%;bottom:calc(100% + var(--space-3));align-items:center;gap:var(--space-3);visibility:hidden;opacity:0;pointer-events:none;z-index:calc(var(--z-overlay) + 1);transform:translate(-50%, var(--space-3));flex-direction:column-reverse;margin:0;padding:0;list-style:none;transition:opacity .2s,visibility .2s,transform .2s;display:flex;position:absolute}:host([open]) .stack{visibility:visible;opacity:1;pointer-events:auto;transform:translate(-50%)}.stack-item{display:flex}.item-btn{border-radius:var(--radius-full);background:var(--surface-2);width:2.75rem;height:2.75rem;color:var(--color-text-secondary);border:var(--border-width) solid var(--color-border);cursor:pointer;font-size:var(--text-base);box-shadow:var(--shadow-sm);justify-content:center;align-items:center;transition:background .2s,transform .1s;display:flex}.item-btn:hover{background:var(--surface-3);transform:scale(1.05)}.trigger{border-radius:var(--radius-full);background:var(--color-identity);width:52px;height:52px;color:var(--color-text-inverse);cursor:pointer;font-size:var(--text-xl);z-index:calc(var(--z-overlay) + 2);box-shadow:var(--shadow-md);border:none;justify-content:center;align-items:center;transition:transform .2s cubic-bezier(.34,1.56,.64,1);display:flex;position:relative}.trigger:hover{transform:scale(1.05)}`})))()}var v;function y(){return(y=e((()=>{i(),o(),h(),l(),f(),_(),v=class extends n{constructor(...e){super(...e),this.items=[],this.icon=`fa-solid fa-plus`,this.openIcon=`fa-solid fa-xmark`,this.open=!1,this.toggle=()=>{if(this.items.length===1){let e=this.items[0];e&&this.onItemClick(e)}else this.open=!this.open},this.close=()=>{this.open=!1}}static{this.styles=[t(u),t(d),t(g)]}render(){return r`
      ${p(this.open,()=>r`<div class="backdrop" @click=${this.close}></div>`)}

      <ul class="stack" role="menu" aria-hidden=${!this.open}>
        ${m(this.items,(e,t)=>e.id??String(t),e=>r`
            <li class="stack-item" role="none">
              <button
                type="button"
                class="item-btn"
                role="menuitem"
                @click=${()=>this.onItemClick(e)}
              >
                <i class=${e.icon}></i>
              </button>
            </li>
          `)}
      </ul>

      <button
        type="button"
        class="trigger"
        aria-expanded=${this.open}
        aria-haspopup="true"
        @click=${this.toggle}
      >
        <i class=${this.open?this.openIcon:this.icon}></i>
      </button>
    `}onItemClick(e){this.close(),e.action(),this.dispatchEvent(new CustomEvent(`tab-action`,{bubbles:!0,composed:!0,detail:{item:e}}))}},c([s({type:Array})],v.prototype,`items`,void 0),c([s({type:String})],v.prototype,`icon`,void 0),c([s({type:String})],v.prototype,`openIcon`,void 0),c([s({type:Boolean,reflect:!0})],v.prototype,`open`,void 0),v=c([a(`tab-widget`)],v)})))()}export{y as t};