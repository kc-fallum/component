import { ChartConfiguration } from 'chart.js';
import { PropertyValues } from 'lit';
import { BaseChart } from '../base.chart';
import { PieChartVariant } from './types';
/**
 * Stellt ein Kreis- oder Ringdiagramm (`pie-chart`) auf Basis von Chart.js dar.
 * Erweitert {@link BaseChart} um Darstellungsvarianten ({@link PieChartVariant}),
 * optionalen Mitteltext über {@link centerTextPlugin} sowie benutzerdefinierte
 * Tooltip-Ausgaben mithilfe von {@link CustomPieDataset}.
 *
 * @property variant Darstellungsvariante des Diagramms (`"default"`, `"donut"` oder `"text"`, siehe {@link PieChartVariant}).
 * @property title Haupttext, der in der Variante `"text"` zentriert im Ring angezeigt wird.
 * @property subtitle Optionaler Untertitel unterhalb von {@link title} in der Mitte des Ringdiagramms.
 * @property cutout Optionale Größe des inneren Ausschnitts (z. B. `"65%"`); überschreibt den Standardwert der Variante.
 */
export declare class PieChart extends BaseChart {
    variant: PieChartVariant;
    title: string;
    subtitle: string;
    cutout?: string;
    /**
     * Prüft zusätzlich zur Basisprüfung in {@link BaseChart.shouldRecreateChart},
     * ob kreisdiagrammspezifische Eigenschaften geändert wurden, die eine Neuerstellung
     * der Chart.js-Instanz erfordern.
     *
     * @param changedProperties - Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     * @returns `true`, wenn das Diagramm komplett neu erzeugt werden muss, sonst `false`.
     */
    protected shouldRecreateChart(changedProperties: PropertyValues): boolean;
    /**
     * Liefert ein leeres Overlay-Template, da für das Kreisdiagramm keine zusätzlichen
     * HTML-Elemente über das Canvas gelegt werden.
     *
     * @returns Ein leeres Lit-Template.
     */
    protected renderOverlay(): import('lit-html').TemplateResult<1>;
    /**
     * Erstellt die Chart.js-Konfiguration für das Kreis- bzw. Ringdiagramm inklusive
     * Ausschnittgröße, {@link centerTextPlugin}, Euro- und Strafenzähler-Tooltips aus
     * {@link CustomPieDataset} sowie angewendeter Farben über {@link BaseChart.applyColors}.
     *
     * @returns Die vollständige Chart.js-Konfiguration für das Kreis- bzw. Ringdiagramm.
     */
    protected getChartConfig(): ChartConfiguration;
}
declare global {
    interface HTMLElementTagNameMap {
        "pie-chart": PieChart;
    }
}
