import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-BItmx29g.js";import{t as l}from"./query-DOHNhzf6.js";import{i as u,n as d,r as f,t as p}from"./variables-BZL0sMhq.js";import{n as m}from"./when-WXBWJpxe.js";var h;function g(){return(g=e((()=>{h=`:host{color:var(--color-text-secondary);cursor:pointer;vertical-align:middle;anchor-scope:--tooltip-anchor;justify-content:center;align-items:center;display:inline-flex;position:relative}:host(:hover){color:var(--color-text-default)}.trigger{anchor-name:--tooltip-anchor;justify-content:center;align-items:center;font-size:1rem;display:inline-flex}.tooltip-box[popover]{background:var(--color-super-raised-bg,#1e293b);color:var(--color-text-primary,#f8fafc);border:1px solid var(--color-border,#ffffff1f);border-radius:var(--radius-md,6px);padding:var(--space-2,8px) var(--space-3,12px);font-size:var(--text-xs,12px);line-height:var(--leading-normal,1.4);box-shadow:var(--shadow-xl,0 20px 25px #0003);white-space:normal;pointer-events:none;width:max-content;max-width:320px;overflow:visible}@supports (position-anchor:--tooltip-anchor) and (anchor-scope:--tooltip-anchor) and (position-area:block-end){.tooltip-box[popover]{position-anchor:--tooltip-anchor;position-area:block-end;margin:0;position:fixed;inset:auto}.tooltip-box.pos-top{position-area:block-start}.tooltip-box.pos-left{position-area:inline-start}.tooltip-box.pos-right{position-area:inline-end}.tooltip-box[popover]{position-try-fallbacks:flip-block, flip-inline, flip-block flip-inline}}.arrow{background:var(--color-super-raised-bg,#1e293b);border:1px solid var(--color-border,#ffffff1f);width:6px;height:6px;position:absolute;transform:rotate(45deg)}.pos-top .arrow{border-top:none;border-left:none;margin-left:-3px;bottom:-4px;left:50%}.pos-bottom .arrow{border-bottom:none;border-right:none;margin-left:-3px;top:-4px;left:50%}.pos-left .arrow{border-bottom:none;border-left:none;margin-top:-3px;top:50%;right:-4px}.pos-right .arrow{border-top:none;border-right:none;margin-top:-3px;top:50%;left:-4px}::slotted(p){margin:0 0 var(--space-1,4px) 0}::slotted(p:last-child){margin-bottom:0}::slotted(ul){padding-left:var(--space-4,16px);gap:var(--space-1,4px);flex-direction:column;margin:0;list-style-type:disc;display:flex}::slotted(li){line-height:var(--leading-normal,1.35)}::slotted(strong){color:var(--color-text-white,#fff);font-weight:600}`})))()}var _;function v(){return(v=e((()=>{i(),o(),u(),p(),g(),_=class extends n{constructor(...e){super(...e),this.text=``,this.position=`bottom`,this.icon=`fas fa-info-circle`,this.open=!1}static{this.styles=[t(d),t(f),t(h)]}render(){return r`
      <div
        class="trigger"
        tabindex="0"
        role="button"
        aria-label="Information"
        @mouseenter=${()=>this.open=!0}
        @mouseleave=${()=>this.open=!1}
        @focus=${()=>this.open=!0}
        @blur=${()=>this.open=!1}
        @click=${()=>this.open=!this.open}
      >
        <slot name="trigger"
          >${m(this.icon,()=>r`<i class="${this.icon}" aria-hidden="true"></i>`)}</slot
        >
      </div>

      <div popover="manual" role="tooltip" class="tooltip-box pos-${this.position}">
        ${this.text!==``&&this.text!==null&&this.text!==void 0?this.text:r`<slot></slot>`}
        <span class="arrow"></span>
      </div>
    `}updated(e){super.updated(e),e.has(`open`)&&this.tooltipEl&&(this.open?this.tooltipEl.matches(`:popover-open`)||this.tooltipEl.showPopover():this.tooltipEl.matches(`:popover-open`)&&this.tooltipEl.hidePopover())}},c([s({type:String})],_.prototype,`text`,void 0),c([s({type:String})],_.prototype,`position`,void 0),c([s({type:String})],_.prototype,`icon`,void 0),c([s({type:Boolean})],_.prototype,`open`,void 0),c([l(`.tooltip-box`)],_.prototype,`tooltipEl`,void 0),_=c([a(`tooltip-widget`)],_)})))()}export{v as t};