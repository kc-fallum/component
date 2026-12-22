import { default as Chart, ChartConfiguration, ChartData } from 'chart.js/auto';
import { LitElement, PropertyValues } from 'lit';
/**
 * Gemeinsame Darstellungsoptionen für alle von {@link BaseChart} abgeleiteten Diagramm-Komponenten.
 *
 * @property legend Steuert, ob die Diagramm-Legende angezeigt wird (Standard: angezeigt, sofern nicht `false`).
 * @property axis Steuert getrennt für X- und Y-Achse, ob die jeweilige Achse sichtbar ist.
 * @property dots Steuert, ob einzelne Datenpunkte (z. B. bei Liniendiagrammen) hervorgehoben werden.
 */
export interface RenderOptions {
    legend?: boolean;
    axis?: {
        x: boolean;
        y: boolean;
    };
    dots?: boolean;
}
/**
 * Abstrakte Basisklasse für alle Chart.js-basierten Diagramm-Komponenten.
 * Verwaltet den gesamten Lebenszyklus der Chart.js-Instanz (Erstellen, Aktualisieren, Zerstören),
 * rendert optional Kopfzeile, Beschreibung, Scroll-Container sowie Overlays und überträgt
 * übergebene Farbnamen oder CSS-Variablen mithilfe von {@link getCSSVariable} auf die Datensätze.
 *
 * @property data Datenobjekt im Chart.js-Format (`labels` und `datasets`) für das Diagramm.
 * @property header Optionale Überschrift, die oberhalb des Diagramms angezeigt wird.
 * @property description Optionale Kurzbeschreibung unterhalb von {@link header}.
 * @property options Allgemeine Darstellungsoptionen des Diagramms ({@link RenderOptions}).
 * @property colors Farbpalette aus direkten Farbwerten oder CSS-Variablennamen (ohne `--`), die zyklisch angewendet wird.
 */
export declare abstract class BaseChart extends LitElement {
    static styles: import('lit').CSSResult[];
    data: ChartData;
    header: string;
    description: string;
    options: RenderOptions;
    colors: string[];
    protected canvasElement: HTMLCanvasElement;
    protected scrollWrapperElement?: HTMLElement;
    protected chartInstance?: Chart;
    private containerResizeObserver?;
    /**
     * Baut die Chart.js-Instanz bei erneutem Einhängen in das DOM wieder auf,
     * sofern bereits gerendert wurde und keine aktive Instanz besteht, und startet
     * die Größenbeobachtung des Containers neu.
     */
    connectedCallback(): void;
    /**
     * Trennt den Container-ResizeObserver und zerstört die aktive Chart.js-Instanz beim
     * Entfernen der Komponente aus dem DOM, um Speicherlecks und verwaiste Listener zu vermeiden.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den optionalen Header mit Überschrift und Beschreibung, den horizontal
     * scrollbaren Chart-Container, das `<canvas>`-Element sowie optionale Overlays
     * aus {@link renderOverlay}.
     *
     * @returns Das gerenderte Lit-Template der Diagramm-Komponente.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Initialisiert die Chart.js-Instanz unmittelbar nach dem ersten Rendern des Canvas
     * und startet die Größenbeobachtung des Scroll-Containers.
     */
    protected firstUpdated(): void;
    /**
     * Richtet einen ResizeObserver auf dem Scroll-Wrapper ein und meldet positive
     * Breitenänderungen an den geschützten Hook {@link onContainerResize}.
     */
    private observeContainerResize;
    /**
     * Erweiterungspunkt für abgeleitete Diagramm-Komponenten, der bei Größenänderungen
     * des Diagramm-Containers aufgerufen wird.
     *
     * @param _width - Aktuelle Breite des Scroll-Containers in Pixeln.
     */
    protected onContainerResize(_width: number): void;
    /**
     * Prüft, ob sich {@link options} oder {@link colors} inhaltlich geändert haben und
     * die Chart.js-Instanz deshalb vollständig neu erstellt werden muss.
     *
     * @param changedProperties - Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     * @returns `true`, wenn eine Neuerstellung des Diagramms erforderlich ist, sonst `false`.
     */
    protected shouldRecreateChart(changedProperties: PropertyValues): boolean;
    /**
     * Reagiert auf Änderungen an Lit-Eigenschaften: Erstellt die Chart.js-Instanz bei Bedarf
     * vollständig neu oder aktualisiert bei reinen Datenänderungen Labels und Datensätze ohne
     * Animation direkt in der bestehenden Instanz.
     *
     * @param changedProperties - Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Stellt einen Erweiterungspunkt bereit, über den abgeleitete Diagramm-Komponenten
     * zusätzliche HTML-Elemente (z. B. Icons über Datenpunkten) über das Canvas legen können.
     *
     * @returns Ein Lit-Template für das Overlay (standardmäßig leer).
     */
    protected renderOverlay(): import('lit-html').TemplateResult<1>;
    /**
     * Löst alle Einträge aus {@link colors} über {@link getCSSVariable} in echte CSS-Farbwerte
     * auf und weist sie den Datensätzen der Chart-Konfiguration zu. Bei Kreis-, Ring- und
     * Balkendiagrammen erhält jeder einzelne Datenpunkt zyklisch eine Farbe, bei allen anderen
     * Typen erhält jeder Datensatz eine eigene Farbe.
     *
     * @param config - Die ursprüngliche Chart.js-Konfiguration.
     * @returns Die aktualisierte Chart.js-Konfiguration mit zugewiesenen Hintergrund- und Rahmenfarben.
     */
    protected applyColors(config: ChartConfiguration): ChartConfiguration;
    /**
     * Erzeugt die Chart.js-Instanz auf dem gerenderten {@link canvasElement} anhand der
     * von {@link getChartConfig} gelieferten Konfiguration.
     */
    protected initChart(): void;
    /**
     * Liefert die CSS-Breite des inneren Diagramm-Containers.
     * Kann von abgeleiteten Klassen überschrieben werden, um z. B. horizontales Scrollen zu ermöglichen.
     *
     * @returns Die Breite des Containers als CSS-String (standardmäßig `"100%"`).
     */
    protected getContainerWidth(): string;
    /**
     * Erstellt die diagrammspezifische Chart.js-Konfiguration und muss von jeder
     * abgeleiteten Diagramm-Komponente implementiert werden.
     *
     * @returns Die vollständige Chart.js-Konfiguration für den jeweiligen Diagrammtyp.
     */
    protected abstract getChartConfig(): ChartConfiguration;
}
