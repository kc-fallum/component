import { PropertyValues } from 'lit';
import { BaseInput } from '../base.input';
type Variant = "text" | "search" | "password" | "email" | "number" | "date" | "time";
type Validation = "email" | "username" | "name" | "password" | null;
type Appearance = "outline" | "ghost";
/**
 * Beschreibt die erlaubten Validierungsanforderungen für {@link TextInput} in Abhängigkeit von der gewählten Variante:
 * Für Zahlenfelder (`"number"`) gelten Grenzwerte (`min`, `max`, `step`), für alle anderen Varianten
 * Längenvorgaben (`minlength`, `maxlength`) und reguläre Ausdrücke (`pattern`).
 */
export type Requirement<T extends Variant> = T extends "number" ? {
    min?: number;
    max?: number;
    step?: number;
    required?: boolean;
} : {
    minlength?: number;
    maxlength?: number;
    pattern?: string;
    required?: boolean;
};
/**
 * Stellt ein formularfähiges Eingabefeld auf Basis von {@link BaseInput} mit integrierter Validierung dar.
 * Übergibt Eingaben und Gültigkeitszustände über `ElementInternals` an umschließende Formulare,
 * blendet bei Bedarf eine {@link Requirements}-Checkliste auf Basis von {@link VALIDATION_CONFIG} ein
 * und unterstützt bei Passwortfeldern das Ein- und Ausblenden der Eingabe.
 *
 * @property placeholder Platzhaltertext, der bei leerem Eingabefeld angezeigt wird.
 * @property variant Technischer HTML-Eingabetyp des Felds (z. B. `"text"`, `"password"`, `"email"`, `"number"`, `"date"`, `"time"`).
 * @property appearance Visuelle Darstellung des Felds (`"outline"` mit Rahmen oder `"ghost"` ohne Rahmen).
 * @property type Fachlicher Validierungstyp (`"email"`, `"username"`, `"name"`, `"password"` oder `null`) für Checkliste und Icon.
 * @property requirements Zusätzliche native Validierungsregeln gemäß {@link Requirement}.
 * @property step Optionale Schrittweite für numerische Eingabefelder.
 * @property name Feldname für die Formularübermittlung sowie Fallback für die automatische Icon-Erkennung.
 * @property autocomplete Browser-Autofill-Hinweis (`autocomplete`-Attribut) für das innere Eingabefeld.
 */
export declare class TextInput extends BaseInput {
    static styles: import('lit').CSSResult[];
    static formAssociated: boolean;
    static shadowRootOptions: ShadowRootInit;
    placeholder: string;
    variant: Variant;
    appearance: Appearance;
    type: Validation;
    requirements: Partial<Requirement<Variant>> | null;
    step?: number;
    name: string;
    autocomplete: AutoFill;
    private validationList;
    private showPassword;
    private internals;
    /**
     * Initialisiert das Eingabefeld und verknüpft die `ElementInternals` für die native Formularanbindung.
     */
    constructor();
    /**
     * Rendert das Eingabefeld, optionale Typ-Icons, den Passwort-Sichtbarkeitsbutton,
     * den `suffix`-Slot sowie bei Bedarf die Validierungs-Checkliste.
     *
     * @returns Das gerenderte HTML-Template des Texteingabefelds.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Löst beim Drücken der Enter-Taste die Übermittlung des umschließenden Formulars über `requestSubmit()` aus,
     * sofern die Komponente an ein HTML-Formular gekoppelt ist.
     *
     * @param e Das ausgelöste Tastaturereignis.
     */
    onKeyDown(e: KeyboardEvent): void;
    /**
     * Übernimmt bei Eingaben oder Wertänderungen den neuen Wert in `value` und `ElementInternals`,
     * führt {@link validateInput} aus und versendet das `"value-changed"`-Event mit aktuellem Wert und Gültigkeit.
     *
     * @param e Das native `input`- oder `change`-Ereignis des inneren `<input>`-Elements.
     */
    onInput(e: Event): void;
    /**
     * Führt nach dem ersten Rendern eine initiale Validierung des inneren `<input>`-Elements durch,
     * damit der Gültigkeitszustand im Formular von Beginn an korrekt ist.
     *
     * @param _changedProperties Map der geänderten Lit-Eigenschaften.
     */
    protected firstUpdated(_changedProperties: PropertyValues): void;
    /**
     * Ermittelt anhand von {@link type} (oder als Fallback {@link name}) die passende FontAwesome-Icon-Klasse
     * für Passwort-, Benutzernamen- oder E-Mail-Felder.
     *
     * @returns Die CSS-Klasse des Icons oder `null`, falls kein spezifisches Icon vorgesehen ist.
     */
    private getIconClass;
    /**
     * Liefert eine lesbare deutsche Bezeichnung für den aktiven Validierungstyp ({@link type}).
     *
     * @returns Deutsche Feldbezeichnung für Überschriften und Fehlermeldungen.
     */
    private getTypeLabel;
    /**
     * Prüft den aktuellen Eingabewert gegen die fachlichen Regeln aus {@link VALIDATION_CONFIG}
     * für den jeweiligen Validierungstyp und erstellt daraus eine Liste für die Checkliste.
     *
     * @param type Der aktive Validierungstyp (`"email"`, `"username"`, `"name"` oder `"password"`).
     * @param value Der zu prüfende Eingabewert.
     * @returns Liste aller geprüften {@link Requirements}-Einträge mit Status und Hinweistext.
     */
    private getTypeRequirements;
    /**
     * Wertet die nativen HTML-Gültigkeitsflags (`valueMissing`, Längen-, Bereichs-, Schritt-, Muster- und Typfehler)
     * aus, ergänzt bei Bedarf entsprechende Einträge in `requirement` und liefert die zugehörige Fehlermeldung.
     *
     * @param target Das innere `<input>`-Element mit aktuellem `ValidityState`.
     * @param req Die konfigurierten Validierungsgrenzen aus {@link requirements}.
     * @param hasCustomError Gibt an, ob bereits ein fachlicher Fehler aus {@link getTypeRequirements} vorliegt.
     * @param requirement Liste der {@link Requirements}, die um erkannte native Verstöße ergänzt wird.
     * @returns Die ermittelte Fehlermeldung oder ein leerer String, falls kein nativer Fehler zutrifft.
     */
    private checkNativeValidity;
    /**
     * Prüft die fachliche und native Gültigkeit des übergebenen `<input>`-Elements,
     * aktualisiert die Validierungs-Checkliste (`validationList`), überträgt den Status an `ElementInternals`
     * und setzt bzw. entfernt das Host-Attribut `invalid`.
     *
     * @param target Das zu validierende innere `<input>`-Element.
     */
    private validateInput;
}
declare global {
    interface HTMLElementTagNameMap {
        "text-input": TextInput;
    }
}
export {};
