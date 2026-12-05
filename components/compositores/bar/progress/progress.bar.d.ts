import { TemplateResult } from 'lit';
import { BaseWidget } from '../../base.widget';
/**
 * Stellt eine Fortschrittsanzeige (`progress-bar`) wahlweise als durchgehenden Balken
 * mit Prozentangabe oder als farbcodierte Segment-Anzeige dar.
 * Erweitert {@link BaseWidget}.
 *
 * @property variant Darstellungsart der Fortschrittsanzeige (`"default"` für durchgehenden Balken, `"segmented"` für einzelne Segmente).
 * @property segments Anzahl der angezeigten Segmente im `"segmented"`-Modus.
 * @property label Beschriftung oberhalb der Fortschrittsanzeige.
 * @property value Prozentualer Fortschrittswert. Die Standardvariante begrenzt den Balken per CSS auf 0 bis 100.
 * @property className Zusätzliche CSS-Klassen für den äußeren Container.
 * @property renderValue Steuerflag zur Anzeige des Werts als Eigenschaft der Komponente.
 */
export declare class ProgressWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    variant: "default" | "segmented";
    segments: number;
    label: string;
    value: number;
    className: string;
    renderValue: boolean;
    /**
     * Rendert die Fortschrittsanzeige abhängig von {@link variant} entweder als
     * farbcodierte Segmentleiste oder als durchgehenden Prozentbalken, dessen Breite CSS berechnet.
     *
     * @returns Das gerenderte Lit-Template der Fortschrittsanzeige.
     */
    render(): TemplateResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "progress-bar": ProgressWidget;
    }
}
