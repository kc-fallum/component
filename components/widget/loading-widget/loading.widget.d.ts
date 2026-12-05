import { BaseWidget } from '../../compositores/base.widget';
/**
 * Ladeindikator-Widget (`loading-widget`) auf Basis von {@link BaseWidget}.
 *
 * Stellt eine animierte Punkt-Ladeanzeige für laufende Ladevorgänge in der Oberfläche dar.
 */
export declare class LoadingWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    /**
     * Rendert das animierte Lade-Element (`loading-dots`).
     *
     * @returns Das gerenderte Lit-HTML-Template des Ladeindikators.
     */
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "loading-widget": LoadingWidget;
    }
}
