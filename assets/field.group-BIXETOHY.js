import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-BRy2Wq-R.js";import{n as l}from"./when-WXBWJpxe.js";var u;function d(){return(d=e((()=>{i(),o(),u=class extends n{constructor(...e){super(...e),this.orientation=`vertical`,this.variant=`inline`,this.label=``,this.description=``,this.handleLabelClick=()=>{((this.shadowRoot?.querySelector(`slot`))?.assignedElements({flatten:!0})||[]).find(e=>typeof e.focus==`function`)?.focus()},this.handleSlotChange=()=>{if(!this.label)return;let e=(this.shadowRoot?.querySelector(`slot`))?.assignedElements({flatten:!0})||[];for(let t of e){let e=t;`label`in e&&!e.getAttribute?.(`label`)&&(e.label=this.label)}}}static{this.styles=[t`
      :host {
        display: block;
        width: stretch;
        container: field-group / inline-size;
      }

      ::slotted(*) {
        min-width: 0;
      }

      .field-group-container {
        display: flex;
        flex-direction: column;
        width:stretch;
        gap: var(--space-2);
      }

      .field-group-label {
        font-size: var(--text-sm);
        font-weight: var(--font-medium);
        color: var(--color-text-primary);
        cursor: pointer;
        user-select: none;
      }

      .field-group-description {
        font-size: var(--text-xs);
        color: var(--color-text-secondary);
        margin: 0;
      }

      .slot-container {
        display: flex;
        width:stretch;
      }

      .slot-container.vertical {
        flex-direction: column;
      }

      .slot-container.horizontal {
        flex-direction: row;
      }

      @container field-group (width < 24rem) {
        .slot-container.horizontal {
          flex-direction: column;
        }
      }

      .slot-container.gap-0 {
        gap: 0;
      }

      .slot-container.gap-2 {
        gap: var(--space-2);
      }

      .slot-container.items-center {
        align-items: center;
      }

      .slot-container.items-start {
        align-items: flex-start;
      }

      :host([variant="group"][orientation="horizontal"]) ::slotted(:not(:first-child):not(:last-child)) {
        border-radius: 0 !important;
        margin-left: -1px;
      }

      :host([variant="group"][orientation="horizontal"]) ::slotted(:first-child) {
        border-top-right-radius: 0 !important;
        border-bottom-right-radius: 0 !important;
      }

      :host([variant="group"][orientation="horizontal"]) ::slotted(:last-child) {
        border-top-left-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
        margin-left: -1px;
      }

      :host([variant="group"][orientation="vertical"]) ::slotted(:not(:first-child):not(:last-child)) {
        border-radius: 0 !important;
        margin-top: -1px;
      }

      :host([variant="group"][orientation="vertical"]) ::slotted(:first-child) {
        border-radius: var(--radius-md) var(--radius-md) 0 0 !important;
      }

      :host([variant="group"][orientation="vertical"]) ::slotted(:last-child) {
        border-radius: 0 0 var(--radius-md) var(--radius-md) !important;
        margin-top: -1px;
      }
    `]}render(){let e=[`slot-container`,this.orientation===`vertical`?`vertical`:`horizontal`,this.variant===`group`?`gap-0`:`gap-2`,this.variant===`inline`?`items-center`:`items-start`].join(` `);return r`
      <div class="field-group-container">
        ${l(this.label,()=>r`<label class="field-group-label" @click=${this.handleLabelClick}>${this.label}</label>`)}

        <div class="${e}">
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        ${l(this.description,()=>r`<p class="field-group-description">${this.description}</p>`)}
      </div>
    `}},c([s({type:String,reflect:!0})],u.prototype,`orientation`,void 0),c([s({type:String,reflect:!0})],u.prototype,`variant`,void 0),c([s({type:String})],u.prototype,`label`,void 0),c([s({type:String})],u.prototype,`description`,void 0),u=c([a(`field-group`)],u)})))()}export{d as t};