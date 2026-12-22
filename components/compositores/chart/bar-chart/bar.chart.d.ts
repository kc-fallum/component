import { ChartConfiguration } from 'chart.js';
import { PropertyValues } from 'lit';
import { BaseChart } from '../base.chart';
import { BarAlignment } from './types';
/**
 * Stellt ein Balkendiagramm (`bar-chart`) auf Basis von Chart.js dar.
 * Erweitert {@link BaseChart} um vertikale oder horizontale Ausrichtung ({@link BarAlignment}),
 * gruppierte oder gestapelte Balken, optionales horizontales Scrollen sowie eine
 * Durchschnittslinie über {@link averageLinePlugin}.
 *
 * @property alignment Ausrichtung der Balken (`"vertical"` oder `"horizontal"`, siehe {@link BarAlignment}).
 * @property multiple Darstellung mehrerer Datenreihen nebeneinander (`"aside"`) oder gestapelt (`"stacked"`).
 * @property max Optionaler Höchstwert für die Werteachse des Diagramms.
 * @property average Optionaler Durchschnittswert, der als gestrichelte Linie über {@link averageLinePlugin} eingezeichnet wird.
 * @property scrollable Aktiviert horizontales Scrollen, wenn viele Datenpunkte mehr Breite benötigen.
 * @property minPointWidth Mindestbreite pro Datenpunkt in Pixeln bei aktiviertem {@link scrollable}-Modus.
 */
export declare class BarChart extends BaseChart {
    alignment: BarAlignment;
    multiple: "aside" | "stacked";
    max?: number;
    average?: number;
    scrollable: boolean;
    minPointWidth: number;
    /**
     * Prüft zusätzlich zur Basisprüfung in {@link BaseChart.shouldRecreateChart},
     * ob balkenspezifische Eigenschaften geändert wurden, die eine Neuerstellung
     * der Chart.js-Instanz erfordern.
     *
     * @param changedProperties - Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     * @returns `true`, wenn das Diagramm komplett neu erzeugt werden muss, sonst `false`.
     */
    protected shouldRecreateChart(changedProperties: PropertyValues): boolean;
    /**
     * Berechnet die CSS-Breite des Diagramm-Containers.
     * Im {@link scrollable}-Modus wird eine Mindestbreite anhand der Anzahl an Labels und
     * {@link minPointWidth} berechnet; andernfalls greift die Standardbreite aus {@link BaseChart.getContainerWidth}.
     *
     * @returns Die berechnete Breite als CSS-Wert (z. B. `"100%"` oder `"max(100%, 400px)"`).
     */
    protected getContainerWidth(): string;
    /**
     * Passt die Sichtbarkeit der Kategorie-Achsenbeschriftungen dynamisch an die aktuelle
     * Container-Breite an und aktualisiert die bestehende Chart-Instanz ohne Animation.
     *
     * @param width - Aktuelle Breite des Diagramm-Containers in Pixeln.
     */
    protected onContainerResize(width: number): void;
    /**
     * Erstellt die Chart.js-Konfiguration für das Balkendiagramm inklusive Ausrichtung,
     * Stapelung, Achsen-Obergrenze, {@link averageLinePlugin} sowie aufgelösten Theme-Farben
     * über {@link getCSSVariable} und {@link BaseChart.applyColors}.
     *
     * @returns Die vollständige Chart.js-Konfiguration für das Balkendiagramm.
     */
    protected getChartConfig(): ChartConfiguration;
}
declare global {
    interface HTMLElementTagNameMap {
        "bar-chart": BarChart;
    }
}
