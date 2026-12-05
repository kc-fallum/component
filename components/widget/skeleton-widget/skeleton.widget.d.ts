import { BaseWidget } from '../../compositores/base.widget';
/**
 * Ladeplatzhalter-Komponente (`<skeleton-widget>`), die während laufender Ladevorgänge
 * animierte Platzhalterflächen anzeigt. Baut auf {@link BaseWidget} auf und übernimmt
 * Größe sowie abgerundete Ecken vom jeweiligen Host-Element.
 */
export declare class SkeletonWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    /**
     * Erzeugt das HTML-Template für die animierte Platzhalterfläche.
     *
     * @returns Das gerenderte Lit-Template mit dem Platzhalter-Container.
     */
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "skeleton-widget": SkeletonWidget;
    }
}
