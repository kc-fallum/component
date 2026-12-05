import { ChartConfiguration } from 'chart.js';
import { BaseChart } from '../base.chart';
/**
 * Darstellungsart des Flächendiagramms ({@link AreaChart}):
 * - `"default"`: Geglättete Kurve.
 * - `"step"`: Gestufter Linienverlauf.
 * - `"linear"`: Gerade Verbindungen ohne Kurvenglättung.
 * - `"stacked"`: Gestapelte Datenreihen entlang beider Achsen.
 */
type AreaChartType = "default" | "step" | "linear" | "stacked";
/**
 * Stellt ein Flächendiagramm (`area-chart`) auf Basis eines Chart.js-Liniendiagramms dar.
 * Erweitert {@link BaseChart} und unterstützt geglättete, lineare, gestufte sowie gestapelte
 * Darstellungen über {@link AreaChartType}.
 *
 * @property type Gewählte Darstellungsvariante des Flächendiagramms ({@link AreaChartType}).
 */
export declare class AreaChart extends BaseChart {
    type: AreaChartType;
    /**
     * Erstellt die Chart.js-Konfiguration für das Flächendiagramm entsprechend {@link type},
     * setzt Achsen-Stapelung, Linienspannung sowie Legendenanzeige und wendet die definierten
     * Diagrammfarben über {@link BaseChart.applyColors} an.
     *
     * @returns Die vollständige Chart.js-Konfiguration für das Flächendiagramm.
     */
    protected getChartConfig(): ChartConfiguration;
}
declare global {
    interface HTMLElementTagNameMap {
        "area-chart": AreaChart;
    }
}
export {};
