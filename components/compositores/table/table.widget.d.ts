import { PropertyValues, TemplateResult } from 'lit';
import { BaseWidget } from '../base.widget';
/**
 * Optische Darstellungsvarianten der Tabellenkomponente {@link TableWidget}.
 */
export type TableVariant = "lines" | "grid" | "card";
/**
 * Optionale Verhaltenserweiterungen für {@link TableWidget}.
 *
 * @property sticky Fixiert die Tabellenkopfzeile beim Scrollen, wenn `true`.
 * @property sortable Kennzeichnet, ob die Tabelle Sortierfunktionen unterstützt.
 */
export interface TableOptions {
    sticky?: boolean;
    sortable?: boolean;
}
/**
 * Generische Struktur einer einzelnen Tabellenzeile in {@link TableWidget}.
 * Kann beliebige Datenfelder sowie optionale eindeutige Kennungen (`id` oder `path`) enthalten.
 *
 * @property id Optionale eindeutige ID der Zeile zur stabilen Wiedererkennung beim Rendern.
 * @property path Optionaler alternativer eindeutiger Pfad-Schlüssel der Zeile.
 */
export interface TableItem {
    [key: string]: unknown;
    id?: string | number;
    path?: string;
}
/**
 * Legt fest, in welchem Bereich eines {@link ListComponent}-Eintrags eine Spalte in der
 * Mobilansicht von {@link TableWidget} dargestellt wird (`"hidden"` oder `false` blendet sie aus).
 */
export type MobileSlotRole = "title" | "subtitle" | "badge" | "action" | "hidden" | false;
/**
 * Deklarative Spaltenkonfiguration für {@link TableWidget}.
 *
 * @template T Typ des Zeilenobjekts (Standard: {@link TableItem}).
 * @property id Optionale eindeutige Kennung der Spalte.
 * @property label Spaltenüberschrift als Text oder Lit-Template.
 * @property sortKey Eigenschaftspfad für die Sortierung über {@link tableUtils.sort}; aktiviert das Sortieren per Klick.
 * @property class Optionale zusätzliche CSS-Klassen für Kopf- und Datenzellen dieser Spalte.
 * @property width Optionale feste Spaltenbreite als Pixelzahl oder CSS-Längenangabe (z. B. `"20%"`).
 * @property align Horizontale Textausrichtung innerhalb der Spalte.
 * @property accessor Schlüssel im Zeilenobjekt, aus dem der Zellenwert ohne eigene `cell`-Funktion gelesen wird.
 * @property cell Optionale benutzerdefinierte Render-Funktion für den Zellinhalt.
 * @property mobile Optionale Zuordnung der Spalte zu einem Bereich der Mobilansicht gemäß {@link MobileSlotRole}.
 */
export interface TableColumn<T = TableItem> {
    id?: string;
    label?: string | TemplateResult;
    sortKey?: string;
    class?: string;
    width?: string | number;
    align?: "left" | "center" | "right";
    accessor?: keyof T | string;
    cell?: (item: T, index: number) => TemplateResult | string | number | unknown;
    mobile?: MobileSlotRole;
}
/**
 * Standard-Komponente (`<table-widget>`) für tabellarische Daten auf Basis von {@link BaseWidget}.
 *
 * Rendert im Light DOM, unterstützt deklarative Spaltendefinitionen ({@link TableColumn}),
 * frei definierbare Zeilen-Templates ({@link renderRow}), spaltenweise Sortierung über
 * {@link tableUtils}, containerbasierte Umschaltung auf die Mobilansicht (automatisch über
 * {@link ListComponent} oder individuell über {@link renderMobile}) sowie optionale Aktionszeilen
 * im Kopf- oder Fußbereich. Es wird jeweils nur die aktive Ansicht (Desktop-Tabelle oder
 * Mobilansicht) im DOM gerendert.
 *
 * Ausgelöste Ereignisse:
 * - `"sort-change"`: Nach Klick oder Tastaturaktivierung einer sortierbaren Spalte.
 * - `"row-click"`: Bei Klick oder `Enter`/`Leertaste` auf einer Zeile bzw. einem mobilen Eintrag.
 * - `"row-hover"`: Beim Überfahren einer Zeile bzw. eines mobilen Eintrags mit der Maus.
 *
 * @property variant Optische Darstellungsvariante der Tabelle gemäß {@link TableVariant}.
 * @property options Optionale Zusatzeinstellungen wie fixierte Kopfzeile gemäß {@link TableOptions}.
 * @property containerClass Optionale zusätzliche CSS-Klassen für den Desktop-Scroll-Container und die Mobilansicht.
 * @property items Liste der darzustellenden Datenzeilen vom Typ {@link TableItem}.
 * @property columns Deklarative Spaltenkonfiguration ({@link TableColumn}[]) oder benutzerdefiniertes Kopfzeilen-Template.
 * @property renderRow Optionale Funktion zum individuellen Rendern der Zellen einer Desktop-Tabellenzeile.
 * @property renderMobile Optionale Funktion zum individuellen Rendern eines Eintrags in der Mobilansicht.
 * @property action Optionales Aktions-Template, das im Tabellenkopf (`"header"`) oder -fuß (`"footer"`) eingeblendet wird.
 * @property mobileBreakpoint Optionale Container-Breite in Pixeln, unterhalb der die Mobilansicht gerendert wird (Standard: `48rem`).
 */
export declare class TableWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    variant: TableVariant;
    options?: TableOptions;
    containerClass: string;
    items?: TableItem[];
    columns?: TableColumn[] | TemplateResult;
    renderRow?: (item: TableItem, index: number) => TemplateResult;
    renderMobile?: (item: TableItem, index: number) => TemplateResult;
    action?: {
        template: TemplateResult;
        position?: "header" | "footer";
    };
    mobileBreakpoint?: number;
    /** Aktueller interner Sortierzustand aus Spaltenschlüssel und Sortierrichtung. */
    private sortConfig;
    /** Kennzeichnet anhand der gemessenen Container-Breite, ob die Mobilansicht aktiv ist. */
    private isMobileView;
    private resizeObserver?;
    private hasMeasuredWidth;
    /**
     * Ermittelt die aktuell verfügbare Breite in Pixeln; fällt vor dem ersten Light-DOM-Render
     * auf die Breite des Elternelements zurück, falls das Host-Element noch Breite `0` hat.
     *
     * @returns Gemessene Breite in Pixeln.
     */
    private measureAvailableWidth;
    /**
     * Startet die Container-Breitenbeobachtung über `ResizeObserver`, um zwischen Desktop- und
     * Mobilansicht anhand des tatsächlich verfügbaren Platzes umzuschalten.
     */
    connectedCallback(): void;
    /**
     * Beendet die Container-Breitenbeobachtung beim Entfernen aus dem DOM.
     */
    disconnectedCallback(): void;
    /**
     * Bewertet den Ansichtsmodus vor dem Rendern neu, wenn sich {@link mobileBreakpoint} ändert.
     *
     * @param changedProperties Geänderte Eigenschaften der Komponente.
     */
    protected willUpdate(changedProperties: PropertyValues<this>): void;
    /**
     * Berechnet den wirksamen Container-Breakpoint in Pixeln. Ist {@link mobileBreakpoint} gesetzt,
     * wird dieser Wert verwendet; andernfalls `48rem` skaliert mit der aktuellen Basis-Schriftgröße.
     *
     * @returns Breakpoint in Pixeln.
     */
    private getEffectiveMobileBreakpoint;
    /**
     * Aktualisiert {@link isMobileView} anhand der gemessenen Container-Breite mit Hysterese,
     * damit Größenänderungen nahe der Schwelle kein mehrfaches Umschalten auslösen.
     *
     * @param width Aktuelle innere Breite des Host-Containers in Pixeln.
     */
    private updateViewportMode;
    /**
     * Rendert die Tabelle für Desktop- und Mobilansichten inklusive Sortierung über {@link tableUtils.sort},
     * Kopfzeile, Datenzeilen, optionaler Aktionszeile und mobiler Listenansicht.
     *
     * @returns Das Lit-TemplateResult der gesamten Tabellenkomponente.
     */
    render(): TemplateResult;
    /**
     * Rendert die Komponente direkt im Light DOM statt in einem Shadow DOM,
     * damit übergebene Zellen-Templates und globale Styles direkt greifen.
     *
     * @returns Das eigene Host-Element (`this`) als Render-Wurzel.
     */
    protected createRenderRoot(): HTMLElement;
    /**
     * Liest den Wert einer Zelle aus dem Datenobjekt ({@link TableItem}) über `col.accessor`
     * oder erzeugt ihn über die benutzerdefinierte Render-Funktion `col.cell`.
     *
     * @param item Datenobjekt der Zeile vom Typ {@link TableItem}.
     * @param col Konfiguration der Spalte vom Typ {@link TableColumn}.
     * @param index Nullbasierter Index der Zeile.
     * @returns Gerenderter Zellinhalt, ausgelesener Eigenschaftswert oder ein leerer String.
     */
    private getCellValue;
    /**
     * Ermittelt den `aria-sort`-Status einer Spalte anhand ihres Sortierschlüssels
     * und der aktuellen Sortierkonfiguration ({@link sortConfig}).
     *
     * @param sortKey Der Sortierschlüssel der Spalte.
     * @returns `"ascending"`, `"descending"` oder `"none"` für Screenreader.
     */
    private getAriaSort;
    /**
     * Rendert alle `<td>`-Zellen einer Desktop-Tabellenzeile anhand der Spaltendefinitionen ({@link columns}).
     *
     * @param item Datenobjekt der Zeile vom Typ {@link TableItem}.
     * @param index Nullbasierter Index der aktuellen Zeile.
     * @returns Das Lit-TemplateResult mit allen Datenzellen der Zeile.
     */
    private renderDeclarativeRow;
    /**
     * Rendert einen mobilen Listeneintrag über {@link ListComponent}, indem die Spalten gemäß
     * ihrer {@link MobileSlotRole} (`badge`, `title`, `subtitle`, `action`) zugeordnet werden.
     *
     * @param item Datenobjekt der Zeile vom Typ {@link TableItem}.
     * @param index Nullbasierter Index der aktuellen Zeile.
     * @returns Das Lit-TemplateResult mit dem konfigurierten `<list-item>`-Element.
     */
    private renderDeclarativeMobile;
    /**
     * Rendert die Tabellenkopfzeile. Ohne {@link columns} wird der `head`-Slot ausgegeben,
     * bei einem einzelnen Template direkt dieses Template und bei einem Spalten-Array die
     * `<th>`-Zellen inklusive Breiten, Ausrichtung, Barrierefreiheitsattributen und
     * Sortier-Icons über {@link tableUtils.icon}.
     *
     * @returns Das Lit-TemplateResult für den `<thead>`-Bereich.
     */
    private renderHeaders;
    /**
     * Schaltet die Sortierung für eine sortierbare Spalte über {@link tableUtils.nextSort} um
     * und versendet das Ereignis `"sort-change"` mit der neuen Konfiguration und Spaltendefinition.
     *
     * @param column Die angeklickte Spaltendefinition vom Typ {@link TableColumn}.
     */
    private handleSort;
    /**
     * Behandelt Tastatureingaben auf einer Tabellenzeile oder einem mobilen Eintrag und löst
     * bei `Enter` oder der Leertaste {@link handleRowClick} aus.
     *
     * @param item Betroffenes Datenelement der Zeile vom Typ {@link TableItem}.
     * @param index Nullbasierter Index der Zeile.
     * @param event Ausgelöstes Tastaturereignis.
     */
    private handleRowKeyDown;
    /**
     * Versendet bei Klick oder Tastaturaktivierung einer Zeile das Ereignis `"row-click"`
     * mit Datenelement, Zeilenindex und dem ursprünglichen DOM-Ereignis.
     *
     * @param item Angeklicktes Datenelement vom Typ {@link TableItem}.
     * @param index Nullbasierter Index der Zeile.
     * @param event Ursprüngliches DOM-Ereignis (`MouseEvent` oder `KeyboardEvent`).
     */
    private handleRowClick;
    /**
     * Versendet beim Überfahren einer Zeile mit dem Mauszeiger das Ereignis `"row-hover"`
     * mit Datenelement, Zeilenindex und dem ursprünglichen Mausereignis.
     *
     * @param item Betroffenes Datenelement vom Typ {@link TableItem}.
     * @param index Nullbasierter Index der Zeile.
     * @param event Ursprüngliches DOM-Mausereignis.
     */
    private handleRowHover;
}
declare global {
    interface HTMLElementTagNameMap {
        "table-widget": TableWidget;
    }
}
