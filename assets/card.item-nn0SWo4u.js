import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{l as i,r as a,s as o,t as s}from"./decorate-DecBq06V.js";import{n as c,t as l}from"./base.widget-DSGq0O7b.js";import{n as u}from"./when-WXBWJpxe.js";var d;function f(){return(f=e((()=>{d=`:host{box-sizing:border-box;--card-header-bg:var(--color-raised-bg);--card-header-border-bottom:var(--border-width) solid var(--color-border);width:100%;display:block;container-type:inline-size}.container{background:var(--color-super-raised-bg);border:var(--border-width) solid var(--color-border);border-radius:var(--radius-xl);padding:var(--card-padding,0);gap:var(--card-gap,0);box-sizing:border-box;flex-direction:column;width:100%;height:100%;display:flex;overflow:hidden}.card-content{flex-direction:column;flex:auto;min-width:0;display:flex;overflow-y:visible}.card-content ::slotted([slot=content]){flex:auto;min-width:0;max-width:100%}:host([size=small]) .container{max-width:24rem;margin-inline:auto}:host([size=default]) .container{max-width:28rem;margin-inline:auto}:host([size=big]) .container{max-width:42rem;margin-inline:auto}.card-image{width:100%;display:block;position:relative}.card-image img{object-fit:cover;width:100%;max-height:200px;display:block}.header{background:var(--card-header-bg);padding:var(--card-header-padding,var(--space-3) var(--space-5));justify-content:space-between;align-items:var(--card-header-align,center);border-bottom:var(--card-header-border-bottom);display:flex}:host([variant=ghost]){--card-header-bg:transparent;--card-header-border-bottom:none}:host([variant=ghost]) .container{border:none}:host([variant=ghost]) .header{padding:0}.header-left{flex:1;min-width:0;display:flex}.header-info{flex-direction:column;justify-content:center;min-width:0;display:flex;overflow:hidden}.header-right{padding-left:var(--space-4);flex-shrink:0;margin-left:auto}.header-title{color:var(--color-text-primary);font-size:var(--card-title-font-size,var(--text-base));font-weight:var(--card-title-font-weight,var(--font-bold));line-height:var(--card-title-line-height,inherit);text-overflow:ellipsis;white-space:var(--card-title-white-space,nowrap);overflow-wrap:var(--card-title-overflow-wrap,normal);margin:0;overflow:hidden}.header-title--large{font-size:var(--card-title-large-font-size,var(--text-lg))}.header-description,::slotted([slot=description]){color:var(--color-text-secondary);font-size:var(--text-sm);margin:0;margin-top:var(--space-1);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.card-footer{align-items:center;padding-top:0;display:flex}`})))()}var p;function m(){return(m=e((()=>{r(),a(),c(),f(),p=class extends l{constructor(...e){super(...e),this.title=``,this.description=``,this.className=``,this.variant=`primary`}static{this.styles=[...l.styles,t(d)]}render(){return n`
      <div class="container ${this.size?`size-${this.size}`:``} ${this.className}">
        <slot name="cover">
          ${u(this.image,()=>n`
              <div class="card-image">
                <img src="${this.image}" alt="${this.title||`Card Image`}" loading="lazy" />
                <slot name="image-overlay"></slot>
              </div>
            `)}
        </slot>

        ${u(this.title||this.description,()=>n`
            <div class="header">
              <slot name="header">
                <div class="header-left">
                  <slot name="badge"></slot>
                  <div class="header-info">
                    <h2 class="header-title ${this.description?``:`header-title--large`}">${this.title}</h2>
                    <slot name="description">
                      ${u(this.description,()=>n`<p class="header-description">${this.description}</p>`)}
                    </slot>
                  </div>
                </div>
                <div class="header-right">
                  <slot name="action"></slot>
                </div>
              </slot>
            </div>
          `,()=>n`<slot name="header"></slot>`)}

        <div class="card-content">
          <slot name="content"></slot>
        </div>

        <slot name="footer"></slot>
      </div>
    `}},s([o({type:String})],p.prototype,`title`,void 0),s([o({type:String})],p.prototype,`description`,void 0),s([o({type:String,reflect:!0})],p.prototype,`size`,void 0),s([o({type:String})],p.prototype,`className`,void 0),s([o({type:String,reflect:!0})],p.prototype,`variant`,void 0),s([o({type:String})],p.prototype,`image`,void 0),p=s([i(`card-item`)],p)})))()}export{m as t};