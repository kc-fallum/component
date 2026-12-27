import { LitElement } from 'lit';
import { ButtonAppearance, ButtonState, ButtonVariant } from '../../form/button/button.input';
import { FormItem } from '../../../../types/form.types';
/**
 * Zentrales Dialog-Widget für Modal- und Nachrichtenformulare.
 *
 * @property variant Darstellungsvariante des Dialogs (`"modal"` oder `"message"`).
 * @property modalTitle Überschrift im Kopfbereich des Dialogs.
 * @property body Beschreibungstext des Dialogs.
 * @property cancelLabel Beschriftung des Abbrechen-Buttons.
 * @property submitLabel Beschriftung des Bestätigen-Buttons.
 * @property submitAppearance Farbliche Gewichtung des Bestätigen-Buttons (`"primary"`, `"secondary"` oder `"destructive"`).
 * @property submitVariant Visuelle Stilvariante des Bestätigen-Buttons (`"full"`, `"outline"`, `"underline"` oder `"ghost"`).
 * @property submitState Aktueller Zustand des Bestätigen-Buttons (`"default"`, `"loading"`, `"success"`, `"error"` oder `"disabled"`).
 * @property errorMessage Fehlermeldung, die über die Constraint Validation API unterhalb des Bestätigen-Buttons angezeigt wird.
 * @property height Optionale feste CSS-Höhe für das Modal-Fenster.
 * @property items Liste der darzustellenden Formularzeilen und -gruppen.
 */
export declare class FormWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    variant: "modal" | "message";
    modalTitle: string;
    body: string;
    cancelLabel: string;
    submitLabel: string;
    submitAppearance: ButtonAppearance;
    submitVariant: ButtonVariant;
    submitState: ButtonState;
    errorMessage: string;
    height?: string;
    items: FormItem[];
    private formValues;
    private hasSlot;
    private slotForm;
    private dialogElement;
    private modalElement;
    private releaseScope?;
    private readonly formatForAria;
    /**
     * Initialisiert Formularwerte, aktiviert den exklusiven Hotkey-Scope und prüft Slot-Inhalte.
     */
    connectedCallback(): void;
    /** Gibt den exklusiven Hotkey-Scope beim Entfernen aus dem DOM frei. */
    disconnectedCallback(): void;
    /**
     * Öffnet das `<dialog>`-Element nach dem ersten Rendern modal und setzt den Fokus auf den Modal-Container.
     */
    firstUpdated(): void;
    /**
     * Rendert Dialog, Header, Formularfelder, Slot-Bereich und Footer-Buttons.
     *
     * @returns Gerendertes Template des Formular-Widgets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Befüllt `formValues` anhand der `globalIndex`-Werte aus `items`.
     */
    private initializeValues;
    /**
     * Rendert eine Feldgruppe oder ein einzelnes Formularfeld.
     *
     * @param item Formularzeile oder -gruppe.
     * @param itemIndex Index in `items`.
     * @returns Gerendertes Template.
     */
    private renderFormItem;
    /**
     * Rendert das Eingabefeld passend zum jeweiligen `InputType`.
     *
     * @param input Feldkonfiguration.
     * @param inputId Eindeutige Feld-ID.
     * @returns Gerendertes Template.
     */
    private renderInput;
    /**
     * Aktualisiert einen einzelnen Wert in `formValues`.
     *
     * @param index Feldindex.
     * @param value Neuer Feldwert.
     */
    private updateValue;
    /**
     * Aktualisiert `hasSlot`, wenn sich Elemente im Standard-Slot ändern.
     *
     * @param e `slotchange`-Event.
     */
    private onSlotChange;
    /**
     * Schließt den Dialog und feuert `form-close`, sofern kein Ladevorgang aktiv ist.
     */
    private onClose;
    /**
     * Schließt den Dialog beim Klick direkt auf das Backdrop-Element.
     *
     * @param e Klick-Event auf dem `<dialog>`.
     */
    private onDialogClick;
    /**
     * Fängt das native `cancel`-Event ab und schließt über `onClose`.
     *
     * @param e Dialog-Cancel-Event.
     */
    private onDialogCancel;
    /**
     * Feuert `form-cancel`, sofern kein Ladevorgang aktiv ist.
     */
    private onCancel;
    /**
     * Prüft die Formulargültigkeit über die Constraint Validation API und feuert `form-submit`
     * mit aktuellen Feldwerten und Slot-`FormData`.
     */
    private onSubmit;
}
declare global {
    interface HTMLElementTagNameMap {
        "form-widget": FormWidget;
    }
}
