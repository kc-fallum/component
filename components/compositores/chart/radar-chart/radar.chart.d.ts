import { ChartConfiguration } from 'chart.js';
import { BaseChart } from '../base.chart';
/**
 * Stellt ein Netz- bzw. Radardiagramm (`radar-chart`) auf Basis von Chart.js dar.
 * Erweitert {@link BaseChart} und erlaubt das Ein- und Ausblenden von Datenpunkten
 * sowie der Flächenfüllung.
 *
 * @property showDots Steuert, ob die einzelnen Datenpunkte auf den Radarlinien sichtbar sind.
 * @property fill Steuert, ob die vom Datensatz aufgespannte Fläche ausgefüllt wird.
 */
export declare class RadarChart extends BaseChart {
    showDots: boolean;
    fill: boolean;
    /**
     * Erstellt die Chart.js-Konfiguration für das Radardiagramm inklusive radialer Achsen,
     * Legende, Linien- und Punktdarstellung und wendet die konfigurierten Farben über
     * {@link BaseChart.applyColors} an.
     *
     * @returns Die vollständige Chart.js-Konfiguration für das Radardiagramm.
     */
    protected getChartConfig(): ChartConfiguration;
}
declare global {
    interface HTMLElementTagNameMap {
        "radar-chart": RadarChart;
    }
}
