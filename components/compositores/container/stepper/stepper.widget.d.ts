import { BaseWidget } from '../../base.widget';
/**
 * Numerisches Stepper-Widget zur Eingabe von Zahlenwerten über ein zentrales Eingabefeld
 * sowie Minus- und Plus-Schaltflächen innerhalb einer {@link FieldGroup}.
 * Erweitert {@link BaseWidget}, unterstützt beim Klicken die Modifikatortasten `Shift`
 * (zehnfache Schrittweite) und `Alt` (ein Zehntel der Schrittweite), zeigt bei Erreichen des
 * Minimums ein Papierkorb-Symbol auf der Minus-Schaltfläche und meldet jede Wertänderung über
 * das Custom-Event `value-changed`.
 *
 * @property step Standard-Schrittweite, um die der Wert beim Klick auf Plus oder Minus verändert wird.
 * @property min Kleinster erlaubter Wert; darunter ist die Minus-Schaltfläche deaktiviert.
 * @property max Größter erlaubter Wert; der Wert `0` bedeutet, dass keine Obergrenze gilt.
 * @property value Aktueller numerischer Wert des Steppers.
 * @property label Optionale Überschrift oberhalb der Eingabegruppe.
 * @property description Optionale ergänzende Kurzbeschreibung neben der Überschrift.
 * @property disabled Deaktiviert Eingabefeld und Plus-/Minus-Schaltflächen.
 */
export declare class StepperWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    step: number;
    min: number;
    max: number;
    value: number;
    label: string;
    description: string;
    disabled: boolean;
    /**
     * Wandelt den aktuellen Wert `value` zuverlässig in eine Zahl um.
     *
     * @returns Der aktuelle Wert als `number`.
     */
    private get _cleanValue();
    /**
     * Wandelt die konfigurierte Schrittweite `step` zuverlässig in eine Zahl um.
     *
     * @returns Die Schrittweite als `number`.
     */
    private get _cleanStep();
    /**
     * Bindet die Komponente in den Lebenszyklus der Basisklasse {@link BaseWidget} ein.
     */
    connectedCallback(): void;
    /**
     * Rendert den optionalen Kopfbereich sowie die horizontale Eingabegruppe aus
     * Minus-/Lösch-Button, numerischem {@link TextInput} und Plus-Button.
     *
     * @returns Das gerenderte Lit-Template des Stepper-Widgets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Berechnet die anzuwendende Schrittweite unter Berücksichtigung gedrückter Modifikatortasten
     * (`Shift` verzehnfacht, `Alt` zehntelt die Standard-Schrittweite).
     *
     * @param e Das auslösende Maus- bzw. Klick-Event der Plus- oder Minus-Schaltfläche.
     * @returns Die effektive Schrittweite für die anstehende Wertänderung.
     */
    private getEffectiveStep;
    /**
     * Verringert `value` um die effektive Schrittweite (auf maximal sechs Nachkommastellen gerundet),
     * begrenzt das Ergebnis nach unten auf `min` und löst `value-changed` aus.
     *
     * @param e Das Klick-Event der Minus-Schaltfläche (zur Auswertung von `Shift`/`Alt`).
     */
    private decrement;
    /**
     * Erhöht `value` um die effektive Schrittweite (auf maximal sechs Nachkommastellen gerundet),
     * begrenzt das Ergebnis bei gesetztem `max` nach oben und löst `value-changed` aus.
     *
     * @param e Das Klick-Event der Plus-Schaltfläche (zur Auswertung von `Shift`/`Alt`).
     */
    private increment;
}
declare global {
    interface HTMLElementTagNameMap {
        "stepper-widget": StepperWidget;
    }
}
