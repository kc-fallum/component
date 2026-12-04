import { ChartTypeRegistry } from 'chart.js';
/**
 * Legt den Linienverlauf im {@link LineChart} fest:
 * - `"default"`: Geglättete Kurve.
 * - `"linear"`: Gerade Verbindungen zwischen den Datenpunkten.
 * - `"step"`: Gestufter Linienverlauf.
 */
export type LineChartType = "default" | "linear" | "step";
/**
 * Erweitert die Chart.js-Typdefinitionen um die Konfigurationsoptionen des
 * {@link averageLinePlugin} innerhalb der Plugin-Optionen.
 */
declare module "chart.js" {
    /**
     * @property averageLinePlugin Konfigurationsoptionen für die gestrichelte Durchschnittslinie ({@link averageLinePlugin}) mit Durchschnittswert und Linienfarbe.
     */
    interface PluginOptionsByType<TType extends keyof ChartTypeRegistry> {
        averageLinePlugin?: {
            average?: number;
            color: string;
        };
    }
}
