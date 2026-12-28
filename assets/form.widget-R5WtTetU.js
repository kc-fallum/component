import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-BRy2Wq-R.js";import{t as u}from"./query-DOHNhzf6.js";import{n as d,r as f}from"./shared.styles-g9qs7uF6.js";import{r as p,t as m}from"./if-defined-C_V-C1Ku.js";import{n as h}from"./when-WXBWJpxe.js";import{t as g}from"./button.input-BemKp8mk.js";import{v as _,y as v}from"./hotkey-B-ZV4ZOO.js";import{t as y}from"./shortcut.widget-P05jgTFa.js";import{n as b,t as x}from"./format-for-aria-BMyhlR0c.js";import{n as S}from"./map-zJDtNh_9.js";import{t as C}from"./text.input-Cnb-ReRT.js";import{t as w}from"./otp.input-By6i1PgC.js";import{t as T}from"./color-picker.input-DnPunKry.js";import{t as E}from"./dropdown.input-DYjsAjh3.js";import{t as D}from"./toggle.input-BQS_-_8l.js";import{t as O}from"./select.input-BYgm8rND.js";import{t as k}from"./slider.input-BUG7IzLH.js";import{t as A}from"./upload.input-D_owjk5d.js";import{n as j,t as M}from"./choose-SBXoP0_v.js";import{n as N,t as P}from"./form.types-BBuM4dA0.js";var F;function I(){return(I=e((()=>{F=`:host{display:block}.modal-overlay{padding:var(--space-4);box-sizing:border-box;width:100%;max-width:none;height:100%;max-height:none;color:var(--color-text-primary);--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;z-index:1000;background:0 0;border:none;margin:0;position:fixed;inset:0}.modal-overlay[open]{justify-content:center;align-items:center;display:flex}.modal-overlay::backdrop{overscroll-behavior:contain;background:#0009;overflow:hidden}.modal-overlay:modal{overscroll-behavior:contain}.modal{background:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-xl);color:var(--color-text-primary);width:100%;box-shadow:var(--shadow-xl);flex-direction:column;display:flex;overflow:hidden}.modal:focus{outline:none}.modal.modal{max-width:640px;max-height:90dvh}.modal.message{max-width:480px;height:auto;min-height:auto}.modal-header{padding:var(--space-6) var(--space-6) var(--space-4);justify-content:space-between;align-items:flex-start;display:flex}.modal-header>div{min-width:0}.modal-title{font-size:var(--text-xl);font-weight:var(--font-bold);color:var(--color-text-primary);margin:0}.modal-subtitle{margin:var(--space-1) 0 0 0;font-size:var(--text-sm);color:var(--color-text-secondary)}.close-btn{font-size:var(--text-2xl);color:var(--color-text-secondary);cursor:pointer;border:none;padding:0;line-height:1}.modal-content{gap:var(--space-4);padding:var(--space-2) 0;flex-direction:column;flex:1;display:flex;overflow-y:auto}.form-items{padding:0 var(--space-6);gap:var(--space-4);flex-direction:column;display:flex}.modal-body{font-size:var(--text-base);color:var(--color-text-secondary);margin:0;line-height:1.5}.slot-form{width:100%}.form-row{gap:var(--space-4);grid-template-columns:repeat(auto-fit,minmax(min(12.5rem,100%),1fr));display:grid}.input-group{gap:var(--space-2);flex-direction:column;min-width:0;display:flex}.input-group label{font-size:var(--text-sm);font-weight:var(--font-medium);color:var(--color-text-primary)}.input-group :is(text-input,dropdown-input,selection-input){--input-height:42px;--input-radius:var(--radius-md);--input-bg:var(--color-super-raised-bg,var(--color-raised-bg));--input-border-color:var(--color-border);--input-focus-border-color:var(--color-text-secondary);width:100%}.helper-text{font-size:var(--text-xs);color:var(--color-text-secondary)}textarea{box-sizing:border-box;background:var(--color-super-raised-bg,var(--color-raised-bg));border:1px solid var(--color-border);border-radius:var(--radius-md);width:100%;color:var(--color-text-default,var(--color-text-primary));font-family:inherit;font-size:var(--text-sm);padding:var(--space-3) var(--space-4);resize:vertical;outline:none;min-height:42px;line-height:1.25;transition:border-color .2s cubic-bezier(.16,1,.3,1)}textarea:focus{border-color:var(--color-text-secondary)}@media (hover:hover) and (pointer:fine){.close-btn:hover{color:var(--color-text-primary)}textarea:hover{border-color:var(--color-text-secondary)}}@media (pointer:coarse){textarea{font-size:max(16px,1em)}}textarea:disabled{cursor:not-allowed;opacity:.5;pointer-events:none}.calendar-container{gap:var(--space-2);flex-wrap:wrap;width:100%;display:flex}.calendar-container>*{min-width:0}.calendar-container text-input{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;flex:1}.toggle-container{align-items:center;gap:var(--space-2);min-height:42px;display:flex}.modal-footer{justify-content:flex-end;align-items:center;gap:var(--space-3);padding:var(--space-4) var(--space-6) var(--space-6);display:flex}.modal-error{margin:calc(var(--space-4) * -1) var(--space-6) var(--space-5);font-size:var(--text-xs,.75rem);line-height:var(--leading-tight,1.25);color:var(--color-error);text-align:right}`})))()}var L;function R(){return(R=e((()=>{g(),C(),O(),D(),E(),k(),T(),w(),A(),y(),b(),v(),i(),s(),M(),m(),N(),f(),I(),L=class extends n{constructor(...e){super(...e),this.variant=`modal`,this.modalTitle=``,this.body=``,this.cancelLabel=``,this.submitLabel=``,this.submitAppearance=`primary`,this.submitVariant=`full`,this.submitState=`default`,this.errorMessage=``,this.items=[],this.formValues=[],this.hasSlot=!1,this.formatForAria=new x(this)}static{this.styles=[t(F),d]}connectedCallback(){super.connectedCallback(),this.releaseScope=_().activateScope(`form-widget`,{exclusive:!0}),this.initializeValues(),this.hasSlot=this.children.length>0}disconnectedCallback(){this.releaseScope?.(),this.releaseScope=void 0,super.disconnectedCallback()}firstUpdated(){this.dialogElement&&this.dialogElement.isConnected&&!this.dialogElement.open&&(this.dialogElement.showModal(),this.modalElement?.focus({preventScroll:!0}))}render(){return r`
      <dialog
        class="modal-overlay"
        closedby="any"
        aria-labelledby="modal-title"
        @click=${this.onDialogClick}
        @cancel=${this.onDialogCancel}
      >
        <div
          class="modal ${this.variant}"
          tabindex="-1"
          autofocus
          style=${p(this.height?`height: ${this.height}; max-height:${this.height};`:void 0)}
          @click=${e=>e.stopPropagation()}
        >
          <div class="modal-header">
            <div>
              <h2 id="modal-title" class="modal-title">${this.modalTitle}</h2>
              ${h(this.variant===`modal`&&!!this.body,()=>r`<p class="modal-subtitle">${this.body}</p>`)}
            </div>
            <button-input
              class="close-btn"
              data-id="modal-close-btn"
              variant="ghost"
              appearance="secondary"
              size="icon"
              type="button"
              label="Schließen"
              aria-keyshortcuts=${p(this.formatForAria.format(`Escape`))}
              @click=${this.onClose}
            >
              <i class="fas fa-times" aria-hidden="true"></i>
            </button-input>
          </div>

          <div class="modal-content ${this.hasSlot?`has-slot`:``}">
            <div class="form-items">
              ${h(this.variant===`message`&&!!this.body,()=>r`<p class="modal-body">${this.body}</p>`)}
              ${S(this.items,(e,t)=>this.renderFormItem(e,t))}
            </div>

            <form id="slot-form" @submit=${e=>e.preventDefault()} class="slot-form">
              <slot @slotchange=${this.onSlotChange}></slot>
            </form>
          </div>

          ${h(!!(this.cancelLabel||this.submitLabel),()=>r`
              <div class="modal-footer">
                ${h(!!this.cancelLabel,()=>r`
                    <button-input
                      appearance="secondary"
                      type="button"
                      data-id="form-cancel-btn"
                      ?disabled=${this.submitState===`loading`}
                      @click=${this.onCancel}
                    >
                      ${this.cancelLabel}
                      <shortcut-widget
                        keys="Escape"
                        scope="form-widget"
                        ?disabled=${this.submitState===`loading`}
                        @action=${this.onCancel}
                      ></shortcut-widget>
                    </button-input>
                  `)}
                ${h(!!this.submitLabel,()=>r`
                    <button-input
                      appearance=${this.submitAppearance}
                      variant=${this.submitVariant}
                      state=${this.submitState}
                      type="submit"
                      data-id="form-submit-btn"
                      @click=${this.onSubmit}
                    >
                      ${this.submitLabel}
                      <shortcut-widget
                        keys="Enter"
                        scope="form-widget"
                        ?disabled=${this.submitState===`loading`}
                        @action=${()=>{this.submitState!==`loading`&&this.onSubmit()}}
                      ></shortcut-widget>
                    </button-input>
                  `)}
              </div>
              ${h(!!this.errorMessage,()=>r`<p class="modal-error" role="alert">${this.errorMessage}</p>`)}
            `)}
        </div>
      </dialog>
    `}initializeValues(){this.items.forEach(e=>{e.inputs.forEach(e=>{e.globalIndex!==void 0&&(this.formValues[e.globalIndex]=e.value)})})}renderFormItem(e,t){return e.isGroup?r`
        <div class="form-row">
          ${S(e.inputs,(e,n)=>this.renderInput(e,`${t}-${n}`))}
        </div>
      `:h(e.inputs[0]!==void 0,()=>this.renderInput(e.inputs[0],`${t}-0`))}renderInput(e,t){let n=e.globalIndex===void 0?void 0:this.formValues[e.globalIndex],i=`${t}-label`;return r`
      <div class="input-group">
        ${h(!!(e.label&&e.type!==P.TOGGLE&&e.type!==P.BUTTON),()=>r`<label id=${i} for=${t}>${e.label}</label>`)}
        ${j(e.type,[[P.TEXTFIELD,()=>r`
                <text-input
                  id=${t}
                  name=${t}
                  aria-labelledby=${i}
                  variant="text"
                  .value=${String(n??``)}
                  placeholder=${String(e.placeholder??``)}
                  .disabled=${!!e.disabled}
                  @value-changed=${t=>this.updateValue(e.globalIndex,t.detail.value)}
                >
                </text-input>
              `],[P.NUMBERSTEPER,()=>{let a=e.options;return r`
                  <text-input
                    id=${t}
                    name=${t}
                    aria-labelledby=${i}
                    variant="number"
                    .value=${String(n??0)}
                    .step=${a?.step??1}
                    .disabled=${!!e.disabled}
                    .requirements=${{min:a?.min??-(2**53-1),max:a?.max??2**53-1}}
                    @value-changed=${t=>this.updateValue(e.globalIndex,Number(t.detail.value))}
                  >
                  </text-input>
                `}],[P.SLIDER,()=>{let a=e.options;return r`
                  <slider-input
                    id=${t}
                    name=${t}
                    aria-labelledby=${i}
                    variant=${a?.variant??`slider`}
                    orientation=${a?.orientation??`horizontal`}
                    .low=${Number(n??0)}
                    .min=${a?.min??0}
                    .max=${a?.max??100}
                    .step=${a?.step??1}
                    .disabled=${!!e.disabled}
                    @input=${t=>this.updateValue(e.globalIndex,t.target.value)}
                  >
                  </slider-input>
                `}],[P.TEXTAREA,()=>{let a=e.options;return r`
                  <textarea
                    id=${t}
                    name=${t}
                    aria-labelledby=${i}
                    rows=${a?.rows??4}
                    placeholder=${String(e.placeholder??``)}
                    .value=${String(n??``)}
                    ?disabled=${!!e.disabled}
                    @input=${t=>this.updateValue(e.globalIndex,t.target.value)}
                  ></textarea>
                  ${h(!!a?.tooltip,()=>r`<div class="helper-text">${a.tooltip}</div>`)}
                `}],[P.DROPDOWN,()=>{let a=e.options,o=(a?.items??[]).map((e,t)=>({id:String(t),name:e?.name??String(e??``)}));return r`
                  <dropdown-input
                    id=${t}
                    name=${t}
                    aria-labelledby=${i}
                    .embedded=${!1}
                    .items=${o}
                    .value=${String(n===void 0?a?.default??0:n)}
                    .disabled=${!!e.disabled}
                    @selected=${t=>this.updateValue(e.globalIndex,Number(t.detail.value))}
                  >
                  </dropdown-input>
                `}],[P.TOGGLE,()=>r`
                <div class="toggle-container">
                  <toggle-input
                    id=${t}
                    name=${t}
                    aria-labelledby=${i}
                    variant="checkbox"
                    .checked=${!!(n??!1)}
                    .disabled=${!!e.disabled}
                    @change=${t=>this.updateValue(e.globalIndex,t.target.checked)}
                  >
                  </toggle-input>
                  <label id=${i} class="toggle-label" for=${t}>${e.label}</label>
                </div>
              `],[P.CALENDAR,()=>{let a=e.options?.mode??`date`,o=new Date(String(n??``)),s=isNaN(o.getTime())?new Date:o,c=s.toLocaleDateString(`en-CA`),l=s.toLocaleTimeString(`de-DE`,{hour:`2-digit`,minute:`2-digit`}),u=a===`date`||a===`datetime`,d=a===`time`||a===`datetime`,f=(t,n)=>{let r=t??c,i=n??l;e.globalIndex!==void 0&&this.updateValue(e.globalIndex,new Date(`${r}T${i}`))};return r`
                  <div class="calendar-container">
                    ${h(u,()=>r`
                        <text-input
                          id=${t}
                          name=${t}
                          aria-labelledby=${i}
                          variant="date"
                          .value=${c}
                          .disabled=${!!e.disabled}
                          @value-changed=${e=>f(e.detail.value,void 0)}
                        ></text-input>
                      `)}
                    ${h(d,()=>r`
                        <text-input
                          variant="time"
                          .value=${l}
                          .disabled=${!!e.disabled}
                          @value-changed=${e=>f(void 0,e.detail.value)}
                        ></text-input>
                      `)}
                  </div>
                `}],[P.BUTTON,()=>{let t=e.options;return r`
                  <button-input
                    type="button"
                    appearance="secondary"
                    variant="full"
                    .disabled=${!!e.disabled}
                    @click=${e=>{e.preventDefault(),t?.onClick?.(e)}}
                  >
                    ${e.label}
                  </button-input>
                `}]],()=>r`<span class="unsupported-type">Nicht unterstützter Feldtyp</span>`)}
      </div>
    `}updateValue(e,t){let n=[...this.formValues];n[e]=t,this.formValues=n}onSlotChange(e){let t=e.target;this.hasSlot=t.assignedElements({flatten:!0}).length>0}onClose(){this.submitState!==`loading`&&(this.dialogElement.open&&this.dialogElement.close(),this.dispatchEvent(new CustomEvent(`form-close`,{bubbles:!0,composed:!0})))}onDialogClick(e){e.target===this.dialogElement&&this.onClose()}onDialogCancel(e){e.preventDefault(),this.onClose()}onCancel(){this.submitState!==`loading`&&this.dispatchEvent(new CustomEvent(`form-cancel`,{bubbles:!0,composed:!0}))}onSubmit(){if(this.submitState===`loading`||this.slotForm&&!this.slotForm.reportValidity())return;let e=new FormData(this.slotForm);this.dispatchEvent(new CustomEvent(`form-submit`,{bubbles:!0,composed:!0,detail:{values:this.formValues,slotData:e}}))}},l([c({type:String,reflect:!0})],L.prototype,`variant`,void 0),l([c({type:String})],L.prototype,`modalTitle`,void 0),l([c({type:String})],L.prototype,`body`,void 0),l([c({type:String})],L.prototype,`cancelLabel`,void 0),l([c({type:String})],L.prototype,`submitLabel`,void 0),l([c({type:String})],L.prototype,`submitAppearance`,void 0),l([c({type:String})],L.prototype,`submitVariant`,void 0),l([c({type:String})],L.prototype,`submitState`,void 0),l([c({type:String})],L.prototype,`errorMessage`,void 0),l([c({type:String})],L.prototype,`height`,void 0),l([c({type:Array})],L.prototype,`items`,void 0),l([a()],L.prototype,`formValues`,void 0),l([a()],L.prototype,`hasSlot`,void 0),l([u(`#slot-form`)],L.prototype,`slotForm`,void 0),l([u(`dialog`)],L.prototype,`dialogElement`,void 0),l([u(`.modal`)],L.prototype,`modalElement`,void 0),L=l([o(`form-widget`)],L)})))()}export{R as t};