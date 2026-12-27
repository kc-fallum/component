import { TemplateResult } from 'lit';
import { DropdownOptions, FormItem, FormResult, SliderOptions, StepperOptions } from '../../../../types/form.types';
import { ButtonAppearance, ButtonVariant } from '../button/button.input';
import { FormWidget } from './form.widget';
/**
 * Darstellungsoptionen für den Bestätigen-Button in {@link BaseFormBuilder.submit}.
 *
 * @property appearance Farbliche Gewichtung des Buttons (`"primary"`, `"secondary"` oder `"destructive"`).
 * @property variant Visuelle Stilvariante des Buttons (`"full"`, `"outline"`, `"underline"` oder `"ghost"`).
 */
export interface SubmitButtonOptions {
    appearance?: ButtonAppearance;
    variant?: ButtonVariant;
}
/**
 * Asynchroner Submit-Handler für {@link BaseFormBuilder.onSubmit}.
 * Gibt bei Fehlern optional eine Fehlermeldung zurück, die per Constraint Validation API am Submit-Button angezeigt wird.
 */
export type FormSubmitHandler = (result: FormResult) => Promise<void | string>;
/**
 * Verwaltet aktuell geöffnete {@link FormWidget}-Instanzen global,
 * damit jeweils nur ein Dialog aktiv im DOM liegt.
 */
export declare class FormService {
    private static activeModals;
    /**
     * Schließt alle aktiven Modale, löst `"form-close"` aus und entfernt sie aus dem DOM.
     */
    static closeAll(): void;
    /**
     * Schließt bestehende Modale und registriert das übergebene {@link FormWidget} als aktiv.
     *
     * @param modal Zu registrierendes {@link FormWidget}.
     */
    static registerModal(modal: FormWidget): void;
    /**
     * Entfernt ein geschlossenes {@link FormWidget} aus der Liste aktiver Modale.
     *
     * @param modal Abzumeldendes {@link FormWidget}.
     */
    static unregisterModal(modal: FormWidget): void;
}
/**
 * Basisklasse zum Aufbauen und Anzeigen von Dialog- und Modalformularen
 * auf Basis von {@link FormWidget} und {@link FormService}.
 */
export declare abstract class BaseFormBuilder {
    protected _title: string;
    protected _body: string;
    protected cancelLabel: string;
    protected submitLabel: string;
    protected submitAppearance: ButtonAppearance;
    protected submitVariant: ButtonVariant;
    protected submitHandler?: FormSubmitHandler;
    protected slotContent: TemplateResult | null;
    protected modalElement: FormWidget | null;
    protected variant: "modal" | "message";
    /**
     * Setzt den Formulartitel.
     *
     * @param value Titeltext des Dialogs.
     * @returns Aktuelle Builder-Instanz.
     */
    title(value: string): this;
    /**
     * Setzt den Beschreibungstext des Dialogs.
     *
     * @param value Beschreibungstext.
     * @returns Aktuelle Builder-Instanz.
     */
    body(value: string): this;
    /**
     * Hinterlegt ein Lit-Template für den Slot-Bereich des {@link FormWidget}.
     *
     * @param content Template für den Slot.
     * @returns Aktuelle Builder-Instanz.
     */
    slot(content: TemplateResult): this;
    /**
     * Aktiviert den Abbrechen-Button mit Beschriftung.
     *
     * @param label Beschriftung des Abbrechen-Buttons.
     * @returns Aktuelle Builder-Instanz.
     */
    canceled(label?: string): this;
    /**
     * Aktiviert den Bestätigen-Button mit Beschriftung sowie optionaler Farbe und Stilvariante.
     *
     * @param label Beschriftung des Bestätigen-Buttons.
     * @param options Optionale Darstellungsoptionen (`appearance`, `variant`) gemäß {@link SubmitButtonOptions}.
     * @returns Aktuelle Builder-Instanz.
     */
    submit(label?: string, options?: SubmitButtonOptions): this;
    /**
     * Hinterlegt einen asynchronen Submit-Handler, der während der Ausführung `loading` am Submit-Button
     * anzeigt und bei Fehlern das Modal mit einer Fehlermeldung per Constraint Validation API offen hält.
     *
     * @param handler Asynchroner {@link FormSubmitHandler}.
     * @returns Aktuelle Builder-Instanz.
     */
    onSubmit(handler: FormSubmitHandler): this;
    /**
     * Schließt das aktuell geöffnete {@link FormWidget}.
     */
    close(): void;
    /**
     * Erzeugt und mountet ein {@link FormWidget} und wartet auf Bestätigung oder Abbruch.
     *
     * @param items Darzustellende {@link FormItem}-Konfigurationen.
     * @returns Ergebnis des Formulars nach Bestätigung oder Abbruch.
     */
    protected buildAndShow(items?: FormItem[]): Promise<FormResult>;
}
/**
 * Builder zum Erstellen modaler Eingabeformulare auf Basis von {@link BaseFormBuilder}.
 */
export declare class ModalForm extends BaseFormBuilder {
    /** Gesammelte Formularzeilen und -gruppen. */
    items: FormItem[];
    /**
     * Initialisiert ein modales Formular mit Standard-Buttons.
     */
    constructor();
    /**
     * Fügt ein einzeiliges Textfeld ({@link InputType.TEXTFIELD}) hinzu.
     *
     * @param label Feldbezeichnung.
     * @param value Vorbelegter Textwert.
     * @param placeholder Platzhaltertext.
     * @param disabled Deaktiviert das Feld, wenn `true`.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    textfield(label: string, value?: string, placeholder?: string, disabled?: boolean): this;
    /**
     * Fügt ein numerisches Eingabefeld ({@link InputType.NUMBERSTEPER}) hinzu.
     *
     * @param label Feldbezeichnung.
     * @param value Vorbelegter Zahlenwert oder `null`.
     * @param placeholder Numerischer Platzhalterwert.
     * @param options Schrittweite, Grenzwerte und optionaler `disabled`-Status.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    numberSteper(label: string, value?: number | null, placeholder?: number, options?: StepperOptions & {
        disabled?: boolean;
    }): this;
    /**
     * Fügt ein Dropdown-Feld ({@link InputType.DROPDOWN}) hinzu.
     *
     * @param label Feldbezeichnung.
     * @param items Auswählbare Einträge.
     * @param options Dropdown-Optionen inklusive optionalem `disabled`-Status.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    dropdown(label: string, items: unknown[], options?: DropdownOptions & {
        disabled?: boolean;
    }): this;
    /**
     * Fügt ein mehrzeiliges Textfeld ({@link InputType.TEXTAREA}) hinzu.
     *
     * @param label Feldbezeichnung.
     * @param value Vorbelegter Textinhalt.
     * @param placeholder Platzhaltertext.
     * @param options Zeilenanzahl, Tooltip und optionaler `disabled`-Status.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    textArea(label: string, value?: string, placeholder?: string, options?: {
        rows?: number;
        tooltip?: string;
        disabled?: boolean;
    }): this;
    /**
     * Fügt eine Checkbox bzw. einen Schalter ({@link InputType.TOGGLE}) hinzu.
     *
     * @param label Feldbezeichnung.
     * @param value Anfangszustand.
     * @param disabled Deaktiviert das Feld, wenn `true`.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    toggle(label: string, value?: boolean, disabled?: boolean): this;
    /**
     * Fügt ein Datums- und/oder Uhrzeitfeld ({@link InputType.CALENDAR}) hinzu.
     *
     * @param label Feldbezeichnung.
     * @param value Vorbelegter Zeitpunkt.
     * @param mode Anzeigeart (`"date"`, `"time"` oder `"datetime"`).
     * @param disabled Deaktiviert das Feld, wenn `true`.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    calendar(label: string, value?: Date, mode?: "date" | "time" | "datetime", disabled?: boolean): this;
    /**
     * Fügt einen Schieberegler ({@link InputType.SLIDER}) hinzu.
     *
     * @param label Feldbezeichnung.
     * @param value Vorbelegter Wert.
     * @param options Slider-Optionen inklusive optionalem `disabled`-Status.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    slider(label: string, value?: number, options?: SliderOptions & {
        disabled?: boolean;
    }): this;
    /**
     * Fügt einen Button ({@link InputType.BUTTON}) in das Formular ein.
     *
     * @param label Button-Beschriftung.
     * @param onClick Klick-Handler.
     * @param disabled Deaktiviert den Button, wenn `true`.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    button(label: string, onClick?: (e: Event) => void, disabled?: boolean): this;
    /**
     * Gruppiert Felder mehrerer {@link ModalForm}-Instanzen in einer gemeinsamen Zeile.
     *
     * @param inputs Quell-Instanzen mit Feldern.
     * @returns Aktuelle {@link ModalForm}-Instanz.
     */
    group(...inputs: ModalForm[]): this;
    /**
     * Vergibt fortlaufende Feldindizes und öffnet das Formular.
     *
     * @returns Formularergebnis nach Bestätigung oder Abbruch.
     */
    show(): Promise<FormResult>;
}
/**
 * Builder für Nachrichten- und Bestätigungsdialoge auf Basis von {@link BaseFormBuilder}.
 */
export declare class MessageForm extends BaseFormBuilder {
    /**
     * Initialisiert einen Nachrichtendialog ohne vorbelegte Buttons.
     */
    constructor();
    /**
     * Führt einen Lösch-Bestätigungsdialog statisch aus.
     *
     * @param title Dialogtitel.
     * @param entityName Name der Entität.
     * @param entityId ID der Entität.
     * @param deleteFn Löschfunktion.
     * @param successMsg Erfolgsmeldung.
     * @param errorMsg Fehlermeldung.
     * @param customBody Eigener Beschreibungstext.
     * @param options Benachrichtigungsoptionen.
     * @returns Gelöschte ID oder `null`.
     */
    static delete(title: string, entityName: string, entityId: string, deleteFn: (id: string) => Promise<unknown>, successMsg?: string, errorMsg?: string, customBody?: string, options?: {
        notify?: boolean;
    }): Promise<string | null>;
    /**
     * Blendet den Nachrichtendialog ein.
     *
     * @returns Formularergebnis.
     */
    show(): Promise<FormResult>;
    /**
     * Zeigt einen Bestätigungsdialog zum Löschen an und führt bei Bestätigung `deleteFn` aus.
     *
     * @param title Dialogtitel.
     * @param entityName Name der Entität.
     * @param entityId ID der Entität.
     * @param deleteFn Löschfunktion.
     * @param successMsg Erfolgsmeldung.
     * @param errorMsg Fehlermeldung.
     * @param customBody Eigener Beschreibungstext.
     * @param options Benachrichtigungsoptionen.
     * @returns Gelöschte ID oder `null`.
     */
    delete(title: string, entityName: string, entityId: string, deleteFn: (id: string) => Promise<unknown>, successMsg?: string, errorMsg?: string, customBody?: string, options?: {
        notify?: boolean;
    }): Promise<string | null>;
}
