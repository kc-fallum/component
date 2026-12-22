import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-C5SDOzcf.js";import{n as c,t as l}from"./base.widget-CxTAkUTo.js";import{n as u}from"./when-WXBWJpxe.js";import{n as d}from"./map-zJDtNh_9.js";import{n as f,t as p}from"./class-map-Cs4I5aWJ.js";var m;function h(){return(h=e((()=>{m=`:host{margin-left:var(--space-2);min-width:0;display:block}.breadcrumb-container{align-items:center;gap:var(--space-2);font-family:inherit;font-size:var(--text-base);white-space:nowrap;scrollbar-width:none;background-color:#0000;display:flex;overflow-x:auto}.breadcrumb-container::-webkit-scrollbar{display:none}.breadcrumb-item{cursor:pointer;color:var(--color-text-primary);font-weight:var(--font-semibold);align-items:center;gap:var(--space-2);background-color:#0000;padding:0;display:flex}.breadcrumb-item.last{cursor:default;color:var(--color-text-secondary);font-weight:var(--font-regular)}@media (hover:hover) and (pointer:fine){.breadcrumb-item:hover{color:var(--color-text-primary);background-color:#0000;text-decoration:underline}.breadcrumb-item.last:hover{color:var(--color-text-secondary);background-color:#0000;text-decoration:none}}@media (any-pointer:coarse){.breadcrumb-item{min-height:44px}}.breadcrumb-separator{color:var(--color-text-secondary);font-size:var(--text-sm);align-items:center;display:flex}`})))()}var g;function _(){return(_=e((()=>{r(),a(),p(),c(),h(),g=class extends l{constructor(...e){super(...e),this.items=[]}static{this.styles=[...l.styles,t(m)]}render(){return n`
      <div class="breadcrumb-container">
        ${d(this.items,(e,t)=>{let r=t===this.items.length-1;return n`
            <div
              class=${f({"breadcrumb-item":!0,last:r})}
              @click=${()=>!r&&this.handleClick(e.value)}
            >
              ${u(e.icon,()=>n`<i class="${e.icon}"></i>${u(e.label,()=>` `)}`)} ${e.label}
            </div>
            ${u(!r,()=>n`<div class="breadcrumb-separator"><i class="fa-solid fa-angle-right"></i></div>`)}
          `})}
      </div>
    `}handleClick(e){this.dispatchEvent(new CustomEvent(`change`,{detail:e}))}},s([o({type:Array})],g.prototype,`items`,void 0),g=s([i(`breadcrumb-widget`)],g)})))()}var v,y,b,x,S;function C(){return(C=e((()=>{_(),r(),v={title:`Widgets/Breadcrumb`,component:`breadcrumb-widget`,tags:[`autodocs`],argTypes:{items:{control:`object`,description:`Liste der Breadcrumb-Elemente mit label, value und optionalem icon`}},args:{items:[{label:`Startseite`,value:`/`,icon:`fa-solid fa-house`},{label:`Dashboard`,value:`/dashboard`,icon:`fa-solid fa-chart-line`},{label:`Einstellungen`,value:`/dashboard/settings`,icon:`fa-solid fa-gear`}]},render:e=>n`<breadcrumb-widget .items=${e.items}></breadcrumb-widget>`,parameters:{docs:{description:{component:"Storybook-Konfiguration für die Breadcrumb-Navigation (`<breadcrumb-widget>`)."}}}},y={},b={args:{items:[{label:`Verein`,value:`/verein`},{label:`Mitglieder`,value:`/verein/mitglieder`},{label:`Profil bearbeiten`,value:`/verein/mitglieder/edit`}]}},x={args:{items:[{label:`Home`,value:`/`,icon:`fa-solid fa-house`},{label:`Spiele`,value:`/games`},{label:`Saison 2026`,value:`/games/2026`},{label:`Spieltag 12`,value:`/games/2026/12`},{label:`Detailansicht`,value:`/games/2026/12/detail`}]}},S=[`defaultStory`,`textOnly`,`deepHierarchy`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Verein",
      value: "/verein"
    }, {
      label: "Mitglieder",
      value: "/verein/mitglieder"
    }, {
      label: "Profil bearbeiten",
      value: "/verein/mitglieder/edit"
    }] satisfies BreadcrumbItem[]
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Home",
      value: "/",
      icon: "fa-solid fa-house"
    }, {
      label: "Spiele",
      value: "/games"
    }, {
      label: "Saison 2026",
      value: "/games/2026"
    }, {
      label: "Spieltag 12",
      value: "/games/2026/12"
    }, {
      label: "Detailansicht",
      value: "/games/2026/12/detail"
    }] satisfies BreadcrumbItem[]
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{S as __namedExportsOrder,x as deepHierarchy,v as default,y as defaultStory,b as textOnly};