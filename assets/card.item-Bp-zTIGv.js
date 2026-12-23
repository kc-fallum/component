import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{l as a,r as o,s,t as c}from"./decorate-DLFAxk7x.js";import{n as l,t as u}from"./base.widget-CawH3DC2.js";import{n as d}from"./when-WXBWJpxe.js";var f;function p(){return(p=e((()=>{f=`:host{box-sizing:border-box;--card-header-bg:var(--color-raised-bg);--card-header-border-bottom:var(--border-width) solid var(--color-border);width:100%;display:block;container-type:inline-size}:host([subgrid]),:host(.subgrid){grid-row:span 3;grid-template-rows:subgrid;display:grid}.container{background:var(--color-super-raised-bg);border:var(--border-width) solid var(--color-border);border-radius:var(--radius-xl);box-sizing:border-box;flex-direction:column;width:100%;height:100%;display:flex;overflow:hidden}:host([subgrid]) .container,:host(.subgrid) .container{grid-row:span 3;grid-template-rows:subgrid;height:auto;display:grid}.card-content{flex-direction:column;flex:1;min-width:0;display:flex;overflow-y:visible}.card-content ::slotted([slot=content]){min-width:0;max-width:100%}:host([size=small]) .container{max-width:24rem;margin-inline:auto}:host([size=default]) .container{max-width:28rem;margin-inline:auto}:host([size=big]) .container{max-width:42rem;margin-inline:auto}.card-image{width:100%;display:block;position:relative}.card-image img{object-fit:cover;width:100%;max-height:200px;display:block}.header{background:var(--card-header-bg);padding:var(--space-3) var(--space-5);border-bottom:var(--card-header-border-bottom);justify-content:space-between;align-items:center;display:flex}:host([variant=ghost]){--card-header-bg:transparent;--card-header-border-bottom:none}:host([variant=ghost]) .container{border:none}:host([variant=ghost]) .header{padding:0}.header-left{flex:1;min-width:0;display:flex}.header-info{flex-direction:column;justify-content:center;min-width:0;display:flex;overflow:hidden}.header-right{padding-left:var(--space-4);flex-shrink:0;margin-left:auto}.header-title{color:var(--color-text-primary);font-size:var(--card-title-font-size,var(--text-base));font-weight:var(--font-bold);text-overflow:ellipsis;white-space:nowrap;margin:0;overflow:hidden}.header-title--large{font-size:var(--card-title-large-font-size,var(--text-lg))}.header-description,::slotted([slot=description]){color:var(--color-text-secondary);font-size:var(--text-sm);margin:0;margin-top:var(--space-1);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.card-footer{align-items:center;padding-top:0;display:flex}`})))()}var m;function h(){return(h=e((()=>{i(),o(),l(),p(),m=class extends u{constructor(...e){super(...e),this.title=``,this.description=``,this.className=``,this.variant=`primary`,this.headingLevel=2}static{this.styles=[...u.styles,t(f)]}render(){return r`
      <div class="container ${this.size?`size-${this.size}`:``} ${this.className}">
        <slot name="cover">
          ${this.image?r`
                  <div class="card-image">
                    <img src="${this.image}" alt="${this.title||`Card Image`}" loading="lazy" />
                    <slot name="image-overlay"></slot>
                  </div>
                `:n}
        </slot>

        ${d(this.title||this.description,()=>r`
            <div class="header">
              <slot name="header">
                <div class="header-left">
                  <slot name="badge"></slot>
                  <div class="header-info">
                    ${this.renderTitle()}
                    <slot name="description">
                      ${this.description?r`<p class="header-description">${this.description}</p>`:n}
                    </slot>
                  </div>
                </div>
                <div class="header-right">
                  <slot name="action"></slot>
                </div>
              </slot>
            </div>
          `,()=>r`<slot name="header"></slot>`)}

        <div class="card-content">
          <slot name="content"></slot>
        </div>

        <slot name="footer"></slot>
      </div>
    `}renderTitle(){let e=`header-title ${this.description?``:`header-title--large`}`;return this.headingLevel===3?r`<h3 class=${e}>${this.title}</h3>`:this.headingLevel===4?r`<h4 class=${e}>${this.title}</h4>`:r`<h2 class=${e}>${this.title}</h2>`}},c([s({type:String})],m.prototype,`title`,void 0),c([s({type:String})],m.prototype,`description`,void 0),c([s({type:String,reflect:!0})],m.prototype,`size`,void 0),c([s({type:String})],m.prototype,`className`,void 0),c([s({type:String,reflect:!0})],m.prototype,`variant`,void 0),c([s({type:String})],m.prototype,`image`,void 0),c([s({type:Number})],m.prototype,`headingLevel`,void 0),m=c([a(`card-item`)],m)})))()}export{h as t};