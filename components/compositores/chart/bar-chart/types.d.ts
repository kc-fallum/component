import { ChartTypeRegistry } from 'chart.js';
/**
 * Legt die Ausrichtung der Balken im {@link BarChart} fest (`"vertical"` oder `"horizontal"`).
 */
export type BarAlignment = "vertical" | "horizontal";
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
