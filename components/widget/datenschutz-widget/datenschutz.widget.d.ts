import { BaseWidget } from '../../compositores/base.widget';
/**
 * Datenschutz-Widget (`datenschutz-widget`) für KCFallum auf Basis von {@link BaseWidget}.
 *
 * Stellt die strukturierte Datenschutzerklärung gemäß Art. 13 DSGVO, TDDDG und KUG dar
 * (Verantwortlicher, Hosting/Server-Logfiles/Monitoring/MinIO/Backups, Benutzerkonto und
 * Club-Services, externe Dienstleister sowie Medien-, Speicher- und Betroffenenrechte).
 */
export declare class DatenschutzWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    /**
     * Rendert sämtliche rechtlichen Abschnitte der Datenschutzerklärung als HTML-Template.
     *
     * @returns Das gerenderte Lit-HTML-Template mit allen Datenschutzhinweisen.
     */
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "datenschutz-widget": DatenschutzWidget;
    }
}
