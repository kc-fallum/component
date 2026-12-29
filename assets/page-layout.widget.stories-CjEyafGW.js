import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{a as t,h as n,n as r,s as i,t as a}from"./lit-BzOKRm_T.js";import{a as o,l as s,r as c,s as l,t as u}from"./decorate-CajjK8_Q.js";import{n as d,r as f}from"./shared.styles-g9qs7uF6.js";import{n as p,t as m}from"./base.widget-DSGq0O7b.js";import{n as h}from"./when-WXBWJpxe.js";import{t as g}from"./button.input-CmkXNq-b.js";import{n as _,t as v}from"./class-map-Cs4I5aWJ.js";import{l as y,p as b,t as x}from"./lib-C8JXWEAw.js";import{n as S,t as C}from"./form.types-BBuM4dA0.js";import{t as w}from"./sidebar.widget-CSZvnJ0s.js";import{t as T}from"./tab-widget-B1fP88cX.js";var E,D,O,k;function A(){return(A=e((()=>{x(),a(),S(),E=class{static{this.activeModals=[]}static closeAll(){let e=[...this.activeModals];this.activeModals=[],e.forEach(e=>{e.dispatchEvent(new CustomEvent(`form-close`)),document.body.contains(e)&&document.body.removeChild(e)})}static registerModal(e){this.closeAll(),this.activeModals.push(e)}static unregisterModal(e){let t=this.activeModals.indexOf(e);t>-1&&this.activeModals.splice(t,1)}},D=class{constructor(){this._title=``,this._body=``,this.cancelLabel=``,this.submitLabel=``,this.submitAppearance=`primary`,this.submitVariant=`full`,this.slotContent=null,this.modalElement=null,this.variant=`modal`}title(e){return this._title=e,this}body(e){return this._body=e,this}slot(e){return this.slotContent=e,this}canceled(e=`Abbrechen`){return this.cancelLabel=e,this}submit(e=`Speichern`,t){return this.submitLabel=e,t?.appearance&&(this.submitAppearance=t.appearance),t?.variant&&(this.submitVariant=t.variant),this}onSubmit(e){return this.submitHandler=e,this}close(){this.modalElement&&this.modalElement.dispatchEvent(new CustomEvent(`form-close`))}async buildAndShow(e=[]){return E.closeAll(),new Promise((n,r)=>{try{let r=document.createElement(`form-widget`);this.modalElement=r,r.variant=this.variant,r.modalTitle=this._title,r.body=this._body,r.items=e,r.cancelLabel=this.cancelLabel,r.submitLabel=this.submitLabel,r.submitAppearance=this.submitAppearance,r.submitVariant=this.submitVariant,this.slotContent&&t(this.slotContent,r);let i=!1,a=()=>{i||(i=!0,document.body.contains(r)&&document.body.removeChild(r),E.unregisterModal(r),this.modalElement=null)},o=async e=>{let t={canceled:!1,formValues:e.detail.values,data:e.detail.slotData};if(!this.submitHandler)n(t),a();else{r.errorMessage=``,r.submitState=`loading`;try{let e=await this.submitHandler(t);if(typeof e==`string`&&e.length>0){r.submitState=`error`,r.errorMessage=e;return}n(t),a()}catch(e){console.error(`Formular-Aktion fehlgeschlagen:`,e),r.submitState=`error`,r.errorMessage=`Die Aktion konnte nicht abgeschlossen werden. Versuche es erneut.`}}};r.addEventListener(`form-submit`,e=>{o(e)}),r.addEventListener(`form-cancel`,()=>{n({canceled:!0}),a()}),r.addEventListener(`form-close`,()=>{n({canceled:!0}),a()}),document.body.appendChild(r),E.registerModal(r)}catch(e){r({canceled:!0,error:e})}})}},O=class extends D{constructor(){super(),this.items=[],this.variant=`modal`,this.cancelLabel=`Abbrechen`,this.submitLabel=`Speichern`}textfield(e,t=``,n=``,r=!1){return this.items.push({isGroup:!1,inputs:[{type:C.TEXTFIELD,label:e,value:t,placeholder:n,disabled:r}]}),this}numberSteper(e,t=0,n=0,r){return this.items.push({isGroup:!1,inputs:[{type:C.NUMBERSTEPER,label:e,value:t,placeholder:String(n),options:r,disabled:!!r?.disabled}]}),this}dropdown(e,t,n){return this.items.push({isGroup:!1,inputs:[{type:C.DROPDOWN,label:e,value:n?.default??0,options:{items:t,default:n?.default},disabled:!!n?.disabled}]}),this}textArea(e,t=``,n=``,r){return this.items.push({isGroup:!1,inputs:[{type:C.TEXTAREA,label:e,value:t,placeholder:n,options:r,disabled:!!r?.disabled}]}),this}toggle(e,t=!1,n=!1){return this.items.push({isGroup:!1,inputs:[{type:C.TOGGLE,label:e,value:t,disabled:n}]}),this}calendar(e,t=new Date,n=`date`,r=!1){return this.items.push({isGroup:!1,inputs:[{type:C.CALENDAR,label:e,value:t,options:{mode:n},disabled:r}]}),this}slider(e,t=0,n){return this.items.push({isGroup:!1,inputs:[{type:C.SLIDER,label:e,value:t,options:n,disabled:!!n?.disabled}]}),this}button(e,t,n=!1){return this.items.push({isGroup:!1,inputs:[{type:C.BUTTON,label:e,options:{onClick:t},disabled:n}]}),this}group(...e){let t=[];return e.forEach(e=>{e.items.forEach(e=>t.push(...e.inputs)),e.items=[]}),this.items.push({isGroup:!0,inputs:t}),this}show(){let e=0;return this.items.forEach(t=>{t.inputs.forEach(t=>{t.globalIndex=e++})}),super.buildAndShow(this.items)}},k=class e extends D{constructor(){super(),this.variant=`message`,this.cancelLabel=``,this.submitLabel=``}static delete(t,n,r,i,a,o,s,c={}){return new e().delete(t,n,r,i,a,o,s,c)}show(){return super.buildAndShow()}async delete(e,t,n,r,i,a,o,s={}){let c=s.notify!==!1,l=e||this._title||`„${t}“ löschen?`,u=o||this._body||`„${t}“ wird dauerhaft gelöscht. Das lässt sich nicht rückgängig machen.`,d=i||`„${t}“ wurde dauerhaft gelöscht.`,f=a||`„${t}“ konnte nicht gelöscht werden. Versuche es erneut.`;return this.title(l).body(u).canceled(this.cancelLabel||`Abbrechen`).submit(this.submitLabel||`Löschen`,{appearance:`destructive`,variant:`outline`}).onSubmit(async()=>{try{await r(n)}catch(e){return console.error(`Löschen fehlgeschlagen:`,e),f}}),(await this.show()).canceled?null:(c&&y.success(`„${t}“ gelöscht`,d,2e3),n)}}})))()}var j;function M(){return(M=e((()=>{x(),c(),A(),p(),j=class extends m{static{this.styles=[...m.styles]}async render(){let e=new O;e.title(`Kontaktiere uns`),e.body(`Sende uns deine Anfrage`),e.textfield(`E-Mail`),e.textfield(`Betreff`),e.textArea(`Nachricht`),e.submit(`Anfrage senden`),e.canceled(`Abbrechen`);try{let t=await e.show();if(t.canceled)return;let[n,r,i]=t.formValues;n&&r&&i&&await b.request(n,r,i),y.success(`Anfrage gesendet`,`Wir melden uns bald bei dir.`,3e3)}catch{y.error(`Anfrage nicht gesendet`,`Prüfe deine Verbindung und versuche es erneut.`,3e3)}}},j=u([s(`contact-widget`)],j)})))()}var N;function P(){return(P=e((()=>{N=`:host{text-align:left;line-height:var(--leading-relaxed);color:var(--color-text-secondary);overflow-wrap:anywhere;max-height:70dvh;padding:var(--space-2);display:block;overflow-y:auto}h1,h2,h3{color:var(--color-text-primary);font-size:var(--text-base);font-weight:var(--font-semibold);margin-top:var(--space-5);margin-bottom:var(--space-2);border-bottom-width:var(--radius-sm);border-bottom-style:solid;border-bottom-color:var(--color-divider);padding-bottom:var(--space-1)}h1:first-child,h2:first-child,h3:first-child{margin-top:0}p{color:var(--color-text-secondary);margin-top:var(--space-1);margin-bottom:var(--space-3)}strong{color:var(--color-text-primary);font-weight:var(--font-medium)}ul{padding-left:var(--space-4);margin:var(--space-2) 0 var(--space-3) 0;color:var(--color-text-secondary)}li{margin-bottom:var(--space-1)}code{color:var(--color-text-primary);font-size:.9em}a{color:var(--color-identity);text-underline-offset:2px;text-decoration:underline;transition:color .15s}@media (hover:hover) and (pointer:fine){a:hover{color:var(--color-text-primary)}}`})))()}var F;function I(){return(I=e((()=>{a(),c(),p(),P(),F=class extends m{static{this.styles=[...m.styles,n(N)]}render(){return i`
      <h1>1. Verantwortlicher & Allgemeines</h1>
      <p>
        Wir verarbeiten personenbezogene Daten sparsam, zweckgebunden und ausschließlich zur Bereitstellung unserer
        internen Club-Services gemäß DSGVO und TDDDG.
      </p>
      <p>
        <strong>Verantwortlicher (Art. 4 Nr. 7 DSGVO):</strong><br />
        Justin Breulmann<br />
        Franz-Sellhorst-Straße 9<br />
        48432 Rheine, Deutschland<br />
        E-Mail: <a href="mailto:support@kcfallum.de">support@kcfallum.de</a><br />
        Datenschutz & Bildlöschung: <a href="mailto:legal@kcfallum.de">legal@kcfallum.de</a>
      </p>

      <h1>2. Self-Hosting, Bereitstellung der Plattform & Server-Logfiles</h1>
      <p>
        Unsere Club-Dienste werden primär auf eigener, dedizierter Hardware im privaten Netzwerk betrieben. Beim Aufruf
        unserer Webseiten und APIs erfassen unsere Webserver automatisierte Server-Logfiles (IP-Adresse, Datum und
        Uhrzeit der Anfrage, übertragene Datenmenge, HTTP-Statuscode, angeforderter Pfad und User-Agent-Informationen).
      </p>
      <p>
        <strong>Zweck & Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (Berechtigtes Interesse an der
        Gewährleistung von Systemsicherheit, Stabilität, Fehlerdiagnose und DDoS-Abwehr).<br />
        <strong>Speicherdauer:</strong> Server-Logfiles werden rollierend nach 7 bis maximal 14 Tagen automatisiert
        gelöscht oder irreversibel anonymisiert.
      </p>
      <p>
        <strong>Systemüberwachung (Beszel):</strong> Zur Überwachung von Servergesundheit und Ausfallsicherheit nutzen
        wir das selbst gehostete Monitoring-Tool Beszel. Es werden ausschließlich technische System- und
        Containermetriken (CPU, RAM, Disk) ohne Personenbezug oder Verhaltensanalyse verarbeitet (Art. 6 Abs. 1 lit. f
        DSGVO).
      </p>
      <p>
        <strong>S3-Objektspeicher (MinIO):</strong> Zur Speicherung und Bereitstellung von Galeriebildern
        (<code>kcfallum-media</code>) sowie Gameserver-Dateien und Weltdaten (<code>kcfallum-gameserver</code>)
        betreiben wir einen selbst gehosteten MinIO-Speicher auf eigener Hardware (Art. 6 Abs. 1 lit. a/b DSGVO).
      </p>
      <p>
        <strong>Backups & Recht auf Löschung (Art. 17 DSGVO):</strong> Zur Notfallwiederherstellung (Art. 32 DSGVO)
        werden verschlüsselte Sicherungen bis zu 2 Monate aufbewahrt. Bei einem Löschersuchen werden Daten unverzüglich
        aus allen aktiven Produktivdatenbanken gelöscht; in rollierenden Sicherungsarchiven verbleiben sie bis zum
        turnusmäßigen Ablauf des Backup-Zyklus gesperrt.
      </p>

      <h1>3. Benutzerkonto & Club-Services</h1>
      <p>
        <strong>Authentifizierung & Kontodaten:</strong> Für interne Club-Funktionen werden Passwörter sicher gehasht
        (Argon2 / BCrypt). Bei Nutzung von Passkeys (FIDO2 / WebAuthn) verbleiben biometrische Daten lokal auf dem
        Endgerät; der Server speichert nur Credential-ID und Public Key (Art. 6 Abs. 1 lit. b DSGVO).
      </p>
      <p>
        <strong>Minecraft-Gameserver:</strong> Zur Bereitstellung des Gameservers verarbeiten wir Mojang-UUIDs bzw.
        Bedrock-XUIDs, Whitelist-Einträge und Rollen. Die optionale Sprachübertragung via Proximity Voice Chat (Simple
        Voice Chat) erfolgt verschlüsselt flüchtig via UDP ohne Aufzeichnung (Art. 6 Abs. 1 lit. b/f DSGVO).
      </p>
      <p>
        <strong>Zahlungsabgleich & Benachrichtigungen:</strong> Strafenbeiträge können optional via PayPal beglichen
        werden, wobei Transaktionen serverseitig flüchtig im Arbeitsspeicher abgeglichen werden (keine Speicherung von
        Bankdaten). Browser-Push-Benachrichtigungen erfolgen nur nach ausdrücklichem Opt-in (§ 25 Abs. 1 TDDDG) und
        können jederzeit in den Einstellungen widerrufen werden.
      </p>

      <h1>4. Externe Dienste & Drittanbieter</h1>
      <p>Zur sicheren Bereitstellung und Anbindung setzen wir folgende externe Dienstleister ein:</p>
      <ul>
        <li>
          <strong>Cloudflare, Inc. (USA):</strong> Zero Trust, CDN und DDoS-Schutz auf Basis des EU-U.S. Data Privacy
          Frameworks (Art. 6 Abs. 1 lit. f DSGVO).
        </li>
        <li><strong>IONOS SE (Deutschland):</strong> Domainverwaltung und DNS-Routing (Art. 6 Abs. 1 lit. f DSGVO).</li>
        <li>
          <strong>Resend, Inc. (USA):</strong> Zuverlässiger Versand transaktionaler System-E-Mails (DPA mit SCC, keine
          Werbe-E-Mails).
        </li>
        <li>
          <strong>Google Identity Services (USA):</strong> Optionaler Google-Login bei aktiver Nutzung (EU-U.S. DPF,
          Art. 6 Abs. 1 lit. a DSGVO).
        </li>
      </ul>

      <h1>5. Medien, Cookies & Ihre Rechte</h1>
      <p>
        <strong>Clubgalerie & Bildrechte (§§ 22, 23 KUG):</strong> Bei Fotos von Vereinsaktivitäten werden EXIF- und
        GPS-Metadaten beim Upload automatisch entfernt. Abgebildete Personen können jederzeit formlos die unverzügliche
        Entfernung eines Bildes über <a href="mailto:legal@kcfallum.de">legal@kcfallum.de</a> verlangen.
      </p>
      <p>
        <strong>Lokale Speicherung (§ 25 Abs. 2 TDDDG):</strong> Im LocalStorage werden ausschließlich technisch
        zwingende Angaben (Authentifizierungsstatus, Theme Hell/Dunkel) gespeichert. Es findet kein Nutzer-Tracking
        statt.
      </p>
      <p>
        <strong>Betroffenenrechte:</strong> Ihnen stehen nach Art. 15–21 DSGVO Rechte auf Auskunft, Berichtigung,
        Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf jederzeitigen
        Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO) und ein Beschwerderecht bei der zuständigen
        Aufsichtsbehörde (z.&nbsp;B. LDI NRW) zu.
      </p>
    `}},F=u([s(`datenschutz-widget`)],F)})))()}var L;function R(){return(R=e((()=>{L=`:host{text-align:left;line-height:var(--leading-relaxed);color:var(--color-text-secondary);overflow-wrap:anywhere;max-height:70dvh;padding:var(--space-2);display:block;overflow-y:auto}h1{color:var(--color-text-primary);font-size:var(--text-base);font-weight:var(--font-semibold);margin-top:var(--space-5);margin-bottom:var(--space-2);border-bottom-width:var(--radius-sm);border-bottom-style:solid;border-bottom-color:var(--color-divider);padding-bottom:var(--space-1)}h1:first-child{margin-top:0}p{color:var(--color-text-secondary);margin-top:var(--space-1);margin-bottom:var(--space-3)}strong{color:var(--color-text-primary);font-weight:var(--font-medium)}a{color:var(--color-identity);text-underline-offset:2px;text-decoration:underline;transition:color .15s}@media (hover:hover) and (pointer:fine){a:hover{color:var(--color-text-primary)}}`})))()}var z;function B(){return(B=e((()=>{a(),c(),p(),R(),z=class extends m{static{this.styles=[...m.styles,n(L)]}render(){return i`
      <h1>Angaben gemäß § 5 DDG</h1>
      <p>
        <strong>Justin Breulmann</strong><br />
        Franz-Sellhorst-Straße 9<br />
        48432 Rheine<br />
        Deutschland
      </p>

      <h1>Kontakt</h1>
      <p>
        <strong>E-Mail:</strong> <a href="mailto:support@kcfallum.de">support@kcfallum.de</a><br />
        <strong>Datenschutz:</strong>
        <a href="mailto:legal@kcfallum.de">legal@kcfallum.de</a>
      </p>
    `}},z=u([s(`impressum-widget`)],z)})))()}var V;function H(){return(H=e((()=>{V=`:host{background-color:var(--color-raised-bg);border-top:var(--radius-sm) solid var(--color-border);width:100%;display:block;container:footer/inline-size}.container{max-width:var(--content-max-width);padding:var(--space-4) max(var(--space-4), env(safe-area-inset-right,0px)) max(var(--space-4), env(safe-area-inset-bottom,0px)) max(var(--space-4), env(safe-area-inset-left,0px));box-sizing:border-box;margin:0 auto}.footer-bottom{gap:var(--space-4);flex-direction:column-reverse;align-items:center;display:flex}.socials{gap:var(--space-2);flex-direction:row;justify-content:center;display:flex}.copyright{align-items:center;gap:var(--space-2);text-align:center;font-size:var(--text-sm);color:var(--color-text-secondary);flex-direction:column;display:flex}.copyright-separator{display:none}button-input.social-icon{--button-border-radius:var(--radius-full)}button-input.social-icon::part(button){padding:var(--space-2);border:var(--radius-sm) solid var(--color-border);background:var(--color-super-raised-bg);color:var(--color-text-secondary)}@media (hover:hover) and (pointer:fine){button-input.social-icon:hover::part(button){color:var(--color-identity);border-color:var(--color-identity-highlight)}}@media (any-pointer:coarse){button-input.social-icon::part(button){min-width:44px;min-height:44px}}@container footer (width>=40rem){.footer-bottom{flex-direction:row;justify-content:space-between}.copyright{flex-flow:wrap}.copyright-separator{margin:0 var(--space-1);color:var(--color-divider-dark);display:inline}}`})))()}var U;function W(){return(W=e((()=>{M(),I(),B(),a(),c(),A(),f(),H(),U=class extends r{constructor(...e){super(...e),this.hideSocials=!1}static{this.styles=[d,n(V)]}render(){let e=new Date().getFullYear();return i`
      <div class="container">
        <div class="footer-bottom">
          <div class="copyright">
            <span>&copy; ${e}, KCFallum Kegelclub</span>

            <span class="copyright-separator">&bull;</span>
            <button-input
              size="small"
              appearance="primary"
              variant="underline"
              role="link"
              data-id="footer-impressum-btn"
              @click=${()=>this.openImpressum()}
            >
              Impressum
            </button-input>

            <span class="copyright-separator">&bull;</span>
            <button-input
              size="small"
              appearance="primary"
              variant="underline"
              role="link"
              data-id="footer-datenschutz-btn"
              @click=${()=>this.openDatenschutz()}
            >
              Datenschutz
            </button-input>

            <span class="copyright-separator">&bull;</span>
            <button-input
              size="small"
              appearance="primary"
              variant="underline"
              role="link"
              data-id="footer-kontakt-btn"
              @click=${()=>this.openKontakt()}
            >
              Kontakt
            </button-input>
          </div>

          ${h(!this.hideSocials,()=>i`
              <div class="socials">
                <button-input
                  role="link"
                  appearance="secondary"
                  variant="ghost"
                  size="icon"
                  class="social-icon"
                  aria-label="PayPal"
                  @click=${()=>window.open(`https://paypal.kcfallum.de`,`_blank`)}
                >
                  <i class="fa-brands fa-paypal"></i>
                </button-input>

                <button-input
                  role="link"
                  appearance="secondary"
                  variant="ghost"
                  size="icon"
                  class="social-icon"
                  aria-label="Kontakt"
                  @click=${()=>this.openKontakt()}
                >
                  <i class="fa-solid fa-envelope"></i>
                </button-input>

                <slot name="social-links"></slot>
              </div>
            `)}
        </div>
      </div>
    `}async openImpressum(){await new k().title(`Impressum`).submit(`Schließen`).slot(i`<impressum-widget></impressum-widget>`).show()}async openDatenschutz(){await new k().title(`Datenschutzerklärung`).submit(`Schließen`).slot(i`<datenschutz-widget></datenschutz-widget>`).show()}async openKontakt(){await new k().title(`Kontakt & Support`).submit(`Schließen`).slot(i`<contact-widget></contact-widget>`).show()}},u([l({type:Boolean})],U.prototype,`hideSocials`,void 0),U=u([s(`footer-widget`)],U)})))()}var G;function K(){return(K=e((()=>{G=`:host{width:100%;height:100%;min-height:calc(100vh - var(--header-height));min-height:calc(100dvh - var(--header-height));box-sizing:border-box;max-height:100dvh;display:flex;overflow:hidden;container:page-layout/inline-size}.page-container{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;flex-direction:column;flex:1;min-height:0;transition:max-height .3s cubic-bezier(0,0,.2,1);display:flex;overflow:hidden auto}.content-wrapper{width:-webkit-fill-available;width:-moz-available;width:stretch;min-width:0;max-width:var(--content-max-width);gap:var(--space-4);padding:var(--space-4) max(var(--space-4), env(safe-area-inset-right,0px)) var(--space-4) max(var(--space-4), env(safe-area-inset-left,0px));box-sizing:border-box;flex-direction:column;flex:1 0 auto;margin:0 auto;display:flex}.content-wrapper ::slotted(*){min-width:0;max-width:-webkit-fill-available;max-width:-moz-available;max-width:stretch}.page-container ::slotted([slot=footer]),.page-container footer-widget{width:-webkit-fill-available;width:-moz-available;width:stretch;margin-top:auto}.header-section{margin-top:var(--space-4);margin-bottom:var(--space-2);justify-content:space-between;align-items:center;display:flex}.header-left{align-items:center;gap:var(--space-4);min-width:0;display:flex}.header-titles{flex-direction:column;min-width:0;display:flex}.main-title{margin:0 0 var(--space-1) 0;color:var(--color-identity);font-size:var(--text-3xl);font-weight:var(--font-bold);overflow-wrap:anywhere}.sub-title{color:var(--color-text-secondary);font-size:var(--text-sm);font-weight:var(--font-medium);text-transform:uppercase;letter-spacing:.05em;overflow-wrap:anywhere;margin:0}.header-actions{align-items:center;gap:var(--space-2);flex-wrap:wrap;margin-left:auto;display:flex}.mobile-header-action,.mobile-fab{display:none}.mobile-fab ::slotted(*){display:block}@container page-layout (width<48rem){.mobile-header-action{flex-shrink:0;align-items:center;display:flex}.mobile-fab.is-drawer-open{display:none}}@container page-layout (width<31.25rem){.content-wrapper{padding:var(--space-2) max(var(--space-2), env(safe-area-inset-right,0px)) var(--space-2) max(var(--space-2), env(safe-area-inset-left,0px));gap:var(--space-3)}.header-section{margin-top:var(--space-8);gap:var(--space-3);flex-wrap:wrap}.main-title{font-size:var(--text-2xl)}.header-actions.has-fab{display:none}.mobile-fab{right:max(var(--space-6), env(safe-area-inset-right,0px));bottom:calc(var(--space-6) + env(safe-area-inset-bottom,0px) + var(--rs-kb,0px));z-index:var(--z-modal);display:block;position:fixed}}@media (height<30em){.content-wrapper{gap:var(--space-2);padding-block:var(--space-2)}.header-section{margin-top:var(--space-2);margin-bottom:var(--space-1)}}@media (prefers-reduced-motion:reduce){.page-container{transition:none}}`})))()}var q;function J(){return(J=e((()=>{W(),a(),c(),v(),f(),K(),q=class extends r{constructor(...e){super(...e),this.title=``,this.description=``,this.hideFooter=!1,this.drawerOpen=!1,this.hasFab=!1,this.handleDrawerSlotChange=e=>{let t=e.target.assignedElements({flatten:!0});this.drawerOpen=t.some(e=>e.hasAttribute(`open`)||e.open===!0)},this.handleDrawerStateChange=e=>{e instanceof CustomEvent&&e.detail&&typeof e.detail.open==`boolean`&&(this.drawerOpen=e.detail.open)},this.handleFabSlotChange=e=>{let t=e.target;this.hasFab=t.assignedElements({flatten:!0}).length>0}}static{this.styles=[d,n(G)]}connectedCallback(){super.connectedCallback(),this.addEventListener(`drawer-state-change`,this.handleDrawerStateChange)}disconnectedCallback(){this.removeEventListener(`drawer-state-change`,this.handleDrawerStateChange),super.disconnectedCallback()}render(){return i`
      <slot name="sidebar"></slot>

      <div class=${_({"page-container":!0,"is-drawer-open":this.drawerOpen})}>
        <div class="content-wrapper">
          <header class="header-section">
            <div class="header-left">
              <slot name="badge"></slot>
              <div class="header-titles">
                <h1 class="main-title">${this.title}</h1>
                ${h(this.description,()=>i`<p class="sub-title">${this.description}</p>`)}
              </div>
            </div>

            <!-- Desktop (>= 31.25rem) oder ohne FAB: Aktionen im Header -->
            <div class=${_({"header-actions":!0,"has-fab":this.hasFab})}>
              <slot name="header-actions"></slot>
            </div>

            <!-- Mobile (< 48rem): kompakte Aktion rechts im Header -->
            <div class="mobile-header-action">
              <slot name="mobile-action"></slot>
            </div>
          </header>

          <slot name="main"></slot>
          <slot></slot>
        </div>

        ${h(!this.hideFooter,()=>i`<slot name="footer"><footer-widget></footer-widget></slot>`)}
      </div>

      <slot name="drawer" @slotchange=${this.handleDrawerSlotChange}></slot>

      <!-- Mobile (< 31.25rem): FAB unten rechts -->
      <div class=${_({"mobile-fab":!0,"is-drawer-open":this.drawerOpen})}>
        <slot name="fab" @slotchange=${this.handleFabSlotChange}></slot>
      </div>
    `}},u([l({type:String})],q.prototype,`title`,void 0),u([l({type:String})],q.prototype,`description`,void 0),u([l({type:Boolean})],q.prototype,`hideFooter`,void 0),u([l({type:Boolean,reflect:!0,attribute:`drawer-open`})],q.prototype,`drawerOpen`,void 0),u([o()],q.prototype,`hasFab`,void 0),q=u([s(`page-layout`)],q)})))()}var Y,X,Z,Q;function $(){return($=e((()=>{g(),w(),T(),J(),a(),Y={title:`Widgets/PageLayout`,component:`page-layout`,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:"Storybook-Konfiguration für das Standard-Seitenlayout (`<page-layout>`)."}}},argTypes:{title:{control:`text`,description:`Hauptüberschrift im Kopfbereich der Seite`},description:{control:`text`,description:`Untertitel bzw. Beschreibung unterhalb des Titels`},hideFooter:{control:`boolean`,description:`Blendet den gesamten Footer-Bereich aus`}},args:{title:`Kassenbuch & Mitglieder`,description:`Finanzstatistiken, aktive Vereinsmitglieder und ausstehende Strafgelder`,hideFooter:!1},render:e=>i`
    <page-layout title=${e.title} description=${e.description} ?hideFooter=${e.hideFooter}>
      <div slot="header-actions" style="display: flex; gap: 8px;">
        <button-input appearance="secondary" variant="outline">Exportieren</button-input>
        <button-input appearance="primary" variant="full">Neues Mitglied</button-input>
      </div>

      <tab-widget
        slot="fab"
        .items=${[{id:`new`,icon:`fa-solid fa-plus`,action:()=>{}},{id:`export`,icon:`fa-solid fa-file-export`,action:()=>{}}]}
      ></tab-widget>

      <div slot="main" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
        <div
          style="padding: 1.5rem; background: var(--surface-4, #fff); border: 1px solid var(--color-border, #e5e7eb); border-radius: 8px;"
        >
          <h3 style="margin: 0 0 8px 0;">Aktive Kegler</h3>
          <p style="margin: 0; font-size: 2rem; font-weight: bold; color: var(--color-identity, #2563eb);">24</p>
        </div>
        <div
          style="padding: 1.5rem; background: var(--surface-4, #fff); border: 1px solid var(--color-border, #e5e7eb); border-radius: 8px;"
        >
          <h3 style="margin: 0 0 8px 0;">Offene Strafen</h3>
          <p style="margin: 0; font-size: 2rem; font-weight: bold; color: var(--color-destructive, #ef4444);">
            12,50 €
          </p>
        </div>
      </div>
    </page-layout>
  `},X={},Z={args:{title:`Mitglieder Übersicht`,description:`Verwaltung aller aktiven Vereinsmitglieder und deren Rollen`,hideFooter:!0}},Q=[`defaultStory`,`withoutFooter`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Mitglieder Übersicht",
    description: "Verwaltung aller aktiven Vereinsmitglieder und deren Rollen",
    hideFooter: true
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Q as __namedExportsOrder,Y as default,X as defaultStory,Z as withoutFooter};