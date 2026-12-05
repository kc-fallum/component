import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{i as t,p as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-cH5y2Btd.js";import{n as l,t as u}from"./base.widget-DeLx3HRP.js";import{n as d}from"./when-WXBWJpxe.js";import{r as f,t as p}from"./if-defined-C_V-C1Ku.js";import{m,p as h,r as g,t as _,u as v}from"./lib-DLbjoKMJ.js";var y;function b(){return(b=e((()=>{_(),m(),i(),o(),p(),l(),y=class extends u{constructor(...e){super(...e),this.spielerId=``,this.playerName=`Avatar`,this.url=``,this.hasImageError=!1,this.avatarsQuery=h(this,()=>g.allAvatars(),v)}static{this.styles=[...u.styles,n`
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
    `]}get avatarUrl(){if(this.url)return this.url;let e=this.avatarsQuery.current.data??[];return(this.spielerId?e.find(e=>e.spielerId===this.spielerId):void 0)?.url||``}updated(e){(e.has(`url`)||e.has(`spielerId`))&&(this.hasImageError=!1)}render(){let e=this.avatarUrl;return r`
      ${d(this.icon,()=>r`
          <span
            class="avatar-badge"
            style=${f(this.iconColor?`color: ${this.iconColor};`:void 0)}
          >
            <i class="${this.icon}"></i>
          </span>
        `)}
      <div class="avatar-inner">
        ${d(e&&!this.hasImageError,()=>r`<img
              loading="lazy"
              src="${e}"
              alt="${this.playerName}"
              class="avatar-img"
              @error=${this.handleImageError}
            />`,()=>r`<i class="fa-regular fa-user"></i>`)}
      </div>
    `}handleImageError(){this.hasImageError=!0}},c([s({type:String})],y.prototype,`spielerId`,void 0),c([s({type:String})],y.prototype,`playerName`,void 0),c([s({type:String})],y.prototype,`url`,void 0),c([s({type:String})],y.prototype,`icon`,void 0),c([s({type:String})],y.prototype,`iconColor`,void 0),c([s({type:Boolean,state:!0})],y.prototype,`hasImageError`,void 0),y=c([a(`avatar-widget`)],y)})))()}var x,S,C,w,T;function E(){return(E=e((()=>{b(),i(),x={title:`Widgets/Avatar`,component:`avatar-widget`,tags:[`autodocs`],argTypes:{spielerId:{control:`text`,description:`Kennung des Spielers zur Suche im Avatar-Cache`},playerName:{control:`text`,description:`Spielername für den Alternativtext des Bildes`},url:{control:`text`,description:`Optionale direkte Bild-URL des Profilbilds`},icon:{control:`text`,description:`FontAwesome-Icon-Klasse für das Badge oberhalb des Avatars`},iconColor:{control:`color`,description:`Farbe des optionalen Badge-Icons`}},args:{spielerId:`123`,playerName:`Max Mustermann`,url:`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,icon:``,iconColor:``},render:e=>r`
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
  `,parameters:{docs:{description:{component:"Storybook-Konfiguration für das Profilbild-Widget (`<avatar-widget>`)."}}}},S={},C={args:{icon:`fa-solid fa-crown`,iconColor:`#f59e0b`}},w={args:{spielerId:``,playerName:`Gast`,url:``}},T=[`defaultStory`,`withBadge`,`fallbackIcon`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    icon: "fa-solid fa-crown",
    iconColor: "#f59e0b"
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    spielerId: "",
    playerName: "Gast",
    url: ""
  }
}`,...w.parameters?.docs?.source}}}})))()}E();export{T as __namedExportsOrder,x as default,S as defaultStory,w as fallbackIcon,C as withBadge};