import { BaseInput } from '../base.input';
/** Farbliche Gewichtung des Buttons. */
type Appearance = "primary" | "secondary" | "destructive";
/** Visueller Stil des Buttons (gefüllt, umrahmt, unterstrichen oder transparent). */
type Variant = "full" | "outline" | "underline" | "ghost";
/** Nativer HTML-Button-Typ für Formulare und Menüs. */
type Type = "button" | "submit" | "reset" | "menu";
/** Größenstufe des Buttons einschließlich quadratischer Icon-Größe. */
type Size = "default" | "icon" | "small" | "medium" | "large";
/** Interaktiver Zustand des Buttons (Standard, aktiv, ladend oder deaktiviert). */
type State = "default" | "active" | "loading" | "disabled";
/**
 * Wiederverwendbare Button-Komponente des Fallum-Designsystems auf Basis von {@link BaseInput}.
 * Unterstützt verschiedene Farbschemata, Stilvarianten, Größen und Zustände; im Zustand `loading`
 * wird anstelle des Slot-Inhalts ein `loading-widget` gerendert und der Button gesperrt.
 * Die Eckenrundung lässt sich von außen über die CSS-Variable `--button-border-radius`
 * (Standard: `var(--radius-md)`) anpassen.
 *
 * @property appearance Farbliche Gewichtung des Buttons (`"primary"`, `"secondary"` oder `"destructive"`).
 * @property variant Visuelle Stilvariante des Buttons (`"full"`, `"outline"`, `"underline"` oder `"ghost"`).
 * @property type Nativer Typ des inneren `<button>`-Elements (`"button"`, `"submit"`, `"reset"` oder `"menu"`).
 * @property size Größenstufe des Buttons (`"default"`, `"icon"`, `"small"`, `"medium"` oder `"large"`).
 * @property state Aktueller Zustand des Buttons (`"default"`, `"active"`, `"loading"` oder `"disabled"`).
 */
export declare class ButtonInput extends BaseInput {
    static styles: import('lit').CSSResult[];
    appearance: Appearance;
    variant: Variant;
    type: Type;
    size: Size;
    state: State;
    /**
     * Rendert das native `<button>`-Element mit den passenden Größen-, Zustands- und ARIA-Attributen
     * sowie entweder dem Lade-Indicator (`loading-widget`) oder dem Standard-Slot.
     *
     * @returns Das gerenderte Lit-Template des Buttons.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Ordnet der aktuell gesetzten `size`-Property die entsprechende CSS-Größenklasse zu.
     *
     * @returns Name der CSS-Klasse für die gewählte Button-Größe.
     */
    private getSize;
}
declare global {
    interface HTMLElementTagNameMap {
        "button-input": ButtonInput;
    }
}
export {};
