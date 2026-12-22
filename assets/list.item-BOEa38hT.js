import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-2XKLoLGQ.js";import{n as u,t as d}from"./base.widget-CxTAkUTo.js";import{n as f}from"./when-WXBWJpxe.js";import{t as p}from"./skeleton.widget-B7Qydq_1.js";var m;function h(){return(h=e((()=>{m=`:host{box-sizing:border-box;width:100%;display:block;container:list-item/inline-size}.list{box-sizing:border-box;padding:var(--list-padding,var(--space-4) var(--space-5));background-color:var(--list-bg,var(--color-super-raised-bg));border:var(--list-border,none);border-bottom:var(--list-border-bottom,1px solid var(--color-border));border-radius:var(--list-border-radius,0);justify-content:space-between;align-items:center;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}.list-left{gap:var(--space-4);flex:1;align-items:center;min-width:0;display:flex}.badge{text-align:center;width:80px;padding:var(--space-3);background:var(--color-raised-bg);border-radius:var(--radius-md)}@media (hover:hover) and (pointer:fine){.badge:hover{background:var(--color-identity)}}.flex{padding:0 var(--space-3);gap:var(--space-1);flex-direction:column;flex-grow:1;min-width:0;display:flex}.title{font-weight:var(--font-semibold);font-size:var(--text-base);color:var(--color-text-default);line-height:var(--leading-normal);overflow-wrap:break-word;min-width:0}@media (hover:hover) and (pointer:fine){.title:hover{color:var(--color-identity)}}.description{color:var(--color-text-secondary);font-size:var(--text-base);align-items:center;gap:var(--space-2);overflow-wrap:break-word;min-width:0;display:flex}.description[hidden],.description:empty{display:none}.control{align-items:center;gap:var(--space-2);display:flex}.action{width:var(--text-base);text-align:left;color:var(--color-text-secondary);cursor:pointer;padding:var(--space-3);border-radius:var(--radius-full)}@media (hover:hover) and (pointer:fine){.action:hover{color:var(--color-identity);background-color:var(--color-raised-bg);transform:translateX(var(--space-1))}}@media (any-pointer:coarse){.action{box-sizing:border-box;justify-content:center;align-items:center;min-width:44px;min-height:44px;display:inline-flex}}:host(:not([variant=list])) .list{align-items:stretch;gap:var(--space-2);padding:var(--list-padding,0 var(--space-4) var(--space-4));background-color:var(--list-bg,transparent);flex-direction:column}:host(:not([variant=list]):first-of-type) .list{padding-top:var(--space-3)}:host(:not([variant=list]):last-of-type) .list{border-bottom:var(--list-border-bottom,none)}:host(:not([variant=list])) .flex{padding:0}:host(:not([variant=list])) .title{align-items:center;gap:var(--space-2);color:var(--color-text-primary);font-size:var(--text-sm);display:inline-flex}@media (hover:hover) and (pointer:fine){:host(:not([variant=list])) .title:hover{color:var(--color-text-primary)}}:host(:not([variant=list])) .description{font-size:var(--text-sm);line-height:var(--leading-normal)}:host(:not([variant=list])) .control{width:100%;min-width:0}:host([variant=inline]) .list{flex-direction:row;justify-content:space-between;align-items:center}:host([variant=inline]) .control{flex:none;justify-content:flex-end;width:auto}:host(:not([variant=list])) ::slotted(tabs-switch),:host(:not([variant=list])) ::slotted(text-input),:host(:not([variant=list])) ::slotted(dropdown-input),:host(:not([variant=list])) ::slotted(slider-input),:host(:not([variant=list])) ::slotted(.control-fill){flex:1;min-width:0}@container list-item (width<40rem){#list-container[data-variant=list] .flex{min-width:0;padding:0 var(--space-2);flex:1}#list-container[data-variant=inline]{align-items:flex-start}}`})))()}var g;function _(){return(_=e((()=>{p(),i(),s(),u(),h(),g=class extends d{constructor(...e){super(...e),this.name=``,this.description=``,this.variant=`list`,this.hasSlottedContent=!1,this.hasSlottedDescription=!1}static{this.styles=[...d.styles,t(m)]}render(){let e=!!(this.name||this.hasSlottedContent),t=!!(this.description||this.hasSlottedDescription);return r`
      <div id="list-container" class="list" data-variant=${this.variant}>
        <div class="list-left">
          <slot id="badge-slot" name="badge"></slot>

          <div class="flex">
            <div id="title-wrapper" class="title">
              <slot id="title-slot" name="title">
                ${f(e,()=>this.name||n,()=>r`
                    <skeleton-widget
                      id="title-skeleton"
                      aria-hidden="true"
                      style="height: 20px; width: min(150px, 100%); border-radius: var(--radius-md);"
                    ></skeleton-widget>
                  `)}
              </slot>
            </div>

            <div id="description-wrapper" class="description" ?hidden=${e&&!t}>
              <slot id="description-slot" name="description" @slotchange=${this.handleDescriptionSlotChange}>
                ${f(e,()=>this.description||n,()=>r`
                    <skeleton-widget
                      id="description-skeleton"
                      aria-hidden="true"
                      style="height: 16px; width: min(280px, 100%); border-radius: var(--radius-md);"
                    ></skeleton-widget>
                  `)}
              </slot>
            </div>
          </div>
        </div>

        <div id="control-wrapper" class="control">
          <slot id="action-slot" name="action" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}handleSlotChange(e){let t=e.target.assignedElements({flatten:!0}).some(e=>e.tagName.toLowerCase()!==`skeleton-widget`);this.hasSlottedContent!==t&&(this.hasSlottedContent=t)}handleDescriptionSlotChange(e){let t=e.target.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE?e.tagName.toLowerCase()!==`skeleton-widget`:!!e.textContent?.trim());this.hasSlottedDescription!==t&&(this.hasSlottedDescription=t)}},l([c()],g.prototype,`name`,void 0),l([c()],g.prototype,`description`,void 0),l([c({type:String,reflect:!0})],g.prototype,`variant`,void 0),l([a()],g.prototype,`hasSlottedContent`,void 0),l([a()],g.prototype,`hasSlottedDescription`,void 0),g=l([o(`list-item`)],g)})))()}export{_ as t};