import { PropertyValues } from 'lit';
import { BaseInput } from '../base.input';
/** Betriebsmodus des Schiebereglers: Einzelwert (`"slider"`) oder Wertebereich (`"range"`). */
export type SliderVariant = "slider" | "range";
/** Ausrichtung des Schiebereglers (`"horizontal"` oder `"vertical"`). */
export type SliderOrientation = "horizontal" | "vertical";
type Variant = SliderVariant;
type Orientation = SliderOrientation;
/**
 * Schieberegler-Komponente auf Basis von {@link BaseInput}.
 * Unterstützt Einzelwert- (`"slider"`) und Bereichsauswahl (`"range"`), horizontale oder vertikale
 * Ausrichtung sowie Wert-Tooltips beim Hovern und Ziehen der Reglergriffe.
 *
 * @property min Kleinster erlaubter Zahlenwert des Schiebereglers.
 * @property max Größter erlaubter Zahlenwert des Schiebereglers.
 * @property step Schrittweite, in der sich die Werte verändern lassen.
 * @property low Aktueller Wert des Einzelreglers bzw. unterer Wert im Bereichsmodus.
 * @property high Oberer Wert im Bereichsmodus (`variant="range"`).
 * @property variant Betriebsmodus des Reglers: Einzelwert (`"slider"`) oder Wertebereich (`"range"`).
 * @property orientation Ausrichtung der Reglerbahn (`"horizontal"` oder `"vertical"`).
 */
export declare class SliderInput extends BaseInput {
    static styles: import('lit').CSSResult[];
    min: number;
    max: number;
    step: number;
    low: number;
    high: number;
    variant: Variant;
    orientation: Orientation;
    /**
     * Aktueller Wert für den Range-Modus. Wird intern als Array gespeichert, aber nur bei Bedarf an value weitergegeben.
     */
    protected _rangeValue?: number[];
    private isDraggingLow;
    private isDraggingHigh;
    private isHoveringLow;
    private isHoveringHigh;
    /**
     * Berechnet die Inline-Positions- und Größenstile für den ausgefüllten Bereich der Reglerbahn
     * in Abhängigkeit von {@link orientation}, {@link variant}, {@link low} und {@link high}.
     *
     * @returns Eine Lit-StyleMap-Direktive für das `.slider-fill`-Element.
     */
    private get fillStyles();
    /**
     * Synchronisiert `low`, `high` und `value` vor dem Rendern, ohne dass der obere Regler
     * den unteren Regler überschreibt.
     *
     * @param changedProperties Map der seit dem letzten Update geänderten Eigenschaften.
     */
    willUpdate(changedProperties: PropertyValues<this>): void;
    /**
     * Rendert die Reglerbahn, den gefüllten Fortschrittsbalken, ein oder zwei native Range-Inputs
     * sowie die zugehörigen Wert-Tooltips über den Griffpositionen.
     *
     * @returns Das gerenderte HTML-Template des Schiebereglers.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Aktiviert beim Drücken des unteren Reglergriffs den Drag-Zustand für den Tooltip
     * und setzt ihn beim Loslassen (`pointerup`/`pointercancel`) wieder zurück.
     */
    private handlePointerDownLow;
    /**
     * Aktiviert beim Drücken des oberen Reglergriffs den Drag-Zustand für den Tooltip
     * und setzt ihn beim Loslassen (`pointerup`/`pointercancel`) wieder zurück.
     */
    private handlePointerDownHigh;
    /**
     * Verarbeitet laufende Wertänderungen des unteren (oder einzigen) Reglers,
     * begrenzt den Wert im Bereichsmodus auf höchstens {@link high} und leitet ein `"input"`-Event weiter.
     *
     * @param e Das native `input`-Ereignis des Range-Elements.
     */
    private handleLowInput;
    /**
     * Leitet das abschließende `"change"`-Event des unteren Reglers über die Shadow-DOM-Grenze hinaus weiter.
     */
    private handleLowChange;
    /**
     * Verarbeitet laufende Wertänderungen des oberen Reglers im Bereichsmodus,
     * begrenzt den Wert auf mindestens {@link low} und leitet ein `"input"`-Event weiter.
     *
     * @param e Das native `input`-Ereignis des oberen Range-Elements.
     */
    private handleHighInput;
    /**
     * Leitet das abschließende `"change"`-Event des oberen Reglers über die Shadow-DOM-Grenze hinaus weiter.
     */
    private handleHighChange;
    /**
     * Rechnet einen numerischen Reglerwert in dessen prozentuale Position zwischen {@link min} und {@link max} um.
     *
     * @param value Der umzurechnende Zahlenwert.
     * @returns Die prozentuale Position zwischen `0` und `100`.
     */
    private getProcent;
}
declare global {
    interface HTMLElementTagNameMap {
        "slider-input": SliderInput;
    }
}
export {};
