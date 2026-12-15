import { BaseWidget } from '../../compositores/base.widget';
/**
 * Optionen zum programmatischen Öffnen der Bildvorschau über {@link ImagePreviewWidget.open}.
 *
 * @property src Bild-URL, die in der Vorschau angezeigt werden soll.
 * @property title Optionaler Titel im Kopfbereich des Vorschaudialogs.
 * @property subtitle Optionaler Untertitel (z. B. Dateiname oder Spielername).
 * @property alt Optionaler Alternativtext für das angezeigte Bild.
 */
export interface ImagePreviewOptions {
    src?: string;
    title?: string;
    subtitle?: string;
    alt?: string;
}
/**
 * Modaler Bildvorschau-Dialog (`<image-preview>`) auf Basis von {@link BaseWidget}.
 *
 * Stellt ein Bild in einem nativen Top-Layer-`<dialog>`-Element zentriert und vergrößert dar
 * und schließt sich per Klick auf „Schließen“, Escape oder Klick auf das Backdrop.
 * Beim Schließen wird das Custom-Event `preview-close` ausgelöst.
 *
 * @property src Bild-URL, die in der Vorschau angezeigt wird.
 * @property title Überschrift im Dialogkopf (Standard: `"Bildvorschau"`).
 * @property subtitle Optionaler Untertitel unterhalb der Überschrift.
 * @property alt Alternativtext für das Vorschaubild.
 */
export declare class ImagePreviewWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    src: string;
    title: string;
    subtitle: string;
    alt: string;
    private dialog;
    /**
     * Öffnet den modalen Vorschaudialog und übernimmt optional übergebene Bild- und Textoptionen.
     *
     * @param options Optionale Werte für {@link ImagePreviewOptions}, die vor dem Öffnen gesetzt werden.
     * @returns Promise, das aufgelöst wird, sobald der Dialog geöffnet wurde.
     */
    open(options?: ImagePreviewOptions): Promise<void>;
    /**
     * Schließt den modalen Vorschaudialog, sofern er aktuell geöffnet ist.
     */
    close(): void;
    /**
     * Rendert den nativen `<dialog>` mit Kopfzeile, Schließen-Button und dem vergrößerten Bild.
     *
     * @returns Das Lit-HTML-Template des Bildvorschau-Dialogs.
     */
    render(): import('lit-html').TemplateResult<1>;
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
