import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-cs3atIWV.js";import{t as l}from"./button.input-B5PV19wa.js";var u;function d(){return(d=e((()=>{u=`*,:before,:after{box-sizing:border-box}:host{width:100%;height:calc(var(--header-height) + env(safe-area-inset-top,0px));z-index:var(--z-layout);line-height:var(--leading-normal);flex-shrink:0;display:block;container:header/inline-size}:host([fixed]){position:fixed;top:0;left:0;right:0}.header{width:-webkit-fill-available;width:-moz-available;width:stretch;height:calc(var(--header-height) + env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px);background-color:var(--surface-2);border-bottom:var(--border-width) solid var(--color-divider);box-shadow:var(--shadow-sm);pointer-events:auto;position:relative}.header-container{height:100%;padding-block:0;padding-inline:max(var(--space-4), env(safe-area-inset-left,0px)) max(var(--space-4), env(safe-area-inset-right,0px));max-width:var(--content-max-width);justify-content:space-between;align-items:center;margin:0 auto;display:flex}:host([fullWidth]) .header-container,:host([fullwidth]) .header-container{max-width:none}@container header (width>=48rem){.header-container{padding-inline:max(var(--space-6), env(safe-area-inset-left,0px)) max(var(--space-6), env(safe-area-inset-right,0px))}}.header-left{align-items:center;gap:var(--space-3);flex-shrink:0;height:100%;display:flex}.header-center{gap:var(--space-6);flex-direction:row;flex:1;justify-content:center;align-items:center;min-width:0;height:100%;display:none}@container header (width>=64rem){.header-center{display:flex}}.header-right{justify-content:flex-end;align-items:center;gap:var(--space-4);flex-shrink:0;height:100%;display:flex}::slotted(avatar-widget){font-size:var(--text-base);color:var(--color-gray-50);background-color:var(--color-identity);border-radius:var(--radius-full);cursor:pointer;box-shadow:var(--shadow-sm);border:1px solid var(--color-border);transition:transform var(--transition-fast), box-shadow var(--transition-fast);flex-shrink:0;justify-content:center;align-items:center;display:flex;overflow:hidden;width:2.5rem!important;min-width:2.5rem!important;height:2.5rem!important;min-height:2.5rem!important}@media (hover:hover) and (pointer:fine){::slotted(avatar-widget:hover){border-color:var(--color-text-secondary);box-shadow:var(--shadow-md)}}::slotted(avatar-widget:active){transform:scale(.97)}@media (any-pointer:coarse){::slotted(avatar-widget){width:2.75rem!important;min-width:2.75rem!important;height:2.75rem!important;min-height:2.75rem!important}}`})))()}var f;function p(){return(p=e((()=>{i(),o(),d(),f=class extends n{constructor(...e){super(...e),this.fixed=!1,this.fullWidth=!1}static{this.styles=[t(u)]}render(){return r`
      <header class="header" role="banner">
        <div class="header-container">
          <div class="header-left">
            <slot name="left"></slot>
          </div>

          <div class="header-center">
            <slot name="center"></slot>
          </div>

          <div class="header-right">
            <slot name="right"></slot>
          </div>
        </div>
      </header>
    `}},c([s({type:Boolean,reflect:!0})],f.prototype,`fixed`,void 0),c([s({type:Boolean,reflect:!0})],f.prototype,`fullWidth`,void 0),f=c([a(`header-widget`)],f)})))()}var m,h,g,_,v;function y(){return(y=e((()=>{l(),p(),i(),m={title:`Compositores/Layout/HeaderWidget`,component:`header-widget`,tags:[`autodocs`],argTypes:{fixed:{control:`boolean`,description:`Fixiert die Kopfzeile am oberen Rand des Viewports.`},fullWidth:{control:`boolean`,description:`Erstreckt den Inhaltsbereich des Headers über die volle Breite.`}},args:{fixed:!1,fullWidth:!1},render:e=>r`
    <header-widget ?fixed=${e.fixed} ?fullwidth=${e.fullWidth}>
      <div slot="left" style="display: flex; align-items: center; gap: var(--space-2);">
        <i class="fa-solid fa-bowling-ball" style="color: var(--color-identity);"></i>
        <strong style="font-size: var(--text-base);">KC Fallum</strong>
      </div>

      <nav slot="center" style="display: flex; align-items: center; gap: var(--space-5);">
        <a href="#termine" style="color: inherit; text-decoration: none;">Termine</a>
        <a href="#kasse" style="color: inherit; text-decoration: none;">Kasse</a>
        <a href="#galerie" style="color: inherit; text-decoration: none;">Galerie</a>
      </nav>

      <div slot="right" style="display: flex; align-items: center; gap: var(--space-3);">
        <button-input appearance="primary" variant="full" size="small">Anmelden</button-input>
      </div>
    </header-widget>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Header-Widget {@link HeaderWidget} (`<header-widget>`).\nDefiniert die interaktiven Steuerelemente für Fixierung und volle Breite im Kopfbereich."}}}},h={},g={args:{fullWidth:!0}},_={args:{fixed:!0}},v=[`defaultStory`,`fullWidthStory`,`fixedStory`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`Standard-Story für ein zentriertes {@link HeaderWidget} mit Logo, Navigation und Aktion.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    fullWidth: true
  }
}`,...g.parameters?.docs?.source},description:{story:`Variante des {@link HeaderWidget} über die gesamte verfügbare Breite.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    fixed: true
  }
}`,..._.parameters?.docs?.source},description:{story:`Am oberen Bildschirmrand fixierte Variante des {@link HeaderWidget}.`,..._.parameters?.docs?.description}}}})))()}y();export{v as __namedExportsOrder,m as default,h as defaultStory,_ as fixedStory,g as fullWidthStory};