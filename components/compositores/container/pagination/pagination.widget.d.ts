import { TemplateResult } from 'lit';
import { BaseWidget } from '../../base.widget';
/**
 * Reines Darstellungs-Widget für eine Seitennavigation (Paginierung).
 * Erweitert {@link BaseWidget}, stellt drei benannte Slots (`previous`, `info` und `next`)
 * für Beschriftungen sowie den Seitenhinweis bereit und delegiert die eigentliche Seitenlogik
 * über die Custom-Events `previous` und `next` an übergeordnete Komponenten.
 *
 * @property disablePrevious Deaktiviert die Schaltfläche für die vorherige Seite und verhindert das `previous`-Event.
 * @property disableNext Deaktiviert die Schaltfläche für die nächste Seite und verhindert das `next`-Event.
 */
export declare class PaginationWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    disablePrevious: boolean;
    disableNext: boolean;
    /**
     * Rendert die Navigationsleiste mit Zurück-Button, mittlerem Infobereich und Weiter-Button.
     *
     * @returns Das gerenderte Lit-Template der Paginierung.
     */
    render(): TemplateResult;
    /**
     * Löst das Custom-Event `previous` aus, sofern die Zurück-Schaltfläche nicht deaktiviert ist.
     */
    private handlePrevious;
    /**
     * Löst das Custom-Event `next` aus, sofern die Weiter-Schaltfläche nicht deaktiviert ist.
     */
    private handleNext;
}
declare global {
    interface HTMLElementTagNameMap {
        "pagination-widget": PaginationWidget;
    }
}
