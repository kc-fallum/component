import { PropertyValues } from 'lit';
import { BaseInput } from '../base.input';
/**
 * Beschreibt eine einzelne auswählbare Option für das {@link SelectWidget}.
 *
 * @property label Sichtbarer Anzeigetext der Option im Auswahlmenü.
 * @property value Eindeutiger technischer Wert, der bei Auswahl gespeichert und im Event übergeben wird.
 * @property description Optionaler erklärender Zusatztext unterhalb des Anzeigetexts.
 */
export interface MultiselectOption {
    label: string;
    value: string;
    description?: string;
}
/**
 * Ein kompaktes Auswahl-Widget auf Basis von {@link BaseInput}.
 * Unterstützt Einzel- und Mehrfachauswahl von {@link MultiselectOption}-Einträgen, eine optionale
 * Suchleiste sowie das Überladen des Suchbereichs über den benannten Slot `search`.
 * Im Mehrfachauswahl-Modus wird bei jeder Änderung sofort das Ereignis `"selection-change"` ausgelöst;
 * `"change"` folgt weiterhin erst beim Bestätigen über „Auswahl übernehmen“ bzw. direkt im Einzelmodus.
 *
 * @property options Liste aller verfügbaren Auswahloptionen vom Typ {@link MultiselectOption}.
 * @property selected Liste der aktuell ausgewählten Optionswerte (`value`).
 * @property renderSearchbar Steuert, ob im aufgeklappten Menü eine Suchleiste zum Filtern angezeigt wird.
 * @property multiple Aktiviert die Mehrfachauswahl mit Checkboxen und Bestätigungsbutton (bei `false` nur Einzelauswahl).
 * @property placeholder Platzhaltertext, der angezeigt wird, solange keine Option ausgewählt ist.
 * @property embedded Blendet abgerundete Ecken und die obere Rahmenlinie aus, wenn das Feld eingebettet dargestellt wird (Standard: `true`).
 */
export declare class SelectWidget extends BaseInput {
    static styles: import('lit').CSSResult[];
    options: MultiselectOption[];
    selected: string[];
    renderSearchbar: boolean;
    multiple: boolean;
    placeholder: string;
    embedded: boolean;
    private mediaQuery;
    private isOpen;
    private searchQuery;
    private useBottomSheet;
    private dropdownEl?;
    /**
     * Registriert beim Einhängen ins DOM die Listener für den Wechsel zwischen Desktop-Popover
     * und mobilem Bottom-Sheet sowie für Klicks außerhalb des Auswahlmenüs.
     */
    connectedCallback(): void;
    /**
     * Entfernt beim Aushängen aus dem DOM die registrierten Event-Listener.
     */
    disconnectedCallback(): void;
    /**
     * Schließt das Desktop-Popover bei Klicks außerhalb der Komponente.
     *
     * @param e Das auslösende Mausereignis.
     */
    private handleOutsideClick;
    /**
     * Aktualisiert die Darstellungsart für das Auswahlmenü bei Änderungen der Media-Query.
     *
     * @param e Das auslösende MediaQueryListEvent.
     */
    private handleMediaChange;
    /**
     * Rendert die Auswahlschaltfläche mit der aktuellen Auswahlzusammenfassung
     * sowie im geöffneten Zustand das Dropdown-Menü über {@link renderDropdown}.
     *
     * @returns Das gerenderte HTML-Template der Auswahlkomponente.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Öffnet das Desktop-Popover, sobald das Auswahlmenü gerendert wurde.
     *
     * @param changedProperties Sammlung der seit dem letzten Update geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Ermittelt den sichtbaren Text im geschlossenen Auswahlfeld anhand der gewählten Optionen.
     *
     * @returns Platzhaltertext, Anzahl ausgewählter Einträge oder Beschriftung der einzelnen Option.
     */
    private getDisplayValue;
    /**
     * Filtert die verfügbaren {@link options} anhand der aktuellen Suchanfrage und rendert
     * das geöffnete Dropdown inklusive optionaler Suchleiste (überladbar per `search`-Slot),
     * Optionsliste und Bestätigen-Button.
     *
     * @param mobile Gibt an, ob das Dropdown im mobilen Bottom-Sheet gerendert wird.
     * @returns Das gerenderte HTML-Template des Dropdown-Menüs.
     */
    private renderDropdown;
    /**
     * Leert die aktuelle Auswahl in {@link selected} und löst `"selection-change"` mit einem leeren Array aus.
     */
    private clearSelection;
    /**
     * Fügt den übergebenen Optionswert im Mehrfachauswahl-Modus zu {@link selected} hinzu bzw. entfernt ihn
     * und sendet `"selection-change"`, oder setzt ihn im Einzelauswahl-Modus als einzigen ausgewählten Wert
     * und schließt das Menü.
     *
     * @param value Der technische Wert (`value`) der angeklickten {@link MultiselectOption}.
     */
    private toggleSelection;
    /**
     * Versendet ein `"change"`-Event mit einer Kopie der aktuell ausgewählten Werte aus {@link selected}.
     */
    private onSubmit;
}
declare global {
    interface HTMLElementTagNameMap {
        "selection-input": SelectWidget;
    }
}
