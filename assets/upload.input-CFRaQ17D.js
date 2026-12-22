import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{h as t,i as n,s as r,t as i}from"./lit-BzOKRm_T.js";import{a,l as o,r as s,s as c,t as l}from"./decorate-CU8-gcmF.js";import{t as u}from"./query-DOHNhzf6.js";import{n as d}from"./when-WXBWJpxe.js";import{n as f,t as p}from"./base.input-BiMgcYBh.js";import{n as m,t as h}from"./repeat-CglREpl3.js";import{t as g}from"./dist-CuE5RwDA.js";import{t as _}from"./validation.config-CD4_DEea.js";import{t as v}from"./image-preview.widget-DR7V_MOQ.js";var y;function b(){return(b=e((()=>{y=`:host{width:-webkit-fill-available;width:-moz-available;width:stretch;display:block}.upload-container{gap:var(--space-4);background-color:var(--surface-4);border-radius:var(--radius-xl);width:-webkit-fill-available;width:-moz-available;width:stretch;padding:var(--space-6);box-sizing:border-box;flex-direction:column;display:flex}.drop-zone{border-radius:var(--radius-xl);cursor:pointer;background-color:var(--surface-2);border:2px dashed #0000;flex-direction:column;justify-content:center;align-items:center;width:-webkit-fill-available;width:-moz-available;width:stretch;min-height:12rem;transition:transform .2s cubic-bezier(.16,1,.3,1),opacity .2s ease-in-out;display:flex;position:relative}@media (hover:hover) and (pointer:fine){.drop-zone:hover{background-color:var(--color-raised-bg)}}.drop-zone.dragging{border-color:var(--color-identity);background-color:var(--color-hover)}.drop-zone-content{padding-top:var(--space-5);padding-bottom:var(--space-6);padding-inline:var(--space-4);text-align:center;pointer-events:none;flex-direction:column;justify-content:center;align-items:center;display:flex}.drop-zone-icon-wrapper{background-color:var(--surface-4);border-radius:var(--radius-lg);width:48px;height:48px;box-shadow:var(--shadow-sm);margin-bottom:var(--space-4);justify-content:center;align-items:center;display:flex}.drop-zone-icon{color:var(--color-text-primary);font-size:1.5rem;transition:color .2s cubic-bezier(.16,1,.3,1)}@media (hover:hover) and (pointer:fine){.drop-zone:hover .drop-zone-icon{color:var(--color-identity)}}.drop-zone.dragging .drop-zone-icon{color:var(--color-identity)}.drop-zone-text{margin-bottom:var(--space-1);font-size:var(--text-base);font-weight:var(--font-semibold);color:var(--color-text-primary)}.drop-zone-description{font-size:var(--text-sm);color:var(--color-text-secondary);margin:0}.drop-zone-actions{justify-content:center;align-items:center;gap:var(--space-2);margin-top:var(--space-4);pointer-events:auto;flex-wrap:wrap;display:flex}.file-list{gap:var(--space-3);flex-direction:column;width:-webkit-fill-available;width:-moz-available;width:stretch;display:flex}.hidden-input{clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.file-preview-card{padding:var(--space-3) var(--space-4);border:1px solid var(--color-border);border-radius:var(--radius-lg);box-sizing:border-box;background-color:#0000;align-items:center;width:-webkit-fill-available;width:-moz-available;width:stretch;transition:background-color .2s cubic-bezier(.16,1,.3,1);display:flex;position:relative}@media (hover:hover) and (pointer:fine){.file-preview-card:hover{background-color:var(--color-raised-bg)}}.file-type-badge{width:3rem;height:3rem;margin-right:var(--space-4);background-color:var(--surface-2);border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:var(--text-xs);font-weight:var(--font-bold);color:var(--color-text-secondary);flex-shrink:0;justify-content:center;align-items:center;display:flex}.file-info{flex-direction:column;flex-grow:1;min-width:0;display:flex;overflow:hidden}.file-name{font-size:var(--text-sm);font-weight:var(--font-semibold);color:var(--color-text-primary);white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.file-size{font-size:var(--text-sm);color:var(--color-text-secondary);margin-top:2px}.remove-button{margin-left:var(--space-4);z-index:10;flex-shrink:0}`})))()}var x;function S(){return(S=e((()=>{g(),i(),s(),h(),v(),f(),b(),x=class extends p{constructor(...e){super(...e),this.fileTypes=_.UPLOAD.DEFAULT_FILE_TYPES,this.description=`PDF, DOC, DOCX, PNG, JPG (max. 1 MB)`,this.text=`Dateien hier ablegen oder auswählen`,this.filesLimit=_.UPLOAD.DEFAULT_FILE_LIMIT,this.maxFileSize=_.UPLOAD.MAX_FILE_SIZE_KB,this.allowDirectory=!1,this.directoryText=`Ordner auswählen`,this.selectedFiles=[],this.isDragging=!1,this.previewUrl=``,this.previewName=``}static{this.styles=[...p.styles,t(y)]}get allowDirectoryAttr(){return this.allowDirectory}get files(){return this.selectedFiles}get displayEntries(){let e=new Map,t=[];for(let n of this.selectedFiles){let r=n.webkitRelativePath||``;if(r.includes(`/`)){let t=r.split(`/`)[0];e.has(t)||e.set(t,[]),e.get(t).push(n)}else t.push(n)}let n=[];for(let[t,r]of e.entries()){let e=r.reduce((e,t)=>e+t.size,0);n.push({isDirectory:!0,name:t,size:e,fileCount:r.length,files:r,key:`dir-${t}-${r.length}`})}for(let e of t)n.push({isDirectory:!1,name:e.name,size:e.size,fileCount:1,files:[e],key:`file-${e.name}-${e.size}`});return n}set allowDirectoryAttr(e){this.allowDirectory=e}set files(e){this.selectedFiles=Array.isArray(e)?[...e]:[]}render(){return r`
      <image-preview
        .src=${this.previewUrl}
        .subtitle=${this.previewName}
        .alt=${this.previewName}
        @preview-close=${this.onPreviewClose}
      ></image-preview>

      <div class="upload-container">
        <!-- Drag & Drop Zone -->
        <div
          class="drop-zone ${this.isDragging?`dragging`:``}"
          @dragover=${e=>(e.preventDefault(),this.isDragging=!0)}
          @dragleave=${e=>(e.preventDefault(),this.isDragging=!1)}
          @drop=${e=>(e.preventDefault(),this.processFiles(e))}
          @click=${()=>this.disabled?n:this.inputElement.click()}
          aria-label="Datei hochladen"
        >
          <div class="drop-zone-content">
            <div class="drop-zone-icon-wrapper">
              <i class="fa-solid fa-cloud-arrow-up drop-zone-icon" aria-hidden="true"></i>
            </div>
            <p class="drop-zone-text">${this.text}</p>
            <p class="drop-zone-description">${this.description}</p>
            <div class="drop-zone-actions" @click=${e=>e.stopPropagation()}>
              <button-input
                appearance="secondary"
                variant="outline"
                size="small"
                data-id="upload-select-files"
                @click=${()=>this.disabled?n:this.inputElement.click()}
              >
                <i class="fa-regular fa-file" aria-hidden="true" style="margin-right: var(--space-2);"></i>
                Dateien auswählen
              </button-input>
              ${d(this.allowDirectory,()=>r`
                  <button-input
                    appearance="secondary"
                    variant="outline"
                    size="small"
                    data-id="upload-select-dir"
                    @click=${()=>this.disabled?n:this.folderInputElement?.click()}
                  >
                    <i class="fa-regular fa-folder-open" aria-hidden="true" style="margin-right: var(--space-2);"></i>
                    ${this.directoryText}
                  </button-input>
                `)}
            </div>
          </div>
        </div>

        <!-- Verstecktes natives File Input -->
        <input
          type="file"
          class="hidden-input"
          accept=${this.fileTypes}
          ?multiple=${this.filesLimit>1}
          ?required=${this.required}
          ?disabled=${this.disabled}
          @change=${()=>this.processFiles()}
        />

        <!-- Verstecktes natives Ordner Input -->
        <input
          type="file"
          class="hidden-folder-input hidden-input"
          webkitdirectory
          directory
          multiple
          ?disabled=${this.disabled}
          @change=${()=>this.processFiles(void 0,this.folderInputElement)}
        />

        <div class="file-list">
          ${m(this.displayEntries,e=>e.key,e=>r`
              <!-- File or Folder preview -->
              <div
                class="file-preview-card"
                @click=${()=>!e.isDirectory&&e.files[0]?this.previewFile(e.files[0]):n}
              >
                <div class="file-type-badge">
                  ${d(e.isDirectory,()=>r`<i class="fa-regular fa-folder" aria-hidden="true" style="font-size: 1.25rem;"></i>`,()=>this.getFileExtension(e.name))}
                </div>
                <div class="file-info">
                  <span class="file-name" title="${e.name}"> ${e.name} </span>
                  <span class="file-size">
                    ${(e.size/1048576).toFixed(2)}
                    MB${d(e.isDirectory,()=>` · ${e.fileCount} Datei${e.fileCount===1?``:`en`}`)}
                  </span>
                </div>
                <button-input
                  appearance="secondary"
                  variant="ghost"
                  size="icon"
                  class="remove-button"
                  data-id="upload-remove-file"
                  @click=${t=>{t.preventDefault(),t.stopPropagation(),this.removeFiles(e.files)}}
                  aria-label="${e.isDirectory?`Ordner entfernen`:`Datei entfernen`}"
                  title="${e.isDirectory?`Ordner entfernen`:`Datei entfernen`}"
                >
                  <i class="fa-regular fa-trash-can" aria-hidden="true"></i>
                </button-input>
              </div>
            `)}
        </div>
      </div>
    `}removeFiles(e){let t=new Set(e);this.selectedFiles=this.selectedFiles.filter(e=>!t.has(e)),this.dispatchEvent(new CustomEvent(`files-selected`,{detail:{files:this.selectedFiles},bubbles:!0,composed:!0}))}async previewFile(e){this.previewUrl=URL.createObjectURL(e),this.previewName=e.name,await this.updateComplete,await this.imagePreview.open()}onPreviewClose(){this.previewUrl&&URL.revokeObjectURL(this.previewUrl),this.previewUrl=``,this.previewName=``}getFileExtension(e){let t=e.split(`.`).pop()?.toUpperCase()||e;return t.length>4?t.substring(0,4):t}async extractFilesFromDataTransfer(e){let t=e.items;if(!t||!t.length)return Array.from(e.files||[]);let n=[],r=async(e,t=``)=>{if(e.isFile){let r=e,i=await new Promise((e,t)=>r.file(e,t)),a=t?`${t}/${i.name}`:i.name;Object.defineProperty(i,"webkitRelativePath",{value:a,writable:!1,configurable:!0}),n.push(i)}else if(e.isDirectory){let n=e.createReader(),i=t?`${t}/${e.name}`:e.name,a=async()=>new Promise((e,t)=>n.readEntries(e,t)),o;do{o=await a();for(let e of o)await r(e,i)}while(o.length>0)}};for(let e=0;e<t.length;e++){let i=t[e]?.webkitGetAsEntry()??void 0;if(i)await r(i);else{let r=t[e]?.getAsFile();r&&n.push(r)}}return n}async processFiles(e,t){let n;if(e?.dataTransfer)n=await this.extractFilesFromDataTransfer(e.dataTransfer);else{let e=(t??this.inputElement)?.files;if(!e||e.length===0)return;n=Array.from(e)}if(n.length===0)return;let r=new Set(n.map(e=>e.webkitRelativePath&&e.webkitRelativePath.includes(`/`)?e.webkitRelativePath.split(`/`)[0]:e.name)).size;if(this.filesLimit!==void 0&&r>this.filesLimit){let e=this.filesLimit===1?`Datei`:`Dateien`;this.inputElement.setCustomValidity(`Maximal ${this.filesLimit} ${e} möglich.`),this.inputElement.reportValidity()}else{if(this.maxFileSize!==void 0){for(let e of n)if(e.size/1024>this.maxFileSize){let t=(this.maxFileSize/1024).toFixed(2);this.inputElement.setCustomValidity(`Die Datei „${e.name}“ ist zu groß. Erlaubt sind maximal ${t} MB.`),this.inputElement.reportValidity(),this.inputElement&&(this.inputElement.value=``);return}}if(this.maxTotalSize!==void 0&&n.reduce((e,t)=>e+t.size,0)/1024>this.maxTotalSize){let e=(this.maxTotalSize/1024).toFixed(2);this.inputElement.setCustomValidity(`Die Gesamtauswahl ist zu groß. Erlaubt sind maximal ${e} MB.`),this.inputElement.reportValidity(),this.inputElement&&(this.inputElement.value=``)}else this.inputElement.setCustomValidity(``),this.selectedFiles=n,this.dispatchEvent(new CustomEvent(`files-selected`,{detail:{files:n},bubbles:!0,composed:!0}))}}},l([c({type:String})],x.prototype,`fileTypes`,void 0),l([c({type:String})],x.prototype,`description`,void 0),l([c({type:String})],x.prototype,`text`,void 0),l([c({type:Number})],x.prototype,`filesLimit`,void 0),l([c({type:Number})],x.prototype,`maxFileSize`,void 0),l([c({type:Number})],x.prototype,`maxTotalSize`,void 0),l([c({type:Boolean})],x.prototype,`allowDirectory`,void 0),l([c({type:String})],x.prototype,`directoryText`,void 0),l([a()],x.prototype,`selectedFiles`,void 0),l([a()],x.prototype,`isDragging`,void 0),l([a()],x.prototype,`previewUrl`,void 0),l([a()],x.prototype,`previewName`,void 0),l([u(`input[type='file'].hidden-input`)],x.prototype,`inputElement`,void 0),l([u(`input[type='file'].hidden-folder-input`)],x.prototype,`folderInputElement`,void 0),l([u(`image-preview`)],x.prototype,`imagePreview`,void 0),l([c({type:Boolean,attribute:`allow-directory`})],x.prototype,`allowDirectoryAttr`,null),l([c({type:Array})],x.prototype,`files`,null),x=l([o(`upload-input`)],x)})))()}export{S as t};