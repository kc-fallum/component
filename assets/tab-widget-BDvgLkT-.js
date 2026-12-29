import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-D65bOL3R.js";import{t as l}from"./query-DOHNhzf6.js";import{n as u,r as d}from"./shared.styles-g9qs7uF6.js";import{n as f}from"./when-WXBWJpxe.js";import{n as p,t as m}from"./repeat-DcY8s75-.js";var h;function g(){return(g=e((()=>{h=`:host{-webkit-user-select:none;user-select:none;flex-direction:column;align-items:center;display:flex;position:relative}.backdrop{z-index:var(--z-overlay);background:var(--color-backdrop);position:fixed;inset:0}.stack{left:50%;bottom:calc(100% + var(--space-3));align-items:center;gap:var(--space-3);visibility:hidden;opacity:0;pointer-events:none;z-index:calc(var(--z-overlay) + 1);transform:translate(-50%, var(--space-3));flex-direction:column-reverse;margin:0;padding:0;list-style:none;transition:opacity .2s,visibility .2s,transform .2s;display:flex;position:absolute}:host([open]) .stack{visibility:visible;opacity:1;pointer-events:auto;transform:translate(-50%)}.stack-item{display:flex}.item-btn,.trigger{border-radius:var(--radius-full);cursor:pointer;justify-content:center;align-items:center;display:flex}.item-btn{background:var(--surface-2);width:2.75rem;height:2.75rem;color:var(--color-text-secondary);border:var(--border-width) solid var(--color-border);font-size:var(--text-base);box-shadow:var(--shadow-sm);transition:background .2s,transform .1s}.trigger{background:var(--color-identity);width:52px;height:52px;color:var(--color-text-inverse);font-size:var(--text-xl);z-index:calc(var(--z-overlay) + 2);box-shadow:var(--shadow-md);border:none;transition:transform .2s cubic-bezier(.34,1.56,.64,1);position:relative}@media (hover:hover) and (pointer:fine){.item-btn:hover{background:var(--surface-3);transform:scale(1.05)}.trigger:hover{transform:scale(1.05)}}@media (height<30em){.stack{max-height:calc(100dvh - 6rem);overflow-y:auto}}`})))()}var _;function v(){return(v=e((()=>{i(),o(),m(),d(),g(),_=class extends n{constructor(...e){super(...e),this.items=[],this.icon=`fa-solid fa-plus`,this.openIcon=`fa-solid fa-xmark`,this.label=`Aktionen`,this.open=!1,this.onMenuKeyDown=e=>{e.key===`Escape`&&this.open&&(e.preventDefault(),e.stopPropagation(),this.close())},this.toggle=()=>{if(this.items.length===1){let e=this.items[0];e&&this.onItemClick(e)}else this.open=!this.open},this.close=()=>{this.open=!1,this.triggerBtn?.focus()}}static{this.styles=[u,t(h)]}render(){return r`
      ${f(this.open,()=>r`<div class="backdrop" @click=${this.close}></div>`)}

      <ul class="stack" role="menu" aria-hidden=${!this.open} ?inert=${!this.open} @keydown=${this.onMenuKeyDown}>
        ${p(this.items,(e,t)=>e.id??String(t),e=>r`
            <li class="stack-item" role="none">
              <button
                type="button"
                class="item-btn"
                role="menuitem"
                aria-label=${e.label||e.icon}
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
        aria-label=${this.label}
        aria-expanded=${this.open}
        aria-haspopup="true"
        @click=${this.toggle}
      >
        <i class=${this.open?this.openIcon:this.icon}></i>
      </button>
    `}onItemClick(e){this.close(),e.action(),this.dispatchEvent(new CustomEvent(`tab-action`,{bubbles:!0,composed:!0,detail:{item:e}}))}},c([s({type:Array})],_.prototype,`items`,void 0),c([s({type:String})],_.prototype,`icon`,void 0),c([s({type:String})],_.prototype,`openIcon`,void 0),c([s({type:String})],_.prototype,`label`,void 0),c([s({type:Boolean,reflect:!0})],_.prototype,`open`,void 0),c([l(`.trigger`)],_.prototype,`triggerBtn`,void 0),_=c([a(`tab-widget`)],_)})))()}export{v as t};