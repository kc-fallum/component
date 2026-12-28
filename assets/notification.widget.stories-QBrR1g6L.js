import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{a as i,l as a,r as o,t as s}from"./decorate-C7P0EoxO.js";import{n as c,t as l}from"./base.widget-DSGq0O7b.js";import{t as u}from"./button.input-DzoTteHX.js";import{n as d,t as f}from"./repeat-BBejGYVV.js";import{n as p,t as m}from"./class-map-Cs4I5aWJ.js";import{c as h,t as g}from"./lib-COC6JbpA.js";import{r as _,t as v}from"./style-map-lYfSEcSW.js";import{n as y,t as b}from"./choose-SBXoP0_v.js";var x;function S(){return(S=e((()=>{x=`:host{top:calc(var(--header-height,4rem) + env(safe-area-inset-top) + var(--space-4));right:var(--space-4);left:var(--space-4);z-index:9999;pointer-events:none;max-width:24rem;margin-left:auto;position:fixed}.notification-container{gap:var(--space-3);flex-direction:column;display:flex}.notification{align-items:center;gap:var(--space-3);padding:var(--space-3) var(--space-4);background:var(--color-super-raised-bg);border:1px solid var(--color-border);border-radius:var(--radius-xl);cursor:pointer;pointer-events:auto;opacity:0;transition:opacity .2s,transform .2s,border-color .15s;display:flex;position:relative;overflow:hidden;transform:translate(1rem)}.notification.visible{opacity:1;transform:translate(0)}.notification.hidden{opacity:0;pointer-events:none;transform:translate(1rem)}.notification-icon,.notification-close{flex-shrink:0;justify-content:center;align-items:center;display:inline-flex}.notification-icon{color:var(--accent,var(--color-identity));font-size:var(--text-lg)}.notification-content{gap:var(--space-1);flex-direction:column;flex:1;min-width:0;display:flex}.notification-header{font-size:var(--text-sm);font-weight:var(--font-semibold);color:var(--color-text-primary);overflow-wrap:anywhere;margin:0}.notification-description{font-size:var(--text-xs);color:var(--color-text-secondary);overflow-wrap:anywhere;margin:0}.notification-close{color:var(--color-text-secondary);border-radius:var(--radius-lg)}.notification-progress{background:var(--accent,var(--color-identity));opacity:.35;transform-origin:0;width:100%;height:2px;animation:shrink var(--duration,3s) linear forwards;position:absolute;bottom:0;left:0}@media (hover:hover) and (pointer:fine){.notification:hover{border-color:var(--color-divider-dark);border-left-color:var(--accent,var(--color-identity))}.notification-close:hover{color:var(--color-text-primary)}.notification:hover .notification-progress{animation-play-state:paused}}@keyframes shrink{0%{transform:scaleX(1)}to{transform:scaleX(0)}}`})))()}var C;function w(){return(w=e((()=>{g(),r(),o(),b(),m(),f(),v(),c(),S(),C=class extends l{constructor(...e){super(...e),this.notifications=[],this.notificationCounter=0,this.handleShowNotification=e=>{let{type:t,header:n,description:r,time:i=3e3}=e.detail,a=this.notificationCounter++,o={id:a,type:t,header:n,description:r,time:i,visible:!1};this.notifications=[...this.notifications,o],requestAnimationFrame(()=>{this.notifications=this.notifications.map(e=>e.id===a?{...e,visible:!0}:e)}),setTimeout(()=>{this.removeNotification(a)},i)}}static{this.styles=[...l.styles,t(x)]}connectedCallback(){super.connectedCallback(),window.addEventListener(`show-notification`,this.handleShowNotification)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`show-notification`,this.handleShowNotification)}render(){return n`
      <div class="notification-container" role="region" aria-label="Benachrichtigungen" aria-live="polite">
        ${d(this.notifications,e=>e.id,e=>n`
            <div
              role=${e.type===h.ERROR?`alert`:`status`}
              style=${_({"--duration":`${e.time??3e3}ms`,"--accent":`var(--color-${e.type}, var(--color-identity))`})}
              class=${p({notification:!0,[`notification-${e.type}`]:!0,visible:e.visible,hidden:!e.visible})}
              @click=${()=>this.removeNotification(e.id)}
            >
              <div class="notification-icon">
                ${y(e.type,[[h.SUCCESS,()=>n`<i class="fas fa-check-circle" aria-hidden="true"></i>`],[h.ERROR,()=>n`<i class="fas fa-exclamation-circle" aria-hidden="true"></i>`],[h.WARNING,()=>n`<i class="fas fa-exclamation-triangle" aria-hidden="true"></i>`],[h.INFO,()=>n`<i class="fas fa-info-circle" aria-hidden="true"></i>`]],()=>n`<i class="fas fa-bell" aria-hidden="true"></i>`)}
              </div>

              <div class="notification-content">
                <h2 class="notification-header">${e.header}</h2>
                <p class="notification-description">${e.description}</p>
              </div>

              <button-input
                size="icon"
                appearance="secondary"
                variant="ghost"
                class="notification-close"
                data-id="notification-close-btn"
                @click=${t=>{t.stopPropagation(),this.removeNotification(e.id)}}
                aria-label="Schließen"
              >
                <i class="fas fa-times" aria-hidden="true"></i>
              </button-input>

              <div class="notification-progress" aria-hidden="true"></div>
            </div>
          `)}
      </div>
    `}removeNotification(e){this.notifications=this.notifications.map(t=>t.id===e?{...t,visible:!1}:t),setTimeout(()=>{this.notifications=this.notifications.filter(t=>t.id!==e)},200)}},s([i()],C.prototype,`notifications`,void 0),C=s([a(`notification-widget`)],C)})))()}var T,E,D,O,k,A;function j(){return(j=e((()=>{u(),w(),g(),r(),T=e=>{window.dispatchEvent(new CustomEvent(`show-notification`,{detail:{type:e.type,header:String(e.header??``),description:String(e.description??``),time:Number(e.time??4e3)}}))},E={title:`Compositores/Layout/NotificationComponent`,component:`notification-widget`,tags:[`autodocs`],argTypes:{type:{control:`select`,options:[h.SUCCESS,h.INFO,h.WARNING,h.ERROR],description:`Meldungstyp für Icon, Akzentfarbe und ARIA-Rolle der Benachrichtigung.`},header:{control:`text`,description:`Überschrift der angezeigten Benachrichtigung.`},description:{control:`text`,description:`Ausführlicher Meldungstext unterhalb der Überschrift.`},time:{control:`number`,description:`Anzeigedauer in Millisekunden bis zum automatischen Ausblenden.`}},args:{type:h.SUCCESS,header:`Änderungen gespeichert`,description:`Der Kegeltermin am Freitag wurde erfolgreich aktualisiert.`,time:4e3},render:e=>n`
    <div style="display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center;">
      <button-input appearance="primary" variant="full" @click=${()=>T(e)}>
        Benachrichtigung anzeigen
      </button-input>
      <notification-widget></notification-widget>
    </div>
  `,parameters:{docs:{description:{component:'Storybook-Konfiguration für das Benachrichtigungs-Widget {@link NotificationComponent}\n(`<notification-widget>`). Ermöglicht das interaktive Auslösen von Toast-Benachrichtigungen\nüber das globale Fenster-Ereignis `"show-notification"`.'}}}},D={},O={args:{type:h.WARNING,header:`Eingeschränkte Verbindung`,description:`Die Synchronisierung mit dem Server dauert derzeit etwas länger.`,time:5e3}},k={args:{type:h.ERROR,header:`Speichern fehlgeschlagen`,description:`Bitte prüfe deine Eingaben und versuche es erneut.`,time:6e3}},A=[`defaultStory`,`warningStory`,`errorStory`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source},description:{story:`Standard-Story zum Auslösen einer Erfolgsmeldung über {@link NotificationComponent}.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    type: MessageType.WARNING,
    header: "Eingeschränkte Verbindung",
    description: "Die Synchronisierung mit dem Server dauert derzeit etwas länger.",
    time: 5000
  }
}`,...O.parameters?.docs?.source},description:{story:`Variante für eine Warnmeldung mit längerer Anzeigedauer.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    type: MessageType.ERROR,
    header: "Speichern fehlgeschlagen",
    description: "Bitte prüfe deine Eingaben und versuche es erneut.",
    time: 6000
  }
}`,...k.parameters?.docs?.source},description:{story:'Variante für eine Fehlermeldung mit `role="alert"`.',...k.parameters?.docs?.description}}}})))()}j();export{A as __namedExportsOrder,E as default,D as defaultStory,k as errorStory,O as warningStory};