import { BaseInput } from '../base.input';
/**
 * Datei-Upload-Komponente auf Basis von {@link BaseInput} mit Drag-and-Drop-Unterstützung,
 * optionaler Verzeichnisauswahl, Limit- und Größenprüfung anhand von {@link VALIDATION_CONFIG}
 * sowie einer nativen modalen Bildvorschau.
 *
 * @property fileTypes Erlaubte Dateitypen im Format des HTML-`accept`-Attributs (Standard aus {@link VALIDATION_CONFIG}).
 * @property description Hinweistext unterhalb der Hauptzeile, z. B. zu erlaubten Formaten und Maximalgrößen.
 * @property text Haupttext innerhalb der Drag-and-Drop-Fläche.
 * @property filesLimit Maximale Anzahl gleichzeitig erlaubter Dateien bzw. Ordner (Standard aus {@link VALIDATION_CONFIG}).
 * @property maxFileSize Maximal erlaubte Dateigröße pro Datei in Kilobyte (Standard aus {@link VALIDATION_CONFIG}).
 * @property maxTotalSize Optional maximal erlaubte Gesamtgröße aller ausgewählten Dateien in Kilobyte.
 * @property allowDirectory Aktiviert die zusätzliche Schaltfläche zur Auswahl ganzer Ordner.
 * @property directoryText Beschriftung der Schaltfläche zur Ordnerauswahl.
 * @property allowDirectoryAttr Attribut-Accessor (`allow-directory`) zum Lesen und Setzen von {@link allowDirectory}.
 * @property files Liste der aktuell im Widget ausgewählten `File`-Objekte.
 */
export declare class UploadWidget extends BaseInput {
    static styles: import('lit').CSSResult[];
    fileTypes: string;
    description: string;
    text: string;
    filesLimit: number;
    maxFileSize: number;
    maxTotalSize?: number;
    allowDirectory: boolean;
    directoryText: string;
    private selectedFiles;
    private isDragging;
    private previewUrl;
    private previewName;
    private inputElement;
    private folderInputElement?;
    private previewDialog;
    get allowDirectoryAttr(): boolean;
    get files(): File[];
    /**
     * Gruppiert die ausgewählten Dateien anhand ihres `webkitRelativePath` in Ordner-Einträge
     * und einzelne Dateien, damit die Vorschauliste Ordner kompakt zusammenfassen kann.
     *
     * @returns Liste der aufbereiteten Anzeige-Einträge mit Gesamtgröße, Dateianzahl und eindeutigem Schlüssel.
     */
    private get displayEntries();
    /**
     * Setzt den Status für das Erlauben von Ordnerstrukturen über das Attribut `allow-directory`.
     *
     * @param val Wahrheitswert für die Aktivierung der Ordnerauswahl.
     */
    set allowDirectoryAttr(val: boolean);
    /**
     * Weist dem Widget programmatisch eine Liste von Dateien zu (nicht-Array-Werte leeren die Auswahl).
     *
     * @param val Liste der zuzuweisenden `File`-Objekte.
     */
    set files(val: File[]);
    /**
     * Rendert die Drag-and-Drop-Zone, die versteckten nativen Datei- und Ordner-Inputs
     * sowie die Liste der ausgewählten Dateien und Ordner mit Vorschau- und Entfernen-Aktionen
     * und den nativen Dialog für die Bildvorschau.
     *
     * @returns Das gerenderte HTML-Template des Upload-Widgets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Entfernt die angegebenen Dateien aus der aktuellen Auswahl und löst das `"files-selected"`-Event aus.
     *
     * @param filesToRemove Die aus der Auswahl zu entfernenden `File`-Objekte.
     */
    private removeFiles;
    /**
     * Öffnet die ausgewählte Datei in einem nativen Vorschau-Dialog, ohne andere geöffnete Formulare zu schließen.
     *
     * @param file Die in der Vorschau darzustellende Datei.
     */
    private previewFile;
    /**
     * Gibt die Objekt-URL der Vorschau frei, sobald der Dialog geschlossen wird.
     */
    private onPreviewClose;
    /**
     * Extrahiert die Dateiendung aus einem Dateinamen und kürzt sie für die Badge-Anzeige auf maximal 4 Zeichen.
     *
     * @param filename Vollständiger Name der Datei.
     * @returns Die Dateiendung in Großbuchstaben mit höchstens 4 Zeichen.
     */
    private getFileExtension;
    /**
     * Liest Dateien rekursiv aus einem `DataTransfer`-Objekt inklusive abgelegter Verzeichnisstrukturen aus
     * und hinterlegt den ermittelten relativen Pfad als `webkitRelativePath` an jeder Datei.
     *
     * @param dataTransfer Das `DataTransfer`-Objekt aus einem Drag-and-Drop-Ereignis.
     * @returns Ein Promise mit allen gefundenen `File`-Objekten inklusive relativem Pfad.
     */
    private extractFilesFromDataTransfer;
    /**
     * Verarbeitet hinzugefügte Dateien aus Drag-Events oder nativen Datei-/Ordner-Inputs,
     * prüft {@link filesLimit}, {@link maxFileSize} sowie {@link maxTotalSize}, zeigt bei Verstößen
     * eine native Validierungsmeldung und versendet bei Erfolg das `"files-selected"`-Event.
     *
     * @param e Optionales `DragEvent`, aus dem die Dateien über {@link extractFilesFromDataTransfer} gelesen werden.
     * @param input Optionales alternatives `HTMLInputElement` (z. B. das versteckte Ordner-Input-Element).
     */
    private processFiles;
}
declare global {
    interface HTMLElementTagNameMap {
        "upload-input": UploadWidget;
    }
}
