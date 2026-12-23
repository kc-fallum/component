import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-DLFAxk7x.js";import{i as l,n as u,r as d,t as f}from"./variables-B5-y5RZp.js";import{n as p}from"./when-WXBWJpxe.js";import{t as m}from"./button.input-B9GauPMp.js";import{n as h,t as g}from"./repeat-Bj9bMkHy.js";var _;function v(){return(v=e((()=>{_=`:host{display:block}.tool-nav-wrapper{z-index:var(--z-fixed,100);align-items:center;gap:var(--space-3,.75rem);pointer-events:none;transition:transform .2s,opacity .2s;display:inline-flex;position:fixed}:host([orientation=horizontal]) .tool-nav-wrapper,:host(:not([orientation=vertical])) .tool-nav-wrapper{max-width:calc(100vw - var(--space-6,1.5rem));flex-direction:row}:host([position=bottom]) .tool-nav-wrapper,:host(:not([position])) .tool-nav-wrapper{bottom:calc(var(--space-6,1.5rem) + env(safe-area-inset-bottom,0px) + var(--rs-kb,0px));top:auto}:host([position=top]) .tool-nav-wrapper{top:max(var(--space-6,1.5rem), env(safe-area-inset-top,0px));bottom:auto}:host([orientation=horizontal]) .tool-nav-wrapper,:host(:not([orientation=vertical])) .tool-nav-wrapper{left:50%;right:auto;transform:translate(-50%)}:host([orientation=vertical]) .tool-nav-wrapper{max-height:calc(100vh - var(--space-6,1.5rem));max-height:calc(100dvh - var(--space-6,1.5rem));flex-direction:column;top:50%;bottom:auto;transform:translateY(-50%)}:host([orientation=vertical][position=right]) .tool-nav-wrapper,:host([orientation=vertical]:not([position=left])) .tool-nav-wrapper{right:max(var(--space-6,1.5rem), env(safe-area-inset-right,0px));left:auto}:host([orientation=vertical][position=left]) .tool-nav-wrapper{left:max(var(--space-6,1.5rem), env(safe-area-inset-left,0px));right:auto}.tool-bar{pointer-events:auto;background:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-full);max-width:100%;box-shadow:var(--shadow-xl);padding:var(--space-1);-webkit-backdrop-filter:blur(16px);align-items:center;gap:var(--space-2);display:inline-flex;overflow-x:auto}:host([orientation=vertical]) .tool-bar{padding:var(--space-2) var(--space-1);flex-direction:column}.section-divider{background:var(--color-border);border-radius:var(--radius-full);flex-shrink:0}:host([orientation=horizontal]) .section-divider,:host(:not([orientation=vertical])) .section-divider{width:1px;height:24px;margin:0 var(--space-1)}:host([orientation=vertical]) .section-divider{width:24px;height:1px;margin:var(--space-1) 0}.nav-list{align-items:center;gap:var(--space-1);margin:0;padding:0;list-style:none;display:flex}:host([orientation=vertical]) .nav-list{flex-direction:column}.nav-btn{--button-border-radius:var(--radius-full);display:inline-flex;position:relative}.nav-btn::part(button){padding:var(--space-1) var(--space-3);border-radius:var(--radius-full);min-width:52px;height:48px;font-size:var(--text-sm)}.nav-btn-content{flex-direction:column;justify-content:center;align-items:center;gap:2px;display:flex}.nav-btn.icon-only::part(button),:host([compact]) .nav-btn::part(button){min-width:var(--touch-target-min,48px);width:var(--touch-target-min,48px);height:var(--touch-target-min,48px);padding:0}.nav-btn i{font-size:var(--text-base);line-height:1}.nav-btn span:not(.nav-badge):not(.nav-btn-content){font-size:var(--text-xs,.75rem);font-weight:var(--font-medium);white-space:nowrap;line-height:1}.nav-btn.active::part(button){background:var(--color-identity-highlight)}.nav-btn.active span:not(.nav-badge):not(.nav-btn-content){font-weight:var(--font-semibold)}.nav-badge{border-radius:var(--radius-full);background:var(--color-identity);min-width:16px;height:16px;color:var(--color-text-inverse,#fff);font-size:9px;font-weight:var(--font-bold);justify-content:center;align-items:center;padding:0 4px;line-height:1;display:flex;position:absolute;top:4px;right:8px}.nav-btn.icon-only .nav-badge{top:2px;right:4px}.tool-slot{pointer-events:auto;flex-shrink:0;justify-content:center;align-items:center;display:flex}.tool-slot:not(:has(*)){display:none}@media (width<48em){:host([orientation=horizontal]) .tool-nav-wrapper,:host(:not([orientation=vertical])) .tool-nav-wrapper{bottom:calc(var(--space-6,1.5rem) + env(safe-area-inset-bottom,0px) + var(--rs-kb,0px));gap:var(--space-2,.5rem);max-width:calc(100vw - var(--space-4,1rem))}.tool-bar{padding:var(--space-1)}.nav-btn::part(button){min-width:44px;height:42px;padding:var(--space-1) var(--space-2)}.nav-btn span:not(.nav-badge):not(.nav-btn-content){font-size:9px}}@media (any-pointer:coarse){.nav-btn::part(button){min-width:44px;height:auto;min-height:44px}}@media (height<30em){.nav-btn span:not(.nav-badge):not(.nav-btn-content){display:none}}`})))()}var y;function b(){return(b=e((()=>{m(),i(),o(),g(),l(),f(),v(),y=class extends n{constructor(...e){super(...e),this.items=[],this.sections=[],this.orientation=`horizontal`,this.position=`bottom`,this.compact=!1}static{this.styles=[t(u),t(d),t(_)]}get computedSections(){return this.sections&&this.sections.length>0?this.sections:this.items&&this.items.length>0?[{items:this.items}]:[]}render(){let e=this.orientation===`vertical`,t=e?this.position===`left`?`left`:`right`:this.position===`top`?`top`:`bottom`;return r`
      <div class="tool-nav-wrapper pos-${t} ${e?`vertical`:`horizontal`}">
        <div class="tool-slot">
          <slot name="start"></slot>
        </div>

        <nav class="tool-bar" role="navigation">
          ${h(this.computedSections,(e,t)=>e.id??`sec-${t}`,(e,t)=>r`
              ${p(t>0,()=>r`<div class="section-divider" role="separator"></div>`)}
              <ul class="nav-list" role="list">
                ${h(e.items,e=>e.id,e=>r`
                    <li role="none">
                      <button-input
                        type="button"
                        appearance=${e.active?`primary`:`secondary`}
                        variant="ghost"
                        class="nav-btn ${e.active?`active`:``}"
                        ?disabled=${e.disabled}
                        label=${e.label??e.id}
                        title=${e.label??e.id}
                        @click=${()=>this.onItemClick(e)}
                      >
                        <span class="nav-btn-content">
                          <i class=${e.icon}></i>
                          ${p(!this.compact&&e.label,()=>r`<span>${e.label}</span>`)}
                          ${p(e.badge!==void 0&&e.badge!==null,()=>r`<span class="nav-badge">${e.badge}</span>`)}
                        </span>
                      </button-input>
                    </li>
                  `)}
              </ul>
            `)}
        </nav>

        <div class="tool-slot">
          <slot name="end"></slot>
        </div>
      </div>
    `}onItemClick(e){e.disabled||(e.action?.(),this.dispatchEvent(new CustomEvent(`select`,{bubbles:!0,composed:!0,detail:{item:e}})))}},c([s({type:Array})],y.prototype,`items`,void 0),c([s({type:Array})],y.prototype,`sections`,void 0),c([s({type:String,reflect:!0})],y.prototype,`orientation`,void 0),c([s({type:String,reflect:!0})],y.prototype,`position`,void 0),c([s({type:Boolean,reflect:!0})],y.prototype,`compact`,void 0),y=c([a(`tool-bar`)],y)})))()}var x,S,C,w,T;function E(){return(E=e((()=>{b(),i(),x={title:`Widgets/ToolBar`,component:`tool-bar`,tags:[`autodocs`],argTypes:{items:{control:`object`,description:`Flache Liste einzelner Aktions-Einträge`},sections:{control:`object`,description:`Gruppierte Sektionen mit Trennlinien`},orientation:{control:`select`,options:[`horizontal`,`vertical`],description:`Ausrichtung der Aktionsleiste`},position:{control:`select`,options:[`bottom`,`top`,`left`,`right`],description:`Positionierung der Leiste am Bildschirmrand`},compact:{control:`boolean`,description:`Blendet Textbeschriftungen aus und zeigt nur Icons und Badges`}},args:{items:[],sections:[{id:`main`,items:[{id:`dashboard`,label:`Übersicht`,icon:`fa-solid fa-house`,active:!0},{id:`console`,label:`Konsole`,icon:`fa-solid fa-terminal`},{id:`files`,label:`Dateien`,icon:`fa-solid fa-folder`,badge:3}]},{id:`actions`,items:[{id:`settings`,label:`Einstellungen`,icon:`fa-solid fa-gear`},{id:`stop`,label:`Stoppen`,icon:`fa-solid fa-power-off`,disabled:!0}]}],orientation:`horizontal`,position:`bottom`,compact:!1},render:e=>r`
    <div style="height: 260px; position: relative;">
      <tool-bar
        .items=${e.items}
        .sections=${e.sections}
        orientation=${e.orientation}
        position=${e.position}
        ?compact=${e.compact}
      ></tool-bar>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Navigations- und Aktionsleiste (`<tool-bar>`)."}}}},S={},C={args:{compact:!0}},w={args:{orientation:`vertical`,position:`left`}},T=[`defaultStory`,`compactMode`,`verticalLeft`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    compact: true
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: "vertical",
    position: "left"
  }
}`,...w.parameters?.docs?.source}}}})))()}E();export{T as __namedExportsOrder,C as compactMode,x as default,S as defaultStory,w as verticalLeft};