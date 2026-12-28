import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,s as n,t as r}from"./lit-BzOKRm_T.js";import{a as i,l as a,r as o,s,t as c}from"./decorate-BEG2B5zm.js";import{t as l}from"./query-DOHNhzf6.js";import{n as u,t as d}from"./base.widget-DSGq0O7b.js";import{t as f}from"./button.input-afgVxshg.js";import{n as p,t as m}from"./repeat-CNei7SfR.js";import{n as h}from"./map-zJDtNh_9.js";import{t as g}from"./dist-CuE5RwDA.js";import{i as _,r as v}from"./date.utils-C_l64u_n.js";import{n as y,t as b}from"./class-map-Cs4I5aWJ.js";var x;function S(){return(S=e((()=>{x=`:host{box-sizing:border-box;display:block}*,:before,:after{box-sizing:inherit}.container{background:var(--color-border);border-radius:var(--radius-lg);border:none;width:min(100vw - 1rem,36rem);max-width:100%;max-height:95dvh;padding:0;overflow:hidden auto;container:calendar/inline-size}.container[open]{display:block}.calendar-layout{width:100%;display:flex}.sidebar,.calendar{background:var(--color-super-raised-bg)}.sidebar{padding:var(--space-4);gap:var(--space-3);flex-direction:column;min-width:180px;display:flex}.nav-button{border-radius:var(--radius-md);text-align:left;white-space:nowrap}.calendar{padding:var(--space-6);flex:1;min-width:min(23.75rem,100%)}.calendar-header{margin-bottom:var(--space-10);justify-content:space-between;align-items:center;display:flex}.calendar-title{font-size:var(--text-lg);font-weight:var(--font-semibold);color:var(--color-text-primary)}.weekdays,.days{gap:var(--space-2);grid-template-columns:repeat(7,1fr);display:grid}.weekdays{margin-bottom:var(--space-4);text-align:center}.weekday{font-weight:var(--font-semibold);font-size:var(--text-sm);color:var(--color-text-secondary);padding:var(--space-2)}.day{aspect-ratio:1;border-radius:var(--radius-md);font-size:var(--text-sm);color:var(--color-text-default);justify-content:center;align-items:center;display:flex;position:relative}.day:is(.selected,.range-start,.range-end){background:var(--color-identity);color:var(--color-super-raised-bg)}@media (hover:hover) and (pointer:fine){.day:hover{background:var(--color-hover);color:var(--color-text-primary)}}@media (any-pointer:coarse){.day{min-height:44px}}.day.other-month{color:var(--color-text-secondary);opacity:.5}.day.today,.day.in-range{background:var(--color-identity-highlight)}.day.today{color:var(--color-identity);font-weight:var(--font-semibold)}.day.selected{font-weight:var(--font-semibold)}.day.has-event:after{content:"";bottom:var(--space-1);background:var(--color-identity);border-radius:var(--radius-full);width:4px;height:4px;position:absolute;left:50%;transform:translate(-50%)}.day.has-event:is(.selected,.range-start,.range-end):after{background:var(--color-super-raised-bg)}.actions{gap:var(--space-3);margin-top:var(--space-6);justify-content:flex-end;display:flex}.action-button{border-radius:var(--radius-xl);font-weight:var(--font-medium)}@container calendar (width<35rem){.calendar-layout{flex-direction:column}.sidebar{width:100%;min-width:0;padding:var(--space-3);gap:var(--space-2);border-bottom:1px solid var(--color-border);scrollbar-width:none;-ms-overflow-style:none;flex-direction:row;overflow-x:auto}.sidebar::-webkit-scrollbar{display:none}.nav-button{border-radius:var(--radius-full);flex-shrink:0}.calendar{width:100%;min-width:0;padding:var(--space-4);padding-bottom:max(var(--space-4), env(safe-area-inset-bottom))}.calendar-header{margin-bottom:var(--space-6)}.weekdays{margin-bottom:var(--space-2);gap:var(--space-1)}.weekday{padding:0;font-size:.75rem}.days{gap:var(--space-1)}.actions{flex-direction:column}.action-button{text-align:center;width:100%}}`})))()}var C,w,T;function E(){return(E=e((()=>{g(),r(),o(),b(),m(),u(),S(),C=[`MO`,`DI`,`MI`,`DO`,`FR`,`SA`,`SO`],w=[{days:1,label:`Heute`},{days:7,label:`7 Tage`},{days:30,label:`30 Tage`},{days:0,label:`Gesamt`}],T=class extends d{constructor(...e){super(...e),this.variant=`single`,this.events=[],this.years=[],this.selectedDate=new Date,this.days=[],this.selected={},this.filters=[]}static{this.styles=[...d.styles,t(x)]}connectedCallback(){if(super.connectedCallback(),this.filters=[...w],this.years.forEach(e=>this.filters.push({year:String(e),days:-1,label:String(e)})),this.variant===`single`&&(this.filters=this.filters.filter(e=>e.days===-1)),this.startDate){let e=new Date(this.startDate),t=this.endDate?new Date(this.endDate):void 0;this.selected={id:this.selectedId,startDate:e,endDate:t},this.selectedDate=new Date(e),this.activeFilter=void 0}else this.selected={},this.activeFilter=`0`;this.updateCalendarDays()}showModal(){if(this.startDate){let e=new Date(this.startDate),t=this.endDate?new Date(this.endDate):void 0;this.selected={id:this.selectedId,startDate:e,endDate:t},this.selectedDate=new Date(e),this.activeFilter=void 0}else this.selected={},this.activeFilter=`0`;this.updateCalendarDays(),this.dialog.showModal()}render(){return n`
      <dialog class="container">
        <div class="calendar-layout">
          ${this.renderSidebar()}
          <div class="calendar">
            ${this.renderCalendarHeader()} ${this.renderWeekdays()} ${this.renderDays()} ${this.renderActions()}
          </div>
        </div>
      </dialog>
    `}renderSidebar(){return n`
      <div class="sidebar">
        ${p(this.filters,e=>`${e.year}-${e.days}`,e=>{let t=e.year?String(e.year):String(e.days),r=e.days===0&&!this.selected.startDate&&!this.selected.endDate,i=this.activeFilter===t||r;return n`
              <button-input
                appearance=${i?`primary`:`secondary`}
                variant=${i?`full`:`outline`}
                class="nav-button ${i?`active`:``}"
                size="medium"
                @click=${()=>this.onFilter(e)}
              >
                ${e.label}
              </button-input>
            `})}
      </div>
    `}renderCalendarHeader(){return n`
      <div class="calendar-header">
        <button-input
          size="icon"
          size="medium"
          appearance="secondary"
          variant="ghost"
          class="nav-arrow"
          @click=${()=>this.navigate(-1)}
          ><i class="fas fa-chevron-left"></i
        ></button-input>
        <div class="calendar-title">
          ${Intl.DateTimeFormat(`de-DE`,{month:`long`,year:`numeric`}).format(this.selectedDate)}
        </div>
        <button-input
          size="icon"
          appearance="secondary"
          variant="ghost"
          class="nav-arrow"
          @click=${()=>this.navigate(1)}
          ><i class="fas fa-chevron-right"></i
        ></button-input>
      </div>
    `}renderWeekdays(){return n` <div class="weekdays">${h(C,e=>n`<div class="weekday">${e}</div>`)}</div> `}renderDays(){return n`
      <div class="days">
        ${p(this.days,e=>`${e.id}-${e.date.getTime()}`,e=>n`
            <div class=${y(this.getDayClasses(e))} @click=${()=>this.onClick(e)}>
              ${e.date.getDate()}
            </div>
          `)}
      </div>
    `}renderActions(){return n`
      <div class="actions">
        <button-input
          size="large"
          appearance="secondary"
          variant="full"
          class="action-button cancel"
          @click=${this.onCancel}
          >Abbrechen</button-input
        >
        <button-input
          size="large"
          appearance="primary"
          variant="full"
          class="action-button apply"
          @click=${this.onSubmit}
          >Übernehmen</button-input
        >
      </div>
    `}navigate(e){let t=new Date(this.selectedDate.getFullYear(),this.selectedDate.getMonth()+e,1);this.years.length>0&&!this.years.includes(t.getFullYear())||(this.selectedDate=t,this.updateCalendarDays())}getDayClasses(e){if(!this.selectedDate||!e?.date)return{day:!0};let t=new Date,n=this.variant===`range`,r=this.variant===`single`,i=this.selected.startDate!==void 0&&this.selected.startDate!==null,a=this.selected.endDate!==void 0&&this.selected.endDate!==null,o=i&&_(this.selected.startDate,e.date),s=a&&_(this.selected.endDate,e.date);return{day:!0,"other-month":this.selectedDate.getMonth()!==e.date.getMonth(),today:_(t,e.date),"has-event":!!e.id,"range-start":n&&o,"range-end":n&&s,"in-range":n&&i&&a&&v(e.date,this.selected.startDate,this.selected.endDate),selected:r&&o}}updateCalendarDays(){let e=this.selectedDate.getFullYear(),t=this.selectedDate.getMonth(),n=new Date(e,t,1),r=new Date(e,t+1,0),i=n.getDay(),a=r.getDate(),o=[],s=new Date(e,t,0).getDate(),c=i===0?6:i-1;for(let n=c;n>0;n--)o.push(this.createDay(new Date(e,t-1,s-n+1)));for(let n=1;n<=a;n++)o.push(this.createDay(new Date(e,t,n)));let l=42-o.length;for(let n=1;n<=l;n++)o.push(this.createDay(new Date(e,t+1,n)));this.days=o}createDay(e){return{date:e,id:this.events?.find(t=>t?.date&&_(t.date,e))?.id}}onClick(e){if(e.date){if(this.activeFilter=void 0,this.variant===`single`)this.selected=e.id?{id:e.id,startDate:e.date}:{startDate:e.date};else if(this.variant===`range`){let t=this.selected.startDate,n=this.selected.endDate;!t||t&&n?this.selected={startDate:e.date}:t&&!n&&(this.selected=e.date<t?{startDate:e.date}:{startDate:t,endDate:e.date})}}}onFilter(e){if(this.variant===`range`){if(e.days!==void 0&&e.days>=0){if(e.days===0){this.selected={},this.activeFilter=`0`,this.updateCalendarDays();return}let t=e.days*24*60*60*1e3,n=new Date,r=new Date(Date.now()-t);this.selected={endDate:n,startDate:r},this.activeFilter=String(e.days),this.selectedDate=new Date(r),this.updateCalendarDays()}else if(e.year){let t=Number(e.year);this.selected={startDate:new Date(t,0,1,0,0,0),endDate:new Date(t,11,31,23,59,59)},this.activeFilter=String(e.year),this.selectedDate=new Date(t,0,1),this.updateCalendarDays()}}}onCancel(){this.dialog.close(),this.dispatchEvent(new CustomEvent(`cancel`,{bubbles:!0,composed:!0}))}onSubmit(){this.dialog.close();let e=e=>e&&new Date(e.getTime()-e.getTimezoneOffset()*6e4).toISOString().split(`T`)[0];this.dispatchEvent(new CustomEvent(`selection-change`,{detail:{id:this.selected.id,startDate:e(this.selected.startDate),endDate:e(this.selected.endDate)},bubbles:!0,composed:!0}))}},c([s({type:String})],T.prototype,`variant`,void 0),c([s({type:Array})],T.prototype,`events`,void 0),c([s({type:Array})],T.prototype,`years`,void 0),c([s({type:String})],T.prototype,`startDate`,void 0),c([s({type:String})],T.prototype,`endDate`,void 0),c([s({type:String})],T.prototype,`selectedId`,void 0),c([i()],T.prototype,`selectedDate`,void 0),c([i()],T.prototype,`days`,void 0),c([i()],T.prototype,`selected`,void 0),c([i()],T.prototype,`filters`,void 0),c([i()],T.prototype,`activeFilter`,void 0),c([l(`dialog`)],T.prototype,`dialog`,void 0),T=c([a(`calendar-widget`)],T)})))()}var D,O,k,A,j,M,N;function P(){return(P=e((()=>{E(),f(),r(),D=new Date,O=D.getFullYear(),k=D.getMonth(),A={title:`Compositores/Container/CalendarFilter`,component:`calendar-widget`,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`single`,`range`],description:`Auswahlmodus für einen einzelnen Tag oder einen Zeitraum`},events:{control:`object`,description:`Liste markierter Termine mit Datum und optionaler ID`},years:{control:`object`,description:`Erlaubte Jahre für die Seitenleisten-Filter und Monatsnavigation`},startDate:{control:`text`,description:`Vorbelegtes Startdatum im Format YYYY-MM-DD`},endDate:{control:`text`,description:`Vorbelegtes Enddatum im Format YYYY-MM-DD (nur im Zeitraum-Modus)`},selectedId:{control:`text`,description:`Vorbelegte Termin-ID des aktiven Filters`}},args:{variant:`single`,events:[{id:`event-1`,date:new Date(O,k,5)},{id:`event-2`,date:new Date(O,k,14)},{id:`event-3`,date:new Date(O,k,22)}],years:[O-1,O,O+1],startDate:``,endDate:``,selectedId:``},render:e=>n`
      <div>
        <button-input appearance="primary" variant="full" @click=${e=>{(e.currentTarget.parentElement?.querySelector(`calendar-widget`))?.showModal()}}>
          <i class="fa-solid fa-calendar-days" style="margin-right: var(--space-2)"></i>
          Kalender öffnen
        </button-input>
        <calendar-widget
          variant=${e.variant}
          .events=${e.events}
          .years=${e.years}
          startDate=${e.startDate}
          endDate=${e.endDate}
          selectedId=${e.selectedId}
        ></calendar-widget>
      </div>
    `,parameters:{docs:{description:{component:"Storybook-Metadaten für die Kalenderkomponente `calendar-widget` ({@link CalendarFilter})."}}}},j={},M={args:{variant:`range`,startDate:`${O}-${String(k+1).padStart(2,`0`)}-05`,endDate:`${O}-${String(k+1).padStart(2,`0`)}-14`}},N=[`defaultStory`,`rangeSelection`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source},description:{story:`Standard-Story für das Kalender-Widget im Einzelauswahl-Modus mit markierten Terminen.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:'{\n  args: {\n    variant: "range",\n    startDate: `${year}-${String(month + 1).padStart(2, "0")}-05`,\n    endDate: `${year}-${String(month + 1).padStart(2, "0")}-14`\n  }\n}',...M.parameters?.docs?.source},description:{story:`Zeitraum-Auswahl mit Schnellfiltern in der Seitenleiste.`,...M.parameters?.docs?.description}}}})))()}P();export{N as __namedExportsOrder,A as default,j as defaultStory,M as rangeSelection};