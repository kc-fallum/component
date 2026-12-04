/**
 * Definiert die verfügbaren Eingabefeld-Typen für dynamisch aufgebaute Modale und Formulare.
 *
 * @property TEXTFIELD Einzeiliges Texteingabefeld (`<text-input variant="text">`).
 * @property TEXTAREA Mehrzeiliges Texteingabefeld (`<textarea>`).
 * @property NUMBERSTEPER Numerisches Eingabefeld mit konfigurierbarer Schrittweite und Wertebereich.
 * @property DROPDOWN Auswahlmenü mit vordefinierten Einträgen (`<dropdown-input>`).
 * @property TOGGLE Wahrheitswert-Schalter bzw. Checkbox (`<toggle-input>`).
 * @property CALENDAR Datums- und/oder Zeitauswahl (`<text-input variant="date|time">`).
 * @property SLIDER Schieberegler für numerische Werte oder Bereiche (`<slider-input>`).
 * @property BUTTON Interaktive Schaltfläche innerhalb eines Formulars (`<button-input>`).
 */
export declare enum InputType {
    TEXTFIELD = "TEXTFIELD",
    TEXTAREA = "TEXTAREA",
    NUMBERSTEPER = "NUMBERSTEPER",
    DROPDOWN = "DROPDOWN",
    TOGGLE = "TOGGLE",
    CALENDAR = "CALENDAR",
    SLIDER = "SLIDER",
    BUTTON = "BUTTON"
}
/**
 * Optionen für ein numerisches Eingabefeld.
 *
 * @property step Schrittweite beim schrittweisen Erhöhen oder Verringern des Zahlenwerts.
 */
export interface NumberOptions {
    step?: number;
}
/**
 * Optionen für ein numerisches Schrittweitenfeld ({@link InputType.NUMBERSTEPER}).
 *
 * @property min Kleinster zulässiger Zahlenwert.
 * @property max Größter zulässiger Zahlenwert.
 * @property step Schrittweite zwischen aufeinanderfolgenden Zahlenwerten.
 */
export interface StepperOptions {
    min?: number;
    max?: number;
    step?: number;
}
/**
 * Optionen für ein Dropdown-Auswahlfeld ({@link InputType.DROPDOWN}).
 *
 * @property default Index des standardmäßig vorausgewählten Eintrags in `items`.
 * @property items Liste der auswählbaren Einträge (Zeichenketten oder Objekte mit `name`-Eigenschaft).
 */
export interface DropdownOptions {
    default?: number;
    items?: unknown[];
}
/**
 * Optionen für ein mehrzeiliges Textfeld ({@link InputType.TEXTAREA}).
 *
 * @property rows Anzahl der initial sichtbaren Textzeilen.
 * @property tooltip Optionaler Hilfetext, der unterhalb des Textfelds angezeigt wird.
 */
export interface TextAreaOptions {
    rows?: number;
    tooltip?: string;
}
/**
 * Optionen für ein Datums- bzw. Zeitfeld ({@link InputType.CALENDAR}).
 *
 * @property mode Legt fest, ob nur Datum (`"date"`), nur Uhrzeit (`"time"`) oder beides (`"datetime"`) eingegeben wird.
 */
export interface CalendarOptions {
    mode?: "date" | "time" | "datetime";
}
/**
 * Optionen für einen Schieberegler ({@link InputType.SLIDER}).
 *
 * @property min Minimalwert des Schiebereglers.
 * @property max Maximalwert des Schiebereglers.
 * @property step Schrittweite der einstellbaren Werte.
 * @property variant Darstellungsart als Einzelwert-Regler (`"slider"`) oder Bereichsregler (`"range"`).
 * @property orientation Ausrichtung des Reglers (`"horizontal"` oder `"vertical"`).
 */
export interface SliderOptions {
    min?: number;
    max?: number;
    step?: number;
    variant?: "slider" | "range";
    orientation?: "horizontal" | "vertical";
}
/**
 * Optionen für eine Formular-Schaltfläche ({@link InputType.BUTTON}).
 *
 * @property onClick Optionale Rückruffunktion, die beim Anklicken der Schaltfläche ausgeführt wird.
 */
export interface ButtonOptions {
    onClick?: (e: Event) => void;
}
/**
 * Beschreibt Aufbau, Startwert und typspezifische Zusatzoptionen eines einzelnen
 * Eingabefelds innerhalb eines {@link FormItem}.
 *
 * @property type Typ des gerenderten Eingabeelements gemäß {@link InputType}.
 * @property label Beschriftung des Felds (bzw. Text der Schaltfläche bei {@link InputType.BUTTON}).
 * @property value Optionaler Anfangswert des Eingabefelds.
 * @property placeholder Optionaler Platzhaltertext für leere Text- oder Zahlenfelder.
 * @property disabled Sperrt Benutzereingaben und Interaktionen mit dem Feld.
 * @property globalIndex Fortlaufender Gesamtindex über alle Felder des Formulars zur Zuordnung in {@link FormResult.formValues}.
 * @property options Typspezifische Zusatzkonfiguration entsprechend dem gewählten {@link InputType} ({@link NumberOptions}, {@link StepperOptions}, {@link DropdownOptions}, {@link TextAreaOptions}, {@link CalendarOptions}, {@link SliderOptions} oder {@link ButtonOptions}).
 */
export interface InputConfig {
    type: InputType;
    label: string;
    value?: unknown;
    placeholder?: string | number;
    disabled?: boolean;
    globalIndex?: number;
    options?: NumberOptions | StepperOptions | DropdownOptions | TextAreaOptions | CalendarOptions | SliderOptions | ButtonOptions;
}
/**
 * Beschreibt einen Eintrag in der Formularstruktur – entweder ein einzelnes Feld
 * oder eine horizontal gruppierte Zeile aus mehreren {@link InputConfig}-Einträgen.
 *
 * @property isGroup Gibt an, ob die enthaltenen Felder nebeneinander als Gruppe dargestellt werden.
 * @property inputs Liste der zugehörigen Eingabefeld-Konfigurationen gemäß {@link InputConfig}.
 */
export interface FormItem {
    isGroup: boolean;
    inputs: InputConfig[];
}
/**
 * Ergebnisobjekt, das nach dem Absenden, Abbrechen oder Schließen eines Modal- bzw.
 * Nachrichtenformulars zurückgegeben wird.
 *
 * @property canceled `true`, wenn das Formular abgebrochen oder geschlossen wurde; `false` bei regulärem Absenden.
 * @property formValues Array aller eingegebenen Feldwerte in der Reihenfolge von {@link InputConfig.globalIndex}.
 * @property data Ausgelesene `FormData` von benutzerdefinierten Eingabefeldern im Slot-Formular.
 * @property error Optionaler Fehler, falls beim Erstellen oder Anzeigen des Formulars ein Problem aufgetreten ist.
 */
export interface FormResult {
    canceled: boolean;
    formValues?: unknown[];
    data?: FormData;
    error?: Error;
}
