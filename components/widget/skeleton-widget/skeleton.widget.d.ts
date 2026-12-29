import { PropertyValues, TemplateResult } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Grundtyp des Ladeplatzhalters zur Steuerung des Größenverhaltens:
 * - `"box"`: Füllt den umschließenden Container vollständig aus (Standard).
 * - `"text"`: Rendert Textzeilen im `1lh`-Zeilenraster mit `1.25cap` Balkenhöhe passend zur umgebenden Schrift.
 * - `"control"`: Reserviert die Höhe und Breite von Bedienelementen wie Buttons oder Eingabefeldern.
 * - `"media"`: Reserviert eine Medienfläche über `aspect-ratio` (Standard: `16 / 9`).
 */
export type SkeletonType = "box" | "text" | "control" | "media";
/**
 * Geometrische Ecken- und Grundform des Ladeplatzhalters, frei kombinierbar mit {@link SkeletonType}:
 * - `"rounded"`: Abgerundete Ecken passend zum jeweiligen Typ-Radius (Standard).
 * - `"rect"`: Scharfe Ecken ohne Rundung.
 * - `"pill"`: Vollständig abgerundete Kapselform.
 * - `"circle"`: Kreisrunde Darstellung (bei `type="text"` ohne quadratisches Seitenverhältnis).
 */
export type SkeletonShape = "rounded" | "rect" | "pill" | "circle";
/**
 * Optionale Größen- oder Breitenstufe für {@link SkeletonWidget}.
 * Steuert bei `"text"` relative Zeilenbreiten (`25%` bis `100%`), bei `"control"` Button-Höhen
 * bzw. die quadratische Icon-Größe und bei `"media"` sowie runden `"box"`-Platzhaltern feste Stufengrößen.
 */
export type SkeletonSize = "xs" | "sm" | "md" | "lg" | "full" | "icon";
/**
 * Animationsvariante des Ladeplatzhalters:
 * - `"shimmer"`: Synchronisierter Lichtverlauf über `background-attachment: fixed` (Standard).
 * - `"pulse"`: Ruhiges Ein- und Ausblenden der Fläche.
 * - `"none"`: Statische Platzhalterfläche ohne Animation.
 */
export type SkeletonAnimation = "shimmer" | "pulse" | "none";
/**
 * Wiederverwendbare Ladeplatzhalter-Komponente (`<skeleton-widget>`) auf Basis von {@link BaseWidget}.
 *
 * Bildet Ladezustände ausschließlich als dekorative Platzhalter über zwei unabhängige Achsen ab:
 * {@link SkeletonType} bestimmt das Größenverhalten, {@link SkeletonShape} die geometrische Form.
 * Ohne explizites `aria-hidden`-Attribut setzt die Komponente automatisch `aria-hidden="true"` auf
 * sich selbst, damit Screenreader keine inhaltslosen Platzhalter vorlesen. Animationen laufen nur
 * bei aktiver Bewegungseinstellung (`prefers-reduced-motion: no-preference`).
 *
 * @property type Grundtyp des Platzhalters gemäß {@link SkeletonType} (Standard: `"box"`).
 * @property shape Geometrische Form des Platzhalters gemäß {@link SkeletonShape} (Standard: `"rounded"`).
 * @property size Optionale Größen- oder Breitenstufe gemäß {@link SkeletonSize}.
 * @property lines Anzahl der Textzeilen bei `type="text"` (Standard: `1`, mindestens `1`).
 * @property aspect Optionales CSS-Seitenverhältnis (z. B. `"16/9"`, `"4 / 3"`, `"1/1"`), das über `--skeleton-aspect` angewendet wird.
 * @property animation Animationsart des Platzhalters gemäß {@link SkeletonAnimation} (Standard: `"shimmer"`).
 */
export declare class SkeletonWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    type: SkeletonType;
    shape: SkeletonShape;
    size?: SkeletonSize;
    lines: number;
    aspect?: string;
    animation: SkeletonAnimation;
    /**
     * Markiert das Host-Element beim Einhängen ins DOM standardmäßig als dekorativ
     * (`aria-hidden="true"`), sofern kein explizites Attribut gesetzt wurde.
     */
    connectedCallback(): void;
    /**
     * Überträgt Änderungen an {@link aspect} in die CSS-Variable `--skeleton-aspect`
     * am Host-Element oder entfernt sie wieder, wenn kein Wert mehr gesetzt ist.
     *
     * @param changedProperties Übersicht der seit dem letzten Rendervorgang geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues<this>): void;
    /**
     * Rendert bei `type="text"` die angeforderte Anzahl an Zeilenbalken mit verkürzter Schlusszeile
     * bei mehrzeiligen Blöcken; bei allen übrigen Typen wird eine einzelne Platzhalterfläche ausgegeben.
     *
     * @returns Das Lit-{@link TemplateResult} des Ladeplatzhalters.
     */
    render(): TemplateResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "skeleton-widget": SkeletonWidget;
    }
}
