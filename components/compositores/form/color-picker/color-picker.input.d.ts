import { BaseInput } from '../base.input';
/**
 * Eingabekomponente zur Auswahl und Bearbeitung von Hex-Farbwerten auf Basis von {@link BaseInput}.
 * Kombiniert eine Farbvorschau mit nativem Farbwähler (`<input type="color">`), ein Hex-Textfeld
 * mit `#`-Präfix sowie eine Schaltfläche zum Kopieren des Farbcodes in die Zwischenablage.
 * Meldet laufende und abgeschlossene Änderungen über das Custom-Event `color-changed`.
 *
 * @property name Beschriftung bzw. technischer Schlüssel der bearbeiteten Farbe; wird im Event `color-changed` mitgeliefert.
 */
export declare class ColorPicker extends BaseInput {
    static styles: import('lit').CSSResult[];
    name: string;
    private localValue;
    private isCopied;
    private validationInput;
    /**
     * Übernimmt beim Einhängen ins DOM den initialen Farbwert aus `value` in den internen Zustand `localValue`.
     */
    connectedCallback(): void;
    /**
     * Rendert die Farbbeschriftung, die Farbvorschau mit nativem Farbwähler, das sechsstellige
     * Hex-Textfeld und den Kopier-Button.
     *
     * @returns Das gerenderte Lit-Template der Farbauswahl.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Übernimmt Live-Änderungen aus dem nativen Farbwähler und meldet sie als Zwischenstand (`isFinal: false`).
     *
     * @param event Das native `input`-Event des `<input type="color">`-Elements.
     */
    private handleLiveInput;
    /**
     * Prüft manuelle Eingaben im Hex-Textfeld auf maximal sechs Hex-Zeichen, setzt bei ungültigem
     * Format eine benutzerdefinierte Validierungsmeldung und meldet den Zwischenstand.
     *
     * @param event Das native `input`-Event des Hex-Textfelds.
     */
    private handleTextInput;
    /**
     * Meldet den aktuell gewählten Farbwert beim Abschließen der Eingabe (`change`) als endgültig (`isFinal: true`).
     */
    private handleFinalChange;
    /**
     * Löst das Custom-Event `color-changed` mit Farbname, aktuellem Hex-Wert und Abschluss-Flag aus.
     *
     * @param submit `true`, wenn die Eingabe abgeschlossen wurde (`change`), oder `false` bei Live-Änderungen (`input`).
     */
    private emit;
}
declare global {
    interface HTMLElementTagNameMap {
        "color-picker-input": ColorPicker;
    }
}
