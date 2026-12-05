import { PropertyValues } from 'lit';
import { BaseInput } from '../base.input';
/**
 * Schlankes Icon-Auswahl-Widget auf Basis von {@link BaseInput} und der FontAwesome-Solid-Icons
 * aus {@link FONT_AWESOME_ICONS}.
 * Nutzt `button-input` für den Auslöser und die Icon-Kacheln sowie `search-bar` zum Filtern.
 *
 * @property name Optionale Beschriftung oberhalb des Auswahlfelds, die auch im `"icon-changed"`-Event mitgegeben wird.
 * @property placeholder Platzhaltertext auf dem Button, solange kein Icon ausgewählt ist.
 */
export declare class IconPickerInput extends BaseInput {
    static styles: import('lit').CSSResult[];
    name: string;
    placeholder: string;
    private localValue;
    private isOpen;
    private searchQuery;
    private dropdownEl?;
    /**
     * Normalisiert beim Einhängen ins DOM den Startwert und registriert einen Klick-Listener
     * zum Schließen des Dropdowns bei Klicks außerhalb der Komponente.
     */
    connectedCallback(): void;
    /**
     * Entfernt beim Aushängen aus dem DOM den globalen Klick-Listener.
     */
    disconnectedCallback(): void;
    /**
     * Rendert das optionale Label, den Auswahl-Button mit aktuellem Icon-Vorschau-Symbol
     * sowie im geöffneten Zustand das Dropdown mit Suchfeld und Icon-Raster.
     *
     * @returns Das gerenderte HTML-Template des Icon-Pickers.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Öffnet das Icon-Menü als Popover, sobald es im DOM verfügbar ist.
     *
     * @param changedProperties Map der seit dem letzten Update geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Entfernt optionale FontAwesome-Stil- und `fa-`-Präfixe (z. B. `"fas fa-trophy"` -> `"trophy"`),
     * damit intern einheitlich mit dem reinen Icon-Namen gearbeitet werden kann.
     *
     * @param icon Der eingehende Icon-Name mit oder ohne FontAwesome-Präfixe.
     * @returns Der bereinigte Icon-Name ohne Präfix oder ein leerer String.
     */
    private normalizeIcon;
    /**
     * Filtert die Liste {@link FONT_AWESOME_ICONS} anhand der aktuellen Suchanfrage
     * und begrenzt das Ergebnis für eine flüssige Darstellung auf maximal 100 Icons.
     *
     * @returns Liste der passenden Icon-Namen (maximal 100 Einträge).
     */
    private getFilteredIcons;
    /**
     * Öffnet oder schließt das Icon-Auswahl-Dropdown, sofern das Feld nicht deaktiviert ist,
     * und setzt beim Schließen die Suchanfrage zurück.
     */
    private toggleDropdown;
    /**
     * Übernimmt das ausgewählte Icon als Wert im Format `fa-<icon>`, schließt das Dropdown,
     * leert die Suche und benachrichtigt übergeordnete Komponenten via {@link emitChange}.
     *
     * @param icon Der reine Icon-Name aus {@link FONT_AWESOME_ICONS} ohne `fa-`-Präfix.
     */
    private selectIcon;
    /**
     * Schließt das Dropdown und leert die Suchanfrage, sobald außerhalb der Komponente geklickt wird.
     *
     * @param e Das globale Klickereignis im Dokument.
     */
    private handleDocumentClick;
    /**
     * Löst die Events `"icon-changed"` (mit `name` und `value`) sowie `"change"` (mit `value`) aus,
     * jeweils mit dem vollständigen Icon-Bezeichner (`fa-<icon>` oder leerer String).
     */
    private emitChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "icon-picker-input": IconPickerInput;
    }
}
