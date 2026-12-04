import { TemplateResult } from 'lit';
/**
 * Sammlung allgemeiner Hilfsfunktionen für Sortierung, Filterung und Sortier-Icons
 * in Tabellenkomponenten wie {@link TableWidget}.
 */
export declare const tableUtils: {
    /**
     * Sortiert eine Liste von Datenobjekten anhand eines Eigenschaftsschlüssels, ohne das
     * ursprüngliche Array zu verändern. Über Punkte getrennte Pfade (z. B. `"spieler.name"`)
     * lösen verschachtelte Eigenschaften auf; Zeichenketten werden ohne Berücksichtigung der
     * Groß- und Kleinschreibung verglichen.
     *
     * @param data Zu sortierende Datenzeilen.
     * @param key Eigenschaftsname oder punktgetrennter Pfad, nach dem sortiert werden soll.
     * @param direction Gewünschte Sortierrichtung (`"asc"` aufsteigend oder `"desc"` absteigend).
     * @returns Ein neues, entsprechend sortiertes Array.
     */
    sort(data: any[], key: string, direction: "asc" | "desc"): any[];
    /**
     * Filtert eine Liste von Datenobjekten anhand eines Suchbegriffs über mehrere angegebene
     * Eigenschaftspfade (inklusive punktgetrennter Verschachtelungen). Die Suche ignoriert
     * Groß- und Kleinschreibung.
     *
     * @param data Zu filternde Datenzeilen.
     * @param query Suchbegriff; bei leerem Wert wird `data` unverändert zurückgegeben.
     * @param keys Liste der Eigenschaftsnamen bzw. -pfade, in denen gesucht werden soll.
     * @returns Gefiltertes Array mit allen passenden Einträgen.
     */
    filter(data: any[], query: string, keys: string[]): any[];
    /**
     * Berechnet die nächste Sortierkonfiguration beim Klick auf eine Spalte.
     * Ist die gewählte Spalte bereits aufsteigend (`"asc"`) sortiert, wird auf absteigend
     * (`"desc"`) umgeschaltet; ansonsten beginnt die Sortierung aufsteigend (`"asc"`).
     *
     * @param currentConfig Aktuelle Sortierkonfiguration mit `key` und `direction`.
     * @param newKey Sortierschlüssel der neu angeklickten Spalte.
     * @returns Neue Sortierkonfiguration mit aktualisiertem `key` und neuer `direction`.
     */
    nextSort(currentConfig: {
        key: string;
        direction: string;
    }, newKey: string): any;
    /**
     * Rendert das passende FontAwesome-Sortier-Icon für eine Tabellenspalte.
     * Inaktive Spalten erhalten ein dezentes Doppelpfeil-Symbol, die aktiv sortierte Spalte
     * einen hervorgehobenen Aufwärts- oder Abwärtspfeil.
     *
     * @param currentKey Aktuell aktiver Sortierschlüssel der Tabelle.
     * @param columnKey Sortierschlüssel der darzustellenden Spalte.
     * @param direction Aktuelle Sortierrichtung (`"asc"` oder `"desc"`).
     * @returns Das Lit-TemplateResult mit dem jeweiligen Sortier-Icon.
     */
    icon(currentKey: string, columnKey: string, direction: string): TemplateResult;
};
