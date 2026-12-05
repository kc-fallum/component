import { PropertyValues } from 'lit';
import { BaseWidget } from '../../base.widget';
/**
 * Beschreibt einen einzelnen durchsuchbaren Eintrag für die {@link SearchWidget}-Ergebnisliste.
 *
 * @property id Eindeutige Kennung des Eintrags für die effiziente Listen-Darstellung.
 * @property label Haupttitel des Eintrags, nach dem bei der Suche gefiltert wird.
 * @property description Ergänzende Beschreibung, die unterhalb des Titels im Dropdown angezeigt wird.
 */
interface Data {
    id: string;
    label: string;
    description: string;
}
/**
 * Stellt eine Suchleiste (`search-bar`) mit direkter Texteingabe, Tastaturkürzel (`Strg+K`),
 * optionalem Ergebnis-Dropdown und Tastaturnavigation (Pfeiltasten, Enter, Escape) dar.
 * Erweitert {@link BaseWidget} und nutzt {@link TextInput} sowie {@link ShortcutController}.
 *
 * @property data Durchsuchbare Datenliste, aus der bei Eingabe passende Einträge gefiltert werden.
 * @property showResults Gibt an, ob gefilterte Treffer direkt als Dropdown unterhalb der Suchleiste angezeigt werden.
 * @property placeholder Platzhaltertext für das Suchfeld.
 */
export declare class SearchWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    data: Data[];
    showResults: boolean;
    placeholder: string;
    private isOpen;
    private currentQuery;
    private selectedIndex;
    private inputElement;
    private resultsEl?;
    private filteredData;
    private lastQuery;
    private lastData;
    private cachedFilteredData;
    /**
     * Initialisiert die Suchleiste und registriert über den {@link ShortcutController}
     * die Escape-Taste zum Schließen des geöffneten Ergebnis-Dropdowns.
     */
    constructor();
    /**
     * Registriert beim Einhängen ins DOM einen globalen Klick-Listener,
     * damit das Dropdown bei Klicks außerhalb der Suchleiste geschlossen wird.
     */
    connectedCallback(): void;
    /**
     * Entfernt den globalen Klick-Listener beim Aushängen aus dem DOM.
     */
    disconnectedCallback(): void;
    /**
     * Rendert die Suchleiste mit Eingabefeld ({@link TextInput}), Shortcut-Anzeige (`Strg+K`),
     * Aktions-Slot sowie dem optionalen Ergebnis-Dropdown.
     *
     * @returns Das gerenderte Lit-Template der Suchleiste.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Aktualisiert die zwischengespeicherten Suchergebnisse vor dem Rendern,
     * sobald sich die Datenquelle {@link data} oder der aktuelle Suchbegriff ändert.
     *
     * @param changedProperties - Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     */
    protected willUpdate(changedProperties: PropertyValues): void;
    /**
     * Öffnet die Ergebnisliste als Popover, sobald sie nach der Eingabe gerendert wurde.
     *
     * @param changedProperties Map der geänderten Lit-Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Steuert die Tastaturnavigation durch das geöffnete Ergebnis-Dropdown
     * mittels Pfeiltasten (hoch/runter) und übernimmt den markierten Eintrag per Enter.
     *
     * @param e - Das ausgelöste Tastaturereignis.
     */
    private handleKeydown;
    /**
     * Scrollt den aktuell per Tastatur markierten Ergebniseintrag nach dem Rendern
     * in den sichtbaren Bereich des Dropdowns.
     */
    private scrollToSelected;
    /**
     * Filtert {@link data} anhand des übergebenen Suchbegriffs ohne Berücksichtigung
     * der Groß-/Kleinschreibung und nutzt bei identischer Anfrage und Datenquelle einen Cache.
     *
     * @param query - Der aktuelle Suchtext aus dem Eingabefeld.
     * @returns Liste aller passenden {@link Data}-Einträge.
     */
    private getFilteredData;
    /**
     * Schließt das Ergebnis-Dropdown, sobald ein Klick außerhalb der Komponente erfolgt.
     *
     * @param e - Das globale Klick-Ereignis am Dokument.
     */
    private handleDocumentClick;
    /**
     * Fokussiert bei Auslösung des `Strg+K`-Shortcuts das Suchfeld und öffnet bei Bedarf
     * das Ergebnis-Dropdown.
     *
     * @param e - Optionales Ereignis des Shortcut-Widgets, dessen Weiterleitung gestoppt wird.
     */
    private handleShortcutAction;
    /**
     * Fokussiert bei Klicks auf die Suchleiste das Eingabefeld und öffnet das Ergebnis-Dropdown,
     * ignoriert jedoch Klicks auf den Aktions-Slot oder die Ergebnisliste selbst.
     *
     * @param e - Das Klick-Ereignis auf den Suchcontainer.
     */
    private handleContainerClick;
    /**
     * Setzt den Eingabefokus auf das native `<input>`-Element im Shadow DOM des {@link TextInput}.
     */
    private focusInput;
    /**
     * Übernimmt den geänderten Suchtext aus dem {@link TextInput}, öffnet bei aktivierter
     * Ergebnisdarstellung das Dropdown und sendet ein `input`-Event mit Suchbegriff und Treffern.
     *
     * @param e - Benutzerdefiniertes `value-changed`-Event mit dem neuen Suchtext.
     */
    private onInput;
    /**
     * Verarbeitet die Auswahl eines Suchergebnisses, leert das Suchfeld, schließt das Dropdown
     * und sendet ein `click`-Event mit dem gewählten Eintrag im Detail-Objekt.
     *
     * @param result - Der ausgewählte {@link Data}-Eintrag.
     * @param e - Das auslösende Maus- oder Tastaturereignis.
     */
    private onClick;
}
declare global {
    interface HTMLElementTagNameMap {
        "search-bar": SearchWidget;
    }
}
export {};
