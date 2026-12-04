import { ChartTypeRegistry } from 'chart.js';
/**
 * Definiert die Darstellungsvariante des {@link PieChart}:
 * - `"default"`: Vollständiges Kreisdiagramm ohne inneren Ausschnitt.
 * - `"donut"`: Ringdiagramm mit ausgeschnittener Mitte.
 * - `"text"`: Ringdiagramm mit zentriertem Titel und Untertitel über {@link centerTextPlugin}.
 */
export type PieChartVariant = "donut" | "default" | "text";
/**
 * Zusätzliche Metadaten an einem Chart.js-Dataset des {@link PieChart}
 * zur individuellen Darstellung von Tooltip-Titeln und Strafenzahlen.
 *
 * @property customLabels Optionale abweichende Beschriftungen je Segment für den Tooltip-Titel.
 * @property customAnzahl Optionale Anzahl an Strafen je Segment, die im Tooltip hinter dem Euro-Betrag angezeigt wird.
 */
export interface CustomPieDataset {
    customLabels?: string[];
    customAnzahl?: number[];
}
/**
 * Erweitert die Chart.js-Typdefinitionen um die Konfigurationsoptionen des
 * {@link centerTextPlugin} innerhalb der Plugin-Optionen.
 */
declare module "chart.js" {
    /**
     * @property centerTextPlugin Konfigurationsoptionen für den zentrierten Text im Ringdiagramm ({@link centerTextPlugin}) mit Titel, Untertitel, Variante und Textfarben.
     */
    interface PluginOptionsByType<TType extends keyof ChartTypeRegistry> {
        centerTextPlugin?: {
            title?: string;
            subtitle?: string;
            variant?: PieChartVariant;
            titleColor?: string;
            subtitleColor?: string;
        };
    }
}
