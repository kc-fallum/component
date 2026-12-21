import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,p as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-BHZA_I2j.js";import{t as l}from"./query-DOHNhzf6.js";import{n as u,t as d}from"./base.widget-Cg9y5k8x.js";import{n as f}from"./when-WXBWJpxe.js";import{r as p,t as m}from"./if-defined-C_V-C1Ku.js";import{n as h,t as g}from"./class-map-Cs4I5aWJ.js";import{f as _,g as v,h as y,r as b,t as x}from"./lib-Cm5Ip9Y1.js";import{t as S}from"./image-preview.widget-l4AdiC8S.js";var C;function w(){return(w=e((()=>{x(),v(),i(),o(),g(),m(),u(),S(),C=class extends d{constructor(...e){super(...e),this.spielerId=``,this.playerName=`Avatar`,this.url=``,this.noPreview=!1,this.hasImageError=!1,this.avatarsQuery=y(this,()=>b.allAvatars(),_)}static{this.styles=[...d.styles,n`
      :host {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: stretch;
        height: 100%;
        border-radius: inherit;
        overflow: visible;
        color: var(--color-text-secondary);
      }

      .avatar-inner {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        border-radius: inherit;
        overflow: hidden;
      }

      .avatar-inner.previewable {
        cursor: pointer;
      }

      img {
        border-radius: inherit;
        overflow: hidden;
        width: stretch;
        height: 100%;
        object-fit: cover;
        display: block;
        aspect-ratio: 1/1;
      }

      .avatar-badge {
        position: absolute;
        top: -12px;
        left: 50%;
        transform: translateX(-50%);
        color: var(--color-warning, #f59e0b);
        font-size: var(--text-base, 1rem);
        line-height: 1;
        pointer-events: none;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `]}get avatarUrl(){if(this.url)return this.url;let e=this.avatarsQuery.current.data??[];return(this.spielerId?e.find(e=>e.spielerId===this.spielerId):void 0)?.url||``}updated(e){(e.has(`url`)||e.has(`spielerId`))&&(this.hasImageError=!1)}render(){let e=this.avatarUrl,t=!this.noPreview&&!(!e||this.hasImageError);return r`
      ${f(this.icon,()=>r`
          <span class="avatar-badge" style=${p(this.iconColor?`color: ${this.iconColor};`:void 0)}>
            <i class="${this.icon}"></i>
          </span>
        `)}
      <div
        class=${h({"avatar-inner":!0,previewable:t})}
        @click=${e=>this.handleAvatarClick(e)}
      >
        ${f(e&&!this.hasImageError,()=>r`<img
              loading="lazy"
              src="${e}"
              alt="${this.playerName}"
              class="avatar-img"
              @error=${this.handleImageError}
            />`,()=>r`<i class="fa-regular fa-user"></i>`)}
      </div>
      ${f(t,()=>r`<image-preview
            .src=${e}
            .title=${this.playerName||`Profilbild`}
            .alt=${this.playerName}
          ></image-preview>`)}
    `}handleAvatarClick(e){let t=this.avatarUrl;this.noPreview||!t||this.hasImageError||(e.preventDefault(),e.stopPropagation(),this.imagePreview?.open({src:t,title:this.playerName||`Profilbild`,alt:this.playerName||`Avatar`}))}handleImageError(){this.hasImageError=!0}},c([s({type:String})],C.prototype,`spielerId`,void 0),c([s({type:String})],C.prototype,`playerName`,void 0),c([s({type:String})],C.prototype,`url`,void 0),c([s({type:String})],C.prototype,`icon`,void 0),c([s({type:String})],C.prototype,`iconColor`,void 0),c([s({type:Boolean,attribute:`no-preview`,reflect:!0})],C.prototype,`noPreview`,void 0),c([s({type:Boolean,state:!0})],C.prototype,`hasImageError`,void 0),c([l(`image-preview`)],C.prototype,`imagePreview`,void 0),C=c([a(`avatar-widget`)],C)})))()}var T,E,D,O,k;function A(){return(A=e((()=>{w(),i(),T={title:`Widgets/Avatar`,component:`avatar-widget`,tags:[`autodocs`],argTypes:{spielerId:{control:`text`,description:`Kennung des Spielers zur Suche im Avatar-Cache`},playerName:{control:`text`,description:`Spielername für den Alternativtext des Bildes`},url:{control:`text`,description:`Optionale direkte Bild-URL des Profilbilds`},icon:{control:`text`,description:`FontAwesome-Icon-Klasse für das Badge oberhalb des Avatars`},iconColor:{control:`color`,description:`Farbe des optionalen Badge-Icons`}},args:{spielerId:`123`,playerName:`Max Mustermann`,url:`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,icon:``,iconColor:``},render:e=>r`
    <div
      style="margin-top: 16px; width: 56px; height: 56px; border-radius: 50%; border: 1px solid var(--color-border, #ccc); background: var(--surface-2, #e5e7eb); display: flex; align-items: center; justify-content: center; font-size: 22px;"
    >
      <avatar-widget
        spielerId=${e.spielerId||``}
        playerName=${e.playerName||`Avatar`}
        url=${e.url||``}
        icon=${e.icon||t}
        iconColor=${e.iconColor||t}
      ></avatar-widget>
    </div>
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Profilbild-Widget (`<avatar-widget>`)."}}}},E={},D={args:{icon:`fa-solid fa-crown`,iconColor:`#f59e0b`}},O={args:{spielerId:``,playerName:`Gast`,url:``}},k=[`defaultStory`,`withBadge`,`fallbackIcon`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    icon: "fa-solid fa-crown",
    iconColor: "#f59e0b"
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    spielerId: "",
    playerName: "Gast",
    url: ""
  }
}`,...O.parameters?.docs?.source}}}})))()}A();export{k as __namedExportsOrder,T as default,E as defaultStory,O as fallbackIcon,D as withBadge};