import { LitElement, PropertyValues } from 'lit';
/**
 * Lit-Komponente (`file-editor`) zur Anzeige und Bearbeitung von Text- und Quellcode-Dateien.
 *
 * Kapselt einen CodeMirror-6-Editor (`EditorView` mit Zeilenumbruch und optionalem
 * Schreibschutz), unterstützt automatisches Mitscrollen an das Dateiende (z. B. für Logs)
 * und meldet Textänderungen über das CustomEvent `"content-change"` mit dem neuen Inhalt.
 *
 * @property fileContent Aktueller Datei- bzw. Textinhalt, der im Editor angezeigt wird.
 * @property label Optionale Überschrift (z. B. Dateiname) für die Kopfzeile des Editors.
 * @property readonly Deaktiviert bei `true` alle Texteingaben im Editor.
 * @property autoScroll Scrollt bei `true` automatisch ans Ende, solange der Benutzer nicht nach oben gescrollt hat.
 */
export declare class FileCodeEditor extends LitElement {
    static styles: import('lit').CSSResult[];
    editorContainer: HTMLElement;
    scroller?: HTMLElement;
    fileContent: string;
    label: string;
    readonly: boolean;
    autoScroll: boolean;
    private view?;
    private userScrolledUp;
    /**
     * Überträgt Änderungen an `fileContent` in das bestehende CodeMirror-Dokument und scrollt
     * bei aktiviertem `autoScroll` ans Ende, sofern der Benutzer nicht manuell hochgescrollt hat.
     *
     * @param changedProperties Übersicht der seit dem letzten Render-Durchlauf geänderten Eigenschaften.
     */
    updated(changedProperties: PropertyValues): void;
    /**
     * Baut den CodeMirror-Editor bei erneutem Einhängen in das DOM wieder auf,
     * sofern das Shadow-DOM bereits gerendert wurde und keine aktive Editor-Instanz besteht.
     */
    connectedCallback(): void;
    /**
     * Entfernt den Scroll-Listener und zerstört die CodeMirror-Instanz beim Aushängen aus dem DOM.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den äußeren Rahmen des Editors inklusive optionaler Kopfzeile (`label`) und
     * Ziel-Container für CodeMirror.
     *
     * @returns Das gerenderte Lit-HTML-Template des Datei-Editors.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Prüft, ob sich der sichtbare Scrollbereich nahe am unteren Ende des Dokuments befindet.
     *
     * @returns `true`, wenn kein Scroll-Container existiert oder der Benutzer nicht nach oben gescrollt hat; sonst `false`.
     */
    isNearBottom(): boolean;
    /**
     * Scrollt den Editor sowohl über CodeMirror als auch im nächsten Animation-Frame über den
     * Scroll-Container bis an das unterste Ende des Inhalts.
     */
    scrollToBottom(): void;
    /**
     * Liest den aktuell im Editor vorhandenen Textinhalt aus.
     *
     * @returns Der aktuelle Dokumentinhalt aus CodeMirror oder als Fallback der Wert von `fileContent`.
     */
    getContent(): string;
    /**
     * Initialisiert den CodeMirror-Editor nach dem ersten Rendern über {@link setupEditor}.
     */
    protected firstUpdated(): void;
    /**
     * Erstellt die CodeMirror-Instanz, registriert den Scroll-Listener und springt bei
     * aktiviertem `autoScroll` kurz verzögert ans Dokumentende.
     */
    private setupEditor;
    /**
     * Überwacht das Scrollverhalten im Editor und merkt sich in `userScrolledUp`,
     * ob der Benutzer weiter als 80 px vom unteren Rand entfernt ist.
     */
    private handleScroll;
    /**
     * Erzeugt die CodeMirror-Instanz mit Basis-Setup, Zeilenumbruch, Änderungs-Listener für
     * `"content-change"` sowie optionalem Schreibschutz und hängt sie in `editorContainer` ein.
     */
    private initEditor;
}
declare global {
    interface HTMLElementTagNameMap {
        "file-editor": FileCodeEditor;
    }
}
