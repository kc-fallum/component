import { PropertyValues } from 'lit';
import { BaseInput } from '../base.input';
/** Farbliche Gewichtung des Buttons. */
export type ButtonAppearance = "primary" | "secondary" | "destructive";
/** Visueller Stil des Buttons (gefüllt, umrahmt, unterstrichen oder transparent). */
export type ButtonVariant = "full" | "outline" | "underline" | "ghost";
/** Nativer HTML-Button-Typ für Formulare und Menüs. */
export type ButtonType = "button" | "submit" | "reset" | "menu";
/** Größenstufe des Buttons einschließlich quadratischer Icon-Größe. */
export type ButtonSize = "default" | "icon" | "small" | "medium" | "large";
/** Interaktiver Zustand des Buttons (Standard, aktiv, ladend, erfolgreich, fehlerhaft oder deaktiviert). */
export type ButtonState = "default" | "active" | "loading" | "success" | "error" | "disabled";
/**
 * Wiederverwendbare, formularfähige Button-Komponente des Fallum-Designsystems auf Basis von {@link BaseInput}.
 * Unterstützt verschiedene Farbschemata, Stilvarianten, Größen sowie die Zustände `default`, `active`, `loading`,
 * `success`, `error` und `disabled`. Im `loading`-Zustand wird standardmäßig ein `loading-widget` gerendert,
 * das über den benannten Slot `loading` durch ein eigenes Icon oder eine eigene Animation ersetzt werden kann.
 * Fehlermeldungen werden über die HTML Constraint Validation API (`ElementInternals`, {@link setCustomValidity})
 * verwaltet und direkt unterhalb des Buttons angezeigt.
 *
 * @property appearance Farbliche Gewichtung des Buttons (`"primary"`, `"secondary"` oder `"destructive"`).
 * @property variant Visuelle Stilvariante des Buttons (`"full"`, `"outline"`, `"underline"` oder `"ghost"`).
 * @property type Nativer Typ des inneren `<button>`-Elements (`"button"`, `"submit"`, `"reset"` oder `"menu"`).
 * @property size Größenstufe des Buttons (`"default"`, `"icon"`, `"small"`, `"medium"` oder `"large"`).
 * @property state Aktueller Zustand des Buttons (`"default"`, `"active"`, `"loading"`, `"success"`, `"error"` oder `"disabled"`).
 * @property errorMessage Fehlermeldung für die Constraint Validation API (bei gesetzter `action` als Fehlertext im Fehlerfall, sonst direkt aktiv).
 * @property action Optionale asynchrone Aktion, die beim Klick automatisch `loading` → `success` | `error` verwaltet.
 */
export declare class ButtonInput extends BaseInput {
    static styles: import('lit').CSSResult[];
    static formAssociated: boolean;
    appearance: ButtonAppearance;
    variant: ButtonVariant;
    type: ButtonType;
    size: ButtonSize;
    state: ButtonState;
    errorMessage: string;
    action?: () => unknown;
    private customValidationMessage;
    private buttonElement?;
    private internals;
    private flashTimer?;
    /**
     * Initialisiert den Button und verknüpft die `ElementInternals` für die Constraint Validation API.
     */
    constructor();
    /**
     * Liefert den aktuellen `ValidityState` aus `ElementInternals`.
     *
     * @returns Aktueller Gültigkeitszustand des Buttons.
     */
    get validity(): ValidityState;
    /**
     * Liefert die aktuell aktive Validierungs- bzw. Fehlermeldung gemäß Constraint Validation API.
     *
     * @returns Fehlermeldung oder leerer String, wenn kein Fehler vorliegt.
     */
    get validationMessage(): string;
    disconnectedCallback(): void;
    /**
     * Synchronisiert `errorMessage` mit der Constraint Validation API, lässt den Button bei
     * `success`/`error` kurz aufleuchten und leert veraltete Fehlermeldungen bei `loading`/`success`.
     *
     * @param changedProperties Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Setzt eine Fehlermeldung über die HTML Constraint Validation API (`ElementInternals.setValidity`).
     * Ein leerer String setzt den Fehlerzustand zurück.
     *
     * @param message Fehlermeldung für den Benutzer oder `""` zum Zurücksetzen.
     */
    setCustomValidity(message: string): void;
    /**
     * Prüft die Gültigkeit des Buttons gemäß Constraint Validation API.
     *
     * @returns `true`, wenn keine Fehlermeldung aktiv ist, sonst `false`.
     */
    checkValidity(): boolean;
    /**
     * Prüft die Gültigkeit und löst das native Validierungs-Reporting aus.
     *
     * @returns `true`, wenn keine Fehlermeldung aktiv ist, sonst `false`.
     */
    reportValidity(): boolean;
    /**
     * Rendert das native `<button>`-Element samt Zustand-Overlay (`loading`, `success`, `error`)
     * sowie der optionalen Fehlermeldung aus der Constraint Validation API unterhalb des Buttons.
     *
     * @returns Das gerenderte Lit-Template des Buttons.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Blockiert Klick-Ereignisse während des `loading`-Zustands und führt bei gesetzter
     * {@link action} die asynchrone Funktion automatisch im `loading` → `success` | `error`-Zyklus aus.
     *
     * @param e Das ausgelöste Klick-Ereignis auf dem inneren `<button>`.
     */
    private handleButtonClick;
    /**
     * Führt die übergebene asynchrone Aktion aus und aktualisiert `state` sowie die
     * Constraint Validation API ohne künstliche Verzögerungen.
     *
     * @param actionFn Auszuführende asynchrone Funktion.
     */
    private executeAction;
    /**
     * Rendert den visuellen Inhalt für die Zustände `loading`, `success` und `error`.
     *
     * @returns Template für das jeweilige Zustands-Overlay.
     */
    private renderFeedbackContent;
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
