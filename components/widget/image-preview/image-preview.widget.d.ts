import { PropertyValues } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Optionen zum programmatischen Öffnen der Bildvorschau über {@link ImagePreviewWidget.open}.
 *
 * @property src Bild-URL, die in der Vorschau angezeigt werden soll.
 * @property thumbnailSrc Optionale Vorschaubild-URL, die sofort angezeigt wird, bis `src` geladen ist.
 * @property title Optionaler Titel im Kopfbereich des Vorschaudialogs.
 * @property subtitle Optionaler Untertitel (z. B. Dateiname oder Spielername).
 * @property alt Optionaler Alternativtext für das angezeigte Bild.
 * @property downloadUrl Optionale Download-URL (z. B. für die Originalauflösung).
 * @property downloadFilename Optionaler Dateiname für den Download.
 * @property showDownload Blendet den Download-Button im Kopfbereich ein.
 */
export interface ImagePreviewOptions {
    src?: string;
    thumbnailSrc?: string;
    title?: string;
    subtitle?: string;
    alt?: string;
    downloadUrl?: string;
    downloadFilename?: string;
    showDownload?: boolean;
}
/**
 * Modaler Bildvorschau-Dialog (`<image-preview>`) auf Basis von {@link BaseWidget}.
 *
 * Stellt ein Bild in einem nativen Top-Layer-`<dialog>`-Element zentriert und vergrößert dar
 * und schließt sich per Klick auf den Schließen-Button, Escape oder Klick auf das Backdrop.
 * Unterstützt progressives Laden über {@link thumbnailSrc} sowie einen optionalen Download-Button
 * für die Originalauflösung (`preview-download`-Event oder {@link downloadUrl}).
 * Beim Schließen wird das Custom-Event `preview-close` ausgelöst.
 *
 * @property src Bild-URL, die in der Vorschau angezeigt wird.
 * @property thumbnailSrc Optionale Thumbnail-URL als sofort sichtbarer Platzhalter während `src` lädt.
 * @property title Überschrift im Dialogkopf (Standard: `"Bildvorschau"`).
 * @property subtitle Optionaler Untertitel unterhalb der Überschrift.
 * @property alt Alternativtext für das Vorschaubild.
 * @property downloadUrl Optionale Download-URL für die Originaldatei.
 * @property downloadFilename Optionaler Dateiname für den Download.
 * @property showDownload Erzwingt die Anzeige des Download-Buttons im Kopfbereich.
 */
export declare class ImagePreviewWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    src: string;
    thumbnailSrc: string;
    title: string;
    subtitle: string;
    alt: string;
    downloadUrl: string;
    downloadFilename: string;
    showDownload: boolean;
    private isMainImageLoaded;
    private isOpen;
    private dialog;
    private releaseScope?;
    private readonly formatForAria;
    /** Schließt die geöffnete Bildvorschau per `Escape` im exklusiven Scope. */
    protected handleEscape(): void;
    /** Gibt den exklusiven Scope beim Entfernen aus dem DOM frei. */
    disconnectedCallback(): void;
    /**
     * Öffnet den modalen Vorschaudialog und übernimmt optional übergebene Bild- und Textoptionen.
     *
     * @param options Optionale Werte für {@link ImagePreviewOptions}, die vor dem Öffnen gesetzt werden.
     * @returns Promise, das aufgelöst wird, sobald der Dialog geöffnet wurde.
     */
    open(options?: ImagePreviewOptions): Promise<void>;
    /**
     * Setzt den Ladezustand zurück, sobald sich die Haupt-Bildquelle {@link src} ändert.
     *
     * @param changedProperties Übersicht der seit dem letzten Rendervorgang geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Schließt den modalen Vorschaudialog, sofern er aktuell geöffnet ist.
     */
    close(): void;
    /**
     * Rendert den nativen `<dialog>` mit Kopfzeile, optionaler Download-Aktion, Schließen-Button
     * sowie dem vergrößerten Bild (mit optionalem Thumbnail-Platzhalter bis zum vollständigen Laden).
     *
     * @returns Das Lit-HTML-Template des Bildvorschau-Dialogs.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Markiert das Hauptbild als geladen, damit ein eventuell angezeigter Thumbnail-Platzhalter
     * ausgeblendet werden kann.
     */
    private handleMainImageLoad;
    /**
     * Löst das `preview-download`-Event aus und startet bei vorhandener {@link downloadUrl}
     * einen direkten Dateidownload, sofern kein Listener das Event per `preventDefault()` abfängt.
     */
    private handleDownloadClick;
    /**
     * Benachrichtigt Elternkomponenten über das Schließen des Vorschaudialogs.
     */
    private handleClose;
}
declare global {
    interface HTMLElementTagNameMap {
        "image-preview": ImagePreviewWidget;
    }
}
