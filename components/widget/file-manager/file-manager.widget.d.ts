import { FileDTO } from '@kc-fallum/frontend-lib';
import { LitElement, PropertyValues, TemplateResult } from 'lit';
/**
 * Dateimanager-Widget (`file-manager-widget`) zur Anzeige und Verwaltung von Dateien und
 * Verzeichnissen ({@link FileDTO}) einer Gameserver-Instanz.
 *
 * Bietet eine umschaltbare Tabellen- und Kachelansicht, eine Live-Suche nach Dateinamen,
 * klickbare Pfad-Navigation (Breadcrumbs), Mehrfachauswahl mit einblendbarer Aktionsleiste
 * sowie eine Drag-and-Drop-Upload-Ansicht inklusive Ordner-Upload. Kommuniziert über die
 * CustomEvents `"navigate"`, `"file-click"`, `"file-hover"`, `"file-upload"` und
 * `"selection-change"` mit der einbindenden Ansicht.
 *
 * @property instanceId Kennung der zugehörigen Gameserver-Instanz für Bildvorschauen über {@link storageClient}.
 * @property files Liste der im aktuellen Verzeichnis anzuzeigenden Dateien und Ordner ({@link FileDTO}).
 * @property currentPath Aktueller relativer Verzeichnispfad (Standard: `"/"`).
 * @property readonly Steuert, ob der Dateimanager schreibgeschützt betrieben wird.
 * @property viewMode Aktive Darstellungsart: `"table"` für Listen-/Tabellenansicht oder `"grid"` für Kachelansicht.
 * @property renderActions Optionale Render-Funktion für die Aktionen einer einzelnen Datei oder eines Ordners.
 * @property renderTool Optionale Render-Funktion für ein zusätzliches Werkzeug pro Eintrag.
 * @property renderToolbar Optionale Render-Funktion für die Auswahl-Aktionsleiste bei aktiver Mehrfachauswahl; erhält die ausgewählten {@link FileDTO}-Einträge sowie eine Funktion zum Aufheben der Auswahl.
 */
