import { BaseWidget } from '../../compositores/base.widget';
/**
 * Minimaler Vollbild-Bildvorschau-Dialog (`<image-preview>`) auf Basis von {@link BaseWidget}.
 * Zeigt ein einzelnes Bild in einem nativen Top-Layer-`<dialog>` mit schwebendem Schließen-Button.
 * Schließt sich per Klick auf den Button, den freien Hintergrund oder `Escape` und feuert `preview-close`.
 *
 * @property src Bild-URL der Vorschau.
 * @property alt Alternativtext für Barrierefreiheit.
 */
export declare class ImagePreviewWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    src: string;
    alt: string;
    private isOpen;
    private dialog;
    private releaseScope?;
    private readonly formatForAria;
    /** Schließt die geöffnete Bildvorschau per `Escape`. */
    protected handleEscape(): void;
    /** Gibt den exklusiven Hotkey-Scope beim Entfernen aus dem DOM frei. */
    disconnectedCallback(): void;
    /**
     * Öffnet den modalen Vorschaudialog mit optionaler neuer Bildquelle und Alternativtext.
     *
     * @param src Optionale Bild-URL.
     * @param alt Optionaler Alternativtext.
     */
    open(src?: string, alt?: string): Promise<void>;
    /** Schließt den modalen Vorschaudialog. */
    close(): void;
    /**
     * Rendert den Vollbild-`<dialog>` mit Schließen-Button und zentriertem Bild.
     *
     * @returns Das Lit-Template der Bildvorschau.
     */
    render(): import('lit-html').TemplateResult<1>;
    private handleClose;
}
declare global {
    interface HTMLElementTagNameMap {
        "image-preview": ImagePreviewWidget;
    }
}
