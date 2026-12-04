import { LitElement, TemplateResult } from 'lit';
/**
 * Anwendungsübergreifendes Header-Widget (`<header-widget>`) mit drei benannten Slots
 * (`left`, `center` und `right`) für Navigation, Titel und Aktionen im Kopfbereich.
 *
 * @property fixed Fixiert die Kopfzeile am oberen Bildschirmrand, wenn `true`.
 * @property fullWidth Erstreckt den Inhaltsbereich des Headers über die volle Breite, wenn `true`.
 */
export declare class HeaderWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    fixed: boolean;
    fullWidth: boolean;
    /**
     * Rendert das `<header>`-Grundgerüst mit `role="banner"` und den drei Bereichen `left`, `center` und `right`.
     *
     * @returns Das Lit-HTML-Template der Header-Komponente.
     */
    render(): TemplateResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "header-widget": HeaderWidget;
    }
}
