import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{p as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-DecBq06V.js";import{t as c}from"./query-DOHNhzf6.js";import{n as l,t as u}from"./base.widget-DSGq0O7b.js";import{r as d,t as f}from"./if-defined-C_V-C1Ku.js";import{n as p}from"./when-WXBWJpxe.js";import{n as m,t as h}from"./class-map-Cs4I5aWJ.js";import{f as g,g as _,h as v,r as y,t as b}from"./lib-DHT2JxRv.js";import{t as x}from"./image-preview.widget-6JItYdAq.js";var S;function C(){return(C=e((()=>{b(),_(),r(),a(),h(),f(),l(),x(),S=class extends u{constructor(...e){super(...e),this.spielerId=``,this.playerName=`Avatar`,this.url=``,this.noPreview=!1,this.hasImageError=!1,this.avatarsQuery=v(this,()=>y.allAvatars(),g)}static{this.styles=[...u.styles,t`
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
    `]}get avatarUrl(){if(this.url)return this.url;let e=this.avatarsQuery.current.data??[];return(this.spielerId?e.find(e=>e.spielerId===this.spielerId):void 0)?.url||``}updated(e){(e.has(`url`)||e.has(`spielerId`))&&(this.hasImageError=!1)}render(){let e=this.avatarUrl,t=!this.noPreview&&!(!e||this.hasImageError);return n`
      ${p(this.icon,()=>n`
          <span class="avatar-badge" style=${d(this.iconColor?`color: ${this.iconColor};`:void 0)}>
            <i class="${this.icon}"></i>
          </span>
        `)}
      <div
        class=${m({"avatar-inner":!0,previewable:t})}
        @click=${e=>this.handleAvatarClick(e)}
      >
        ${p(e&&!this.hasImageError,()=>n`<img
              loading="lazy"
              src="${e}"
              alt="${this.playerName}"
              class="avatar-img"
              @error=${this.handleImageError}
            />`,()=>n`<i class="fa-regular fa-user"></i>`)}
      </div>
      ${p(t,()=>n`<image-preview .src=${e} .alt=${this.playerName}></image-preview>`)}
    `}handleAvatarClick(e){let t=this.avatarUrl;this.noPreview||!t||this.hasImageError||(e.preventDefault(),e.stopPropagation(),this.imagePreview?.open(t,this.playerName||`Avatar`))}handleImageError(){this.hasImageError=!0}},s([o({type:String})],S.prototype,`spielerId`,void 0),s([o({type:String})],S.prototype,`playerName`,void 0),s([o({type:String})],S.prototype,`url`,void 0),s([o({type:String})],S.prototype,`icon`,void 0),s([o({type:String})],S.prototype,`iconColor`,void 0),s([o({type:Boolean,attribute:`no-preview`,reflect:!0})],S.prototype,`noPreview`,void 0),s([o({type:Boolean,state:!0})],S.prototype,`hasImageError`,void 0),s([c(`image-preview`)],S.prototype,`imagePreview`,void 0),S=s([i(`avatar-widget`)],S)})))()}export{C as t};