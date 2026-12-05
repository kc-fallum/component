import { LitElement } from 'lit';
/**
 * Logo-Widget (`logo-widget`) zur asynchronen Anzeige des Vereins- oder Anwendungslogos.
 *
 * Ermittelt die Bildquelle entweder direkt über `src` oder lädt sie über
 * {@link appearanceClient.getSettings} (`logoDocumentId`). Dokument-IDs werden über
 * {@link downloadMediaAsBlob} als Blob geladen und als Objekt-URL gerendert; relative
 * Serverpfade werden mit {@link SERVER_BASE_URL} vervollständigt. Während des Ladens wird
 * ein Platzhalter angezeigt, bei fehlender Quelle oder Ladefehlern greift das Standard-Logo
 * (`"/media/svg/logo.svg"`).
 *
 * @property src Optionale Bildquelle als URL, Pfad oder Dokument-ID; wenn leer, wird das Logo aus den Erscheinungsbild-Einstellungen geladen.
 */
export declare class LogoWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    src?: string;
    private _logoTask;
    /**
     * Rendert abhängig vom Zustand des Lade-Tasks einen Skeleton-Platzhalter, das geladene Logo
     * oder im Fehlerfall das lokale Standard-Logo.
     *
     * @returns Das gerenderte Lit-HTML-Template für den aktuellen Ladezustand.
     */
    render(): import('lit-html').TemplateResult<1> | undefined;
}
declare global {
    interface HTMLElementTagNameMap {
        "logo-widget": LogoWidget;
    }
}