export declare class FileManagerWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    instanceId: string;
    files: FileDTO[];
    currentPath: string;
    readonly: boolean;
    viewMode: "table" | "grid";
    renderActions?: (file: FileDTO) => TemplateResult | unknown;
    renderTool?: (file: FileDTO) => TemplateResult | unknown;
    renderToolbar?: (selectedFiles: FileDTO[], clearSelection: () => void) => TemplateResult | unknown;
    isDragging: boolean;
    uploadFiles: File[];
    private searchQuery;
    private selectedPaths;
    private columns;
    /**
     * Hebt alle ausgewählten Dateien und Ordner auf, sendet ein leeres `"selection-change"`-Event
     * und stößt ein erneutes Rendern der Komponente an.
     */
    clearSelection(): void;
    /**
     * Filtert die vorhandenen Einträge nach der aktuellen Suchanfrage und rendert die Karte mit
     * Pfad-Navigation, Drag-and-Drop-Upload-Ansicht oder Tabellen-/Kachelansicht sowie optionaler
     * Auswahl-Toolbar.
     *
     * @returns Das gerenderte Lit-HTML-Template des Dateimanagers.
     */
    render(): TemplateResult<1>;
    /**
     * Leert die aktuelle Dateiauswahl vor dem Rendern, sobald in ein anderes Verzeichnis
     * (`currentPath`) gewechselt wurde.
     *
     * @param changedProperties Übersicht der geänderten Eigenschaften vor dem nächsten Update.
     */
    protected willUpdate(changedProperties: PropertyValues): void;
    /**
     * Rendert die Aktionsleiste mit Ansichts-Umschalter (Tabelle/Kacheln) und Live-Suchfeld.
     *
     * @param containerClass CSS-Klasse für den umschließenden Container der Aktionsleiste.
     * @returns Das Lit-HTML-Template der Aktionsleiste.
     */
    private renderActionBar;
    /**
     * Rendert die Upload-Ansicht zum Hochladen einzelner Dateien oder ganzer Verzeichnisse.
     * Nach der Dateiauswahl wird `isDragging` beendet und das Event `"file-upload"` ausgelöst.
     *
     * @returns Das Lit-HTML-Template der Upload-Ansicht.
     */
    private renderUploadView;
    /**
     * Rendert die gefilterten Dateien in der Tabellenansicht (`table-widget`) und leitet
     * Zeilenklicks an {@link handleItemClick} sowie Hover-Ereignisse als `"file-hover"` weiter.
     *
     * @param filteredFiles Bereits nach der Suchanfrage gefilterte Liste der {@link FileDTO}-Einträge.
     * @param hasSelection Gibt an, ob aktuell mindestens ein Eintrag ausgewählt ist.
     * @returns Das Lit-HTML-Template der Tabellenansicht.
     */
    private renderTableView;
    /**
     * Schaltet den Auswahlzustand eines einzelnen Eintrags um und benachrichtigt die Umgebung
     * per `"selection-change"`-Event über alle aktuell markierten Dateien und Pfade.
     *
     * @param file Der auszuwählende oder abzuwählende {@link FileDTO}-Eintrag.
     * @param e Optionales Auslöser-Event, dessen Weiterleitung unterbunden wird.
     */
    private toggleSelectFile;
    /**
     * Rendert die gefilterten Einträge als Kartenraster inklusive Bildvorschau oder Typ-Icon,
     * Auswahl-Schalter und Aktionsbereich pro Karte.
     *
     * @param filteredFiles Bereits nach der Suchanfrage gefilterte Liste der {@link FileDTO}-Einträge.
     * @param hasSelection Gibt an, ob aktuell mindestens ein Eintrag ausgewählt ist.
     * @returns Das Lit-HTML-Template der Kachelansicht.
     */
    private renderGridView;
    /**
     * Rendert die Pfad-Navigation im Kopfbereich: Im Hauptverzeichnis wird ein kurzer Hinweistext
     * angezeigt, in Unterverzeichnissen eine klickbare Breadcrumb-Leiste ab dem Hauptverzeichnis.
     *
     * @returns Das Lit-HTML-Template der Pfad-Navigation.
     */
    private renderPathNavigation;
    /**
     * Zerlegt `currentPath` in einzelne Verzeichnis-Segmente mit jeweiligem Anzeigenamen und
     * vollständigem Zielpfad für die Breadcrumb-Navigation.
     *
     * @returns Geordnete Liste der Pfadsegmente mit `name` und kumulativem `path`.
     */
    private getPathSegments;
    /**
     * Löst das CustomEvent `"navigate"` mit dem gewünschten Zielverzeichnis aus.
     *
     * @param path Der relative Zielpfad, zu dem navigiert werden soll.
     */
    private handleNavigate;
    /**
     * Rendert den Tab-Umschalter zwischen Tabellen- und Kachelansicht.
     *
     * @returns Das Lit-HTML-Template des Ansichtsumschalters.
     */
    private renderSwitch;
    /**
     * Behandelt einen Klick auf eine Datei oder einen Ordner: Bei Ordnern wird über
     * {@link handleNavigate} in das Verzeichnis gewechselt, bei Dateien wird `"file-click"` gefeuert.
     *
     * @param file Der angeklickte {@link FileDTO}-Eintrag.
     */
    private handleItemClick;
    /**
     * Prüft anhand der Dateiendung, ob es sich bei einem Eintrag um eine unterstützte Bilddatei handelt.
     *
     * @param f Der zu prüfende {@link FileDTO}-Eintrag.
     * @returns `true`, wenn der Eintrag eine Datei mit bekannter Bildendung ist; sonst `false`.
     */
    private isImage;
    /**
     * Ermittelt für Bilddateien die direkte Abruf-URL über {@link storageClient.getFileUrl},
     * sofern eine `instanceId` gesetzt ist.
     *
     * @param file Der {@link FileDTO}-Eintrag, für den eine Vorschau-URL benötigt wird.
     * @returns Die vollständige Bild-URL oder `null`, wenn es kein Bild ist oder keine `instanceId` vorliegt.
     */
    private getFileImageUrl;
    /**
     * Wählt anhand von Eintragstyp und Dateiendung passende FontAwesome-Icon-Klassen aus.
     *
     * @param f Der {@link FileDTO}-Eintrag, für den ein Symbol ermittelt wird.
     * @returns Die FontAwesome-CSS-Klassen des passenden Datei- oder Ordnersymbols.
     */
    private getFileIcon;
    /**
     * Erzeugt die Tabellenzellen für eine einzelne Datei- oder Ordnerzeile in der Tabellenansicht
     * inklusive Vorschau bzw. Icon, Auswahl-Schalter, Dateigröße ({@link formatSize}), Datum
     * ({@link formatDate}) und Aktionsspalte.
     *
     * @param f Der darzustellende {@link FileDTO}-Eintrag.
     * @returns Das Lit-HTML-Template der Tabellenzellen (`<td>`) für diesen Eintrag.
     */
    private renderRow;
}
declare global {
    interface HTMLElementTagNameMap {
        "file-manager-widget": FileManagerWidget;
    }
}
