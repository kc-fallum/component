import { ChartConfiguration } from 'chart.js';
import { PropertyValues, TemplateResult } from 'lit';
import { BaseChart } from '../base.chart';
import { LineChartType } from './types';
/**
 * Stellt ein Liniendiagramm (`line-chart`) auf Basis von Chart.js dar.
 * Erweitert {@link BaseChart} um verschiedene Linienverläufe ({@link LineChartType}),
 * eine optionale zweite Y-Achse, formatierte Tooltips, eine Durchschnittslinie über
 * {@link averageLinePlugin}, horizontales Scrollen sowie benutzerdefinierte Icon-Overlays
 * über einzelnen Datenpunkten.
 *
 * @property lineType Linienverlauf des Diagramms (`"default"`, `"linear"` oder `"step"`, siehe {@link LineChartType}).
 * @property hasSecondaryAxis Aktiviert eine zweite Y-Achse (`y1`) auf der rechten Seite des Diagramms.
 * @property step Optionale Schrittweiten für die primäre (`step[0]`) und sekundäre (`step[1]`) Y-Achse.
 * @property color Farben der Achsenbeschriftungen für primäre (`color[0]`) und sekundäre (`color[1]`) Y-Achse.
 * @property average Optionaler Durchschnittswert, der über {@link averageLinePlugin} als horizontale Linie eingezeichnet wird.
 * @property scrollable Aktiviert horizontales Scrollen, wenn die Datenpunkte breiter als der verfügbare Platz sind.
 * @property minPointWidth Mindestbreite pro Datenpunkt in Pixeln bei aktiviertem {@link scrollable}-Modus.
 * @property icons Optionale Liste aus Lit-Templates (oder `null`), die passgenau über den Datenpunkten des ersten Datensatzes angezeigt werden.
 */
export declare class LineChart extends BaseChart {
    lineType: LineChartType;
    hasSecondaryAxis: boolean;
    step?: number[];
    color: string[];
    average?: number;
    scrollable: boolean;
    minPointWidth: number;
    icons?: (TemplateResult | null)[];
    /**
     * Prüft zusätzlich zur Basisprüfung in {@link BaseChart.shouldRecreateChart},
     * ob linienspezifische Eigenschaften geändert wurden, die eine Neuerstellung
     * der Chart.js-Instanz erfordern.
     *
     * @param changedProperties - Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     * @returns `true`, wenn das Diagramm komplett neu erzeugt werden muss, sonst `false`.
     */
    protected shouldRecreateChart(changedProperties: PropertyValues): boolean;
    /**
     * Berechnet die CSS-Breite des Diagramm-Containers.
     * Im {@link scrollable}-Modus wird eine Mindestbreite anhand der Label-Anzahl und
     * {@link minPointWidth} berechnet; andernfalls greift die Standardbreite aus {@link BaseChart.getContainerWidth}.
     *
     * @returns Die berechnete Breite als CSS-Wert (z. B. `"100%"` oder `"max(100%, 350px)"`).
     */
    protected getContainerWidth(): string;
    /**
     * Passt die Sichtbarkeit der X-Achsenbeschriftungen dynamisch an die aktuelle
     * Container-Breite an und aktualisiert die bestehende Chart-Instanz ohne Animation.
     *
     * @param width - Aktuelle Breite des Diagramm-Containers in Pixeln.
     */
    protected onContainerResize(width: number): void;
    /**
     * Erstellt die Chart.js-Konfiguration für das Liniendiagramm inklusive Achsen, deutsch
     * formatierter Tooltips, {@link averageLinePlugin}, eines Synchronisations-Plugins für
     * {@link icons} sowie aufgelöster Farben über {@link getCSSVariable} und {@link BaseChart.applyColors}.
     *
     * @returns Die vollständige Chart.js-Konfiguration für das Liniendiagramm.
     */
    protected getChartConfig(): ChartConfiguration;
    /**
     * Rendert die in {@link icons} hinterlegten HTML-Templates exakt oberhalb der jeweiligen
     * Punktkoordinaten des ersten Datensatzes als absolutes Overlay über dem Canvas.
     *
     * @returns Ein Lit-Template mit den positionierten Icon-Overlays oder ein leeres Template.
     */
    protected renderOverlay(): TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "line-chart": LineChart;
    }
}
