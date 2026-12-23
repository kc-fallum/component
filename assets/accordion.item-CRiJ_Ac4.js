import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-DLFAxk7x.js";import{n as l,t as u}from"./base.widget-CawH3DC2.js";import{n as d}from"./when-WXBWJpxe.js";import{t as f}from"./list.item-BNV1Yg0W.js";var p;function m(){return(m=e((()=>{p=`:host{box-sizing:border-box;--accordion-border:var(--color-border);border-bottom:var(--border-width,1px) solid var(--accordion-border,var(--color-border));width:-webkit-fill-available;width:-moz-available;width:stretch;display:block}.item{background-color:var(--accordion-bg,var(--color-super-raised-bg));justify-content:space-between;align-items:center;display:flex}.item list-item{min-width:0}:host([is-open]) .item{border-bottom:var(--border-width,1px) solid var(--accordion-border,var(--color-border))}`})))()}var h;function g(){return(g=e((()=>{f(),i(),o(),l(),m(),h=class extends n{constructor(...e){super(...e),this.disabled=!1,this.isOpen=!1,this.className=``,this.name=``,this.description=``}static{this.styles=[...u.styles,t(p)]}render(){return r`
      <div class="item">
        <slot name="header">
          <!-- Title und beschreibung untereinander  -->
          <list-item
            name=${this.name}
            style="flex-grow: 1; min-width: 0; border: none; background: transparent; padding: 0; --list-bg: var(--accordion-bg, transparent); --list-border-bottom: none;"
          >
            <!-- Was vor den Text ganz links stehen soll -->
            <slot name="badge" slot="badge"></slot>

            <!-- Was ganz rechts vor den Icon stehen soll -->
            <div slot="action" style="display: flex; align-items: center; gap: var(--space-4);">
              <div style="display: flex; flex-direction: column; align-items: flex-end;">
                <slot name="action"></slot>
                ${d(this.description,()=>r`<span style="color: var(--color-text-secondary); font-size: var(--text-sm);">${this.description}</span>`)}
              </div>
              <!-- Der BTN soll immer gerendert werden -->
              <button-input
                style="--button-border-radius: var(--radius-md)"
                appearance="secondary"
                variant="full"
                size="icon"
                data-id="accordion-toggle"
                @click=${e=>{e.stopPropagation(),this.toggle()}}
              >
                ${d(this.isOpen,()=>r`<i class="fas fa-chevron-down"></i>`,()=>r`<i class="fas fa-chevron-right"></i>`)}
              </button-input>
            </div>
          </list-item>
        </slot>
      </div>

      <!-- Slot wird gerendert wenn offen ist -->
      ${d(this.isOpen,()=>r`<div class="accordion-content"><slot name="content"></slot></div>`)}
    `}toggle(){this.disabled||(this.isOpen=!this.isOpen,this.dispatchEvent(new CustomEvent(`toggle`,{bubbles:!1,composed:!0,detail:{isOpen:this.isOpen}})))}},c([s({type:Boolean,reflect:!0})],h.prototype,`disabled`,void 0),c([s({type:Boolean,reflect:!0,attribute:`is-open`})],h.prototype,`isOpen`,void 0),c([s({type:String})],h.prototype,`className`,void 0),c([s()],h.prototype,`name`,void 0),c([s()],h.prototype,`description`,void 0),h=c([a(`accordion-item`)],h)})))()}export{g as t};