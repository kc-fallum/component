import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";import{h as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-CU8-gcmF.js";import{i as u,r as d,t as f}from"./query-DOHNhzf6.js";import{n as p,t as m}from"./base.widget-CxTAkUTo.js";import{n as h}from"./when-WXBWJpxe.js";import{n as g,t as _}from"./repeat-CglREpl3.js";import{n as v}from"./map-zJDtNh_9.js";import{n as y,t as b}from"./class-map-Cs4I5aWJ.js";function x(e){return(t,n)=>d(t,n,{get(){return(this.renderRoot??(S??=document.createDocumentFragment())).querySelectorAll(e)}})}var S;function C(){return(C=e((()=>{u()})))()}var w;function T(){return(T=e((()=>{w=`:host{--carousel-item-width:100%;width:-webkit-fill-available;width:-moz-available;width:stretch;display:block}.carousel-container{flex-direction:column;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex;position:relative}.carousel-root{align-items:flex-start;gap:var(--space-4);width:-webkit-fill-available;width:-moz-available;width:stretch;margin-top:var(--space-2);scroll-behavior:smooth;scroll-snap-type:x mandatory;touch-action:pan-x pan-y;scrollbar-width:none;-ms-overflow-style:none;flex-direction:row;display:flex;overflow:auto hidden}.carousel-root::-webkit-scrollbar{display:none}.carousel-item{height:auto;max-height:var(--carousel-min-child-height);scroll-snap-align:var(--carousel-snap-align,start);scroll-snap-stop:always;flex-direction:column;flex:0 0 var(--carousel-item-width);scrollbar-width:thin;scrollbar-color:var(--color-scrollbar) transparent;box-sizing:border-box;display:flex;overflow:hidden auto;width:var(--carousel-item-width)!important;min-width:var(--carousel-item-width)!important}.carousel-item::-webkit-scrollbar{width:4px}.carousel-item::-webkit-scrollbar-thumb{background-color:var(--color-scrollbar);border-radius:var(--radius-full)}::slotted(*){width:-webkit-fill-available;width:-moz-available;width:stretch;min-height:100%;height:var(--carousel-slotted-height,max-content);display:block}.carousel-nav-btn{z-index:20;border-radius:var(--radius-full);background-color:var(--color-super-raised-bg);border:1px solid var(--color-border);width:36px;height:36px;color:var(--color-text-primary);box-shadow:var(--shadow-md);cursor:pointer;opacity:.85;justify-content:center;align-items:center;transition:all .2s;display:flex;position:absolute;top:50%;transform:translateY(-50%)}@media (hover:hover) and (pointer:fine){.carousel-nav-btn:hover{opacity:1;background-color:var(--color-raised-bg);transform:translateY(-50%)scale(1.08)}}.carousel-nav-btn:focus-visible,.carousel-dot:focus-visible,.carousel-root:focus-visible{outline:2px solid var(--color-identity);outline-offset:2px}.visually-hidden{clip:rect(0, 0, 0, 0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@media (prefers-reduced-motion:reduce){.carousel-root{scroll-behavior:auto}}.carousel-nav-btn.prev{left:var(--space-2,.5rem)}.carousel-nav-btn.next{right:var(--space-2,.5rem)}.carousel-dots{justify-content:center;align-items:center;gap:var(--space-2,.5rem);margin-top:var(--space-3,.75rem);margin-bottom:calc(var(--space-3,.75rem) - var(--space-6,1.5rem));flex-direction:row;width:-webkit-fill-available;width:-moz-available;width:stretch;padding:0;display:flex}.carousel-dot{border-radius:var(--radius-full);background-color:var(--color-border);cursor:pointer;border:none;width:8px;height:8px;padding:0;transition:all .25s cubic-bezier(.4,0,.2,1)}@media (hover:hover) and (pointer:fine){.carousel-dot:hover{background-color:var(--color-text-secondary)}}.carousel-dot.active{border-radius:var(--radius-full);background-color:var(--color-identity);width:24px}@media (any-pointer:coarse){.carousel-nav-btn{width:44px;height:44px}.carousel-dots{gap:0}.carousel-dot{box-sizing:content-box;background-clip:content-box;padding:18px}.carousel-dot.active{padding:18px 10px}}`})))()}var E;function D(){return(D=e((()=>{i(),s(),b(),_(),p(),T(),E=class extends m{constructor(...e){super(...e),this.className=``,this.items=[],this.showNav=!1,this.showDots=!0,this.activeIndex=0}static{this.styles=[...m.styles,n(w)]}firstUpdated(){this.resizeObserver=new ResizeObserver(()=>this.updateHeight()),this.slots.forEach(e=>this.observeSlotted(e)),this.selectedId&&setTimeout(()=>this.scrollToItem(String(this.selectedId)),100)}updated(e){e.has(`selectedId`)&&this.selectedId&&this.items[this.activeIndex]?.id!==this.selectedId&&this.scrollToItem(String(this.selectedId))}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}render(){let e=this.items.length>1,t=this.options?.arrows===void 0?this.showNav||e:!!this.options.arrows,n=this.options?.dots===void 0?e&&this.showDots:!!this.options.dots;return r`
      <div
        class="carousel-container relative w-full h-full group"
        role="region"
        aria-roledescription="carousel"
        aria-label="Karussell"
      >
        ${h(t,()=>r`
            <button
              type="button"
              class="carousel-nav-btn prev"
              aria-label="Vorheriges Element"
              @click=${this.scrollPrev}
            >
              <i class="fa-solid fa-chevron-left"></i>
            </button>
          `)}

        <div
          class="carousel-root flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 ${this.className} scrollbar-hide"
          style="scrollbar-width: none;"
          tabindex="0"
          aria-label="Elemente"
          @scroll=${this.handleScroll}
        >
          ${this.items.length>0?g(this.items,e=>e.id,e=>r`
                    <div
                      class="carousel-item snap-center shrink-0 w-full"
                      role="group"
                      aria-roledescription="slide"
                      aria-label="${this.items.indexOf(e)+1} von ${this.items.length}"
                    >
                      <slot name="${e.id}" @slotchange=${this.handleSlotChange}></slot>
                    </div>
                  `):r`
                  <div class="carousel-item snap-center shrink-0 w-full" role="group">
                    <slot @slotchange=${this.handleSlotChange}></slot>
                  </div>
                `}
        </div>

        ${h(t,()=>r`
            <button type="button" class="carousel-nav-btn next" aria-label="Nächstes Element" @click=${this.scrollNext}>
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          `)}
        ${h(n,()=>r`
            <div class="carousel-dots">
              ${v(this.items,(e,t)=>r`
                  <button
                    type="button"
                    class=${y({"carousel-dot":!0,active:t===this.activeIndex})}
                    aria-label="Zu Element ${t+1} wechseln"
                    @click=${()=>this.scrollToIndex(t)}
                  ></button>
                `)}
            </div>
          `)}
        <p class="visually-hidden" aria-live="polite">
          ${this.items.length>0?`Element ${this.activeIndex+1} von ${this.items.length}`:``}
        </p>
      </div>
    `}scrollToIndex(e){if(!this.carouselRoot)return;let t=Array.from(this.carouselRoot.querySelectorAll(`.carousel-item`))[e];if(t){this.activeIndex=e;let n=t.offsetLeft-this.carouselRoot.offsetLeft;this.carouselRoot.scrollTo({left:n,behavior:`smooth`}),this.items[e]&&(this.selectedId=this.items[e].id,this.dispatchEvent(new CustomEvent(`change`,{detail:{id:this.selectedId,index:e},bubbles:!0,composed:!0})))}}scrollToItem(e){let t=this.items.findIndex(t=>t.id===e);t!==-1&&this.scrollToIndex(t)}scrollPrev(e){e.stopPropagation(),this.activeIndex>0?this.scrollToIndex(this.activeIndex-1):this.scrollToIndex(this.items.length-1)}scrollNext(e){e.stopPropagation(),this.activeIndex<this.items.length-1?this.scrollToIndex(this.activeIndex+1):this.scrollToIndex(0)}handleScroll(){this.scrollTimeout&&clearTimeout(this.scrollTimeout),this.scrollTimeout=setTimeout(()=>{this.detectActiveItem()},50)}detectActiveItem(){if(!this.carouselRoot)return;let e=Array.from(this.carouselRoot.querySelectorAll(`.carousel-item`));if(e.length===0)return;let t=this.carouselRoot.scrollLeft+this.carouselRoot.clientWidth/2,n=0,r=1/0;if(e.forEach((e,i)=>{let a=e.offsetLeft+e.offsetWidth/2,o=Math.abs(t-a);o<r&&(r=o,n=i)}),this.activeIndex!==n){this.activeIndex=n;let e=this.items[n];e&&(this.selectedId=e.id,this.dispatchEvent(new CustomEvent(`change`,{detail:{id:e.id,index:n},bubbles:!0,composed:!0})))}}handleSlotChange(e){let t=e.target;this.observeSlotted(t)}observeSlotted(e){e.assignedElements().forEach(e=>this.resizeObserver?.observe(e)),this.updateHeight()}updateHeight(){let e=1/0;if(this.slots.forEach(t=>{t.assignedElements().forEach(t=>{let n=t.scrollHeight;n>0&&n<e&&(e=n)})}),e!==1/0&&e>0){let t=`${e}px`;this.style.getPropertyValue(`--carousel-min-child-height`)!==t&&window.requestAnimationFrame(()=>{this.isConnected&&this.style.setProperty(`--carousel-min-child-height`,t)})}}},l([c({type:String})],E.prototype,`className`,void 0),l([c({type:Array})],E.prototype,`items`,void 0),l([c({type:Boolean})],E.prototype,`showNav`,void 0),l([c({type:Boolean})],E.prototype,`showDots`,void 0),l([c({type:Object})],E.prototype,`options`,void 0),l([c({type:String})],E.prototype,`selectedId`,void 0),l([a()],E.prototype,`activeIndex`,void 0),l([x(`slot`)],E.prototype,`slots`,void 0),l([f(`.carousel-root`)],E.prototype,`carouselRoot`,void 0),E=l([o(`carousel-widget`)],E)})))()}var O=t({__namedExportsOrder:()=>M,default:()=>k,defaultStory:()=>A,withoutDots:()=>j}),k,A,j,M;function N(){return(N=e((()=>{D(),i(),k={title:`Compositores/Container/Carousel`,component:`carousel-widget`,tags:[`autodocs`],argTypes:{className:{control:`text`,description:`Zusätzliche CSS-Klassen für den scrollbaren Slide-Container`},items:{control:`object`,description:`Liste der Slides; jede ID entspricht einem benannten Slot`},showNav:{control:`boolean`,description:`Erzwingt die Anzeige der Navigationspfeile`},showDots:{control:`boolean`,description:`Steuert die Anzeige der Statuspunkte unterhalb der Slides`},options:{control:`object`,description:`Detailkonfiguration für Pfeile, Punkte und Linien`},selectedId:{control:`text`,description:`Kennung des aktiv ausgewählten Slides`}},args:{className:``,items:[{id:`slide-1`},{id:`slide-2`},{id:`slide-3`}],showNav:!0,showDots:!0,options:void 0,selectedId:`slide-1`},render:e=>{let t=e.items??[];return r`
      <carousel-widget
        className=${e.className}
        .items=${t}
        ?showNav=${e.showNav}
        ?showDots=${e.showDots}
        .options=${e.options}
        selectedId=${e.selectedId}
      >
        ${t.map((e,t)=>r`
            <div
              slot=${e.id}
              style="min-width: 280px; padding: 24px; border-radius: 12px; background: var(--color-surface-elevated, #1e293b); color: var(--color-text-primary, #f8fafc); border: 1px solid var(--color-border, #334155);"
            >
              <h4 style="margin: 0 0 8px 0;">Kegelabend #${t+1}</h4>
              <p style="margin: 0; opacity: 0.8;">Übersicht und Ergebnisse für Slide "${e.id}".</p>
            </div>
          `)}
      </carousel-widget>
    `},parameters:{docs:{description:{component:"Storybook-Metadaten für das Karussell-Widget `carousel-widget` ({@link CarouselWidget})."}}}},A={},j={args:{showDots:!1,selectedId:`slide-2`}},M=[`defaultStory`,`withoutDots`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{}`,...A.parameters?.docs?.source},description:{story:`Standard-Story für das Karussell-Widget mit drei Slides, Pfeilen und Navigationspunkten.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    showDots: false,
    selectedId: "slide-2"
  }
}`,...j.parameters?.docs?.source},description:{story:`Variante ohne Statuspunkte und mit vorausgewähltem zweitem Slide.`,...j.parameters?.docs?.description}}}})))()}export{N as n,C as r,O as t};