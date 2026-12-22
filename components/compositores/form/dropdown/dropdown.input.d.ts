import { PropertyValues } from 'lit';
import { BaseInput } from '../base.input';
/**
 * Beschreibt einen einzelnen wählbaren Eintrag in einem {@link DropdownInput}.
 *
 * @property id Eindeutige Kennung des Eintrags, die bei Auswahl als Wert übernommen wird.
 * @property name Sichtbarer Anzeigename des Eintrags im Menü und auf dem Auswahl-Button.
 */
export interface DropdownItem {
    id: string;
    name: string;
}
/**
 * Stellt ein Dropdown-Eingabefeld auf Basis von {@link BaseInput} dar.
 * Zeigt auf Desktop-Geräten ein Popover-Menü und auf schmalen Ansichten oder Touch-Geräten
 * ein Bottom-Sheet zur Auswahl eines {@link DropdownItem} an und unterstützt Tastaturnavigation
 * sowie inkrementelle Buchstabensuche.
 *
 * @property label Platzhalter- bzw. Beschriftungstext, der angezeigt wird, solange kein Eintrag ausgewählt ist.
 * @property items Liste der auswählbaren Einträge vom Typ {@link DropdownItem}.
 * @property embedded Blendet abgerundete Ecken und die obere Rahmenlinie aus, wenn das Feld eingebettet dargestellt wird (Standard: `true`).
 */
export declare class DropdownInput extends BaseInput {
    static styles: import('lit').CSSResult[];
    label: string;
    items: DropdownItem[];
    embedded: boolean;
    private mediaQuery;
    private isOpen;
    private isMobileView;
    private menuEl;
    private searchString;
    private searchTimeout?;
    private activeIndex;
    /**
     * Registriert beim Einhängen ins DOM Event-Listener für Media-Queries, globale Klicks
     * und Tastatureingaben.
     */
    connectedCallback(): void;
    /**
     * Entfernt beim Aushängen aus dem DOM alle registrierten Event-Listener und laufende Such-Timer.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den Auswahl-Button sowie im geöffneten Zustand das Desktop-Popover oder
     * das mobile Bottom-Sheet mit allen {@link DropdownItem}-Einträgen.
     *
     * @returns Das gerenderte HTML-Template des Dropdowns.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Öffnet das Desktop-Popover nach dem Rendern und richtet es am Auslöser aus.
     *
     * @param changedProperties Übersicht der seit dem letzten Render-Durchlauf geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Aktualisiert den Status für die mobile Ansicht, wenn die Media-Query auslöst.
     *
     * @param e Das auslösende MediaQueryListEvent.
     */
    private handleMediaChange;
    /**
     * Öffnet das Dropdown-Menü und blendet das Popover ein, sobald es gerendert wurde.
     */
    private openDropdown;
    /**
     * Wechselt den Öffnungszustand des Dropdown-Menüs.
     *
     * @param e Das auslösende Ereignis.
     */
    private toggleDropdown;
    /**
     * Schließt das Dropdown-Menü, blendet das Popover aus und setzt Suchzustände zurück.
     */
    private closeDropdown;
    /**
     * Setzt den ausgewählten Wert, schließt das Dropdown und löst ein `"selected"`-Event aus.
     *
     * @param value Die ID des ausgewählten {@link DropdownItem}.
     */
    private onClick;
    /**
     * Verarbeitet Tastatureingaben zur Steuerung des Dropdowns, Navigation und inkrementellen Suche.
     *
     * @param e Das ausgelöste Tastaturereignis.
     */
    private handleKeyDown;
    /**
     * Führt die inkrementelle Suche anhand der Tastatureingabe aus und fokussiert das passende Element.
     * Der Suchpuffer wird nach 700 ms ohne weitere Eingabe automatisch geleert.
     *
     * @param char Das eingegebene Zeichen.
     */
    private performTypeAhead;
    /**
     * Navigiert schrittweise durch die Elemente anhand der Pfeiltasten.
     *
     * @param direction Die Schrittrichtung (1 für vorwärts, -1 für rückwärts).
     */
    private navigateItems;
    /**
     * Fokussiert das aktuell ausgewählte Element oder das erste Element der Liste.
     */
    private focusCurrentOrSelectedItem;
    /**
     * Fokussiert das angegebene Dropdown-Element und scrollt es in den sichtbaren Bereich.
     *
     * @param element Das zu fokussierende HTML-Element.
     */
    private focusItemElement;
}
declare global {
    interface HTMLElementTagNameMap {
        "dropdown-input": DropdownInput;
    }
}
