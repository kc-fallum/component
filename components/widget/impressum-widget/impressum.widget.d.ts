import { BaseWidget } from '../../compositores/base.widget';
/**
 * Impressum-Widget (`impressum-widget`) für KCFallum auf Basis von {@link BaseWidget}.
 *
 * Stellt die gesetzlich vorgeschriebene Anbieterkennzeichnung nach § 5 DDG und
 * § 18 Abs. 2 MStV inklusive Postanschrift und Kontakt-E-Mail-Adressen dar.
 */
export declare class ImpressumWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    /**
     * Rendert die Pflichtangaben des Impressums sowie die Kontaktadressen als HTML-Template.
     *
     * @returns Das gerenderte Lit-HTML-Template mit den Angaben gemäß § 5 DDG.
     */
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "impressum-widget": ImpressumWidget;
    }
}
