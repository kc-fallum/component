import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-cs3atIWV.js";import{t as c}from"./query-DOHNhzf6.js";import{n as l,t as u}from"./base.widget-DSGq0O7b.js";import{n as d}from"./when-WXBWJpxe.js";import{t as f}from"./button.input-B5PV19wa.js";import{n as p,t as m}from"./repeat-51KfWUT1.js";import{t as h}from"./list.item-DRYfBn7m.js";function g(e,t,n=`.sort-item:not(.dragging)`){return[...e.querySelectorAll(n)].find(e=>t<e.getBoundingClientRect().top+e.getBoundingClientRect().height/2)||null}var _;function v(){return(v=e((()=>{_=class{constructor(){this.selectedElement=null}dragStart(e,t=`li`){this.selectedElement=e.currentTarget.closest(t),this.selectedElement?.classList.add(`dragging`)}dragOver(e,t,n){e.preventDefault(),this.reorder(e.clientY,t,n)}touchStart(e,t=`li`){this.selectedElement=e.currentTarget.closest(t),this.selectedElement?.classList.add(`dragging`)}touchMove(e,t,n){e.cancelable&&e.preventDefault();let r=e.touches[0];r&&this.reorder(r.clientY,t,n)}end(e){this.selectedElement&&=(this.selectedElement.classList.remove(`dragging`),null),e()}reorder(e,t,n){if(!this.selectedElement||!t)return;let r=g(t,e,n);t.insertBefore(this.selectedElement,r)}}})))()}var y;function b(){return(b=e((()=>{y=`:host{width:-webkit-fill-available;width:-moz-available;width:stretch;display:block}.sort-list,.draggable-list{flex-direction:column;gap:0;width:-webkit-fill-available;width:-moz-available;width:stretch;margin:0;padding:0;list-style:none;display:flex}.sort-item{border-bottom:var(--border-width,1px) solid var(--color-border);padding:0 var(--space-4);background:0 0;border-radius:0;justify-content:space-between;align-items:center;transition:background-color .15s;display:flex}:host(:not([orientation=horizontal])) .sort-item:last-child{border-bottom:none}@media (hover:hover) and (pointer:fine){.sort-item:hover{background:var(--color-hover,#ffffff0a)}}.sort-item.dragging{opacity:.4;background:var(--color-hover,#ffffff0a)}::slotted(*){flex:1;min-width:0}::slotted(list-item),::slotted(item-list){--list-padding:var(--space-3) 0;width:-webkit-fill-available;width:-moz-available;width:stretch;--list-bg:transparent!important;--list-border:none!important;--list-border-bottom:none!important;--list-border-radius:0!important;background:0 0!important;border:none!important;border-radius:0!important}.sort-actions{gap:var(--space-1);flex-shrink:0;align-items:center;display:flex}.drag-handle{color:var(--color-text-secondary);margin-left:var(--space-2);cursor:grab;touch-action:none;padding:var(--space-2)}.drag-handle:active{cursor:grabbing}@media (any-pointer:coarse){.drag-handle{justify-content:center;align-items:center;min-width:44px;min-height:44px;display:inline-flex}}:host([orientation=horizontal]) .draggable-list{gap:var(--space-2);width:-webkit-fill-available;width:-moz-available;width:stretch;padding-bottom:var(--space-1);flex-direction:row;overflow-x:auto}:host([orientation=horizontal]) .sort-item{background:var(--color-raised-bg);border:var(--border-width,1px) solid var(--color-border);border-radius:var(--radius-md);min-width:140px;padding:0 var(--space-2);flex-shrink:0}`})))()}var x;function S(){return(S=e((()=>{f(),h(),r(),a(),m(),l(),v(),b(),x=class extends u{constructor(...e){super(...e),this.items=[],this.orientation=`vertical`,this.domSort=new _}static{this.styles=[...u.styles,t(y)]}render(){return n`
      <ul class="draggable-list sort-list" id="draggable-list" @dragover="${e=>e.preventDefault()}">
        ${p(this.items,(e,t)=>e.id??t,e=>n`
            <li
              data-id="${e.id}"
              class="sort-item"
              @dragover="${e=>this.domSort.dragOver(e,this.listElement)}"
              @dragend="${()=>this.domSort.end(()=>this.dispatchReorder())}"
            >
              <slot name="${e.id}"></slot>
              ${d(this.orientation===`vertical`,()=>n` <div class="sort-actions">
                    <slot name="action-${e.id}"></slot>
                    <button-input
                      appearance="secondary"
                      variant="ghost"
                      size="icon"
                      @click="${e=>this.moveItem(e,`top`)}"
                      title="Ganz nach oben"
                    >
                      <i class="fa-solid fa-angles-up"></i>
                    </button-input>
                    <button-input
                      appearance="secondary"
                      variant="ghost"
                      size="icon"
                      @click="${e=>this.moveItem(e,`bottom`)}"
                      title="Ganz nach unten"
                    >
                      <i class="fa-solid fa-angles-down"></i>
                    </button-input>
                    <i
                      class="fa-solid fa-grip-vertical drag-handle"
                      draggable="true"
                      @dragstart="${e=>this.domSort.dragStart(e)}"
                      @touchstart="${{handleEvent:e=>this.domSort.touchStart(e),passive:!1}}"
                      @touchmove="${{handleEvent:e=>this.domSort.touchMove(e,this.listElement),passive:!1}}"
                      @touchend="${()=>this.domSort.end(()=>this.dispatchReorder())}"
                    ></i>
                  </div>`)}
            </li>
          `)}
      </ul>
    `}getIds(){let e=this.renderRoot?.querySelector(`#draggable-list`);return e?[...e.querySelectorAll(`.sort-item`)].map((e,t)=>e.dataset.id||e.id||String(t)):[]}moveItem(e,t){let n=e.currentTarget.closest(`li`),r=n?.parentElement;n&&r&&(t===`top`?r.insertBefore(n,r.firstElementChild):r.appendChild(n),this.dispatchReorder())}dispatchReorder(){let e=this.renderRoot?.querySelector(`#draggable-list`);if(!e)return;let t=[...e.querySelectorAll(`.sort-item`)],n=new Map(this.items.map((e,t)=>[String(e.id??t),e])),r=[];t.forEach(e=>{let t=e.dataset.id;t!==void 0&&n.has(t)&&r.push(n.get(t))});let i=r.map((e,t)=>e.id??String(t));this.dispatchEvent(new CustomEvent(`reorder`,{detail:{items:r,ids:i},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`change`,{detail:{items:r,ids:i},bubbles:!0,composed:!0}))}},s([o({type:Array})],x.prototype,`items`,void 0),s([o({type:String,reflect:!0})],x.prototype,`orientation`,void 0),s([c(`#draggable-list`)],x.prototype,`listElement`,void 0),x=s([i(`draggable-list`)],x)})))()}var C,w,T,E;function D(){return(D=e((()=>{S(),r(),m(),C={title:`Compositores/Container/DraggableList`,component:`draggable-list`,tags:[`autodocs`],argTypes:{items:{control:`object`,description:`Liste der sortierbaren Einträge mit eindeutiger ID`},orientation:{control:`select`,options:[`vertical`,`horizontal`],description:`Ausrichtung der Liste (vertikal mit Sortier-Buttons oder horizontal)`}},args:{items:[{id:`player-1`,label:`1. Max Mustermann`},{id:`player-2`,label:`2. Anna Schmidt`},{id:`player-3`,label:`3. Lukas Weber`},{id:`player-4`,label:`4. Sarah Klein`}],orientation:`vertical`},render:e=>{let t=e.items??[];return n`
      <draggable-list .items=${t} orientation=${e.orientation}>
        ${p(t,(e,t)=>e.id??String(t),(e,t)=>n`
            <div slot=${e.id??String(t)} style="padding: 10px 14px; font-weight: 500;">
              ${e.label??`Eintrag ${t+1}`}
            </div>
          `)}
      </draggable-list>
    `},parameters:{docs:{description:{component:"Storybook-Metadaten für die sortierbare Liste `draggable-list` ({@link DraggableList})."}}}},w={},T={args:{orientation:`horizontal`}},E=[`defaultStory`,`horizontal`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source},description:{story:`Standard-Story für die vertikal sortierbare Liste mit Drag-Griff und Verschiebe-Schaltflächen.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: "horizontal"
  }
}`,...T.parameters?.docs?.source},description:{story:`Horizontale Darstellung ohne zusätzliche vertikale Sortier-Buttons.`,...T.parameters?.docs?.description}}}})))()}D();export{E as __namedExportsOrder,C as default,w as defaultStory,T as horizontal};