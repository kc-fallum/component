import { LitElement } from 'lit';
/**
 * Universelles Footer-Widget (`footer-widget`) für KCFallum.
 *
 * Zeigt den Copyright-Hinweis mit aktuellem Jahr, Schaltflächen für Impressum
 * ({@link ImpressumWidget}), Datenschutz ({@link DatenschutzWidget}) und Kontakt
 * ({@link ContactWidget}) gemäß § 5 DDG und Art. 13 DSGVO sowie optional Social- und
 * Kontakt-Symbole inklusive des benannten Slots `social-links`.
 *
 * @property hideSocials Blendet bei `true` den rechten Bereich mit PayPal-, Kontakt- und Slot-Icons aus.
 */
export declare class FooterWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    hideSocials: boolean;
    /**
     * Rendert die Fußzeile mit Copyright, rechtlichen Pflicht-Links und dem optionalen
     * Social-Icon-Bereich.
     *
     * @returns Das gerenderte Lit-HTML-Template des Footers.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Öffnet das {@link ImpressumWidget} in einem modalen {@link MessageForm}-Dialog.
     *
     * @returns Ein Promise, das aufgelöst wird, sobald der Dialog geschlossen wurde.
     */
    private openImpressum;
    /**
     * Öffnet das {@link DatenschutzWidget} in einem modalen {@link MessageForm}-Dialog.
     *
     * @returns Ein Promise, das aufgelöst wird, sobald der Dialog geschlossen wurde.
     */
    private openDatenschutz;
    /**
     * Öffnet das {@link ContactWidget} in einem modalen {@link MessageForm}-Dialog.
     *
     * @returns Ein Promise, das aufgelöst wird, sobald der Dialog geschlossen wurde.
     */
    private openKontakt;
}
declare global {
    interface HTMLElementTagNameMap {
        "footer-widget": FooterWidget;
    }
}
