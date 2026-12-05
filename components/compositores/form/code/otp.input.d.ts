import { LitElement } from 'lit';
/**
 * Eingabekomponente für Einmalcodes (OTP) mit einzelnen sichtbaren Zeichenfeldern.
 * Nutzt intern ein einziges unsichtbares natives `<input autocomplete="one-time-code">`,
 * damit Browser-Autofill, Kopieren/Einfügen sowie native Tastaturnavigation vollständig funktionieren.
 * Filtert unerlaubte Zeichen gemäß `mode`, wandelt Eingaben in Großbuchstaben um und sendet bei
 * jeder Änderung das Custom-Event `value-changed` mit dem aktuellen Code und dem Gültigkeitsflag.
 *
 * @property length Anzahl der erwarteten Zeichen und damit der angezeigten Eingabekästchen.
 * @property disabled Sperrt das zugrunde liegende Eingabefeld für Benutzereingaben.
 * @property value Aktuell eingegebener Code in Großbuchstaben.
 * @property mode Erlaubter Zeichensatz: nur Ziffern (`"numeric"`) oder Buchstaben und Ziffern (`"alphanumeric"`).
 * @property status Visueller Validierungsstatus der Zeichenfelder (`"idle"`, `"error"` oder `"success"`).
 */
export declare class OtpInput extends LitElement {
    static styles: import('lit').CSSResult[];
    length: number;
    disabled: boolean;
    value: string;
    mode: "numeric" | "alphanumeric";
    status: "idle" | "error" | "success";
    private _isFocused;
    private _selectionStart;
    private _selectionEnd;
    private inputElement;
    /**
     * Rendert das versteckte native Eingabefeld zusammen mit den sichtbaren Zeichenkästchen.
     *
     * @returns Das gerenderte Lit-Template des Einmalcode-Eingabefelds.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Rendert ein einzelnes Zeichenkästchen an der angegebenen Position inklusive
     * Markierungsstatus, Validierungsklassen und blinkender Cursor-Anzeige (sowohl mitten im Code
     * als auch als End-Cursor im letzten Feld, wenn alle Stellen gefüllt sind).
     *
     * @param index Nullbasierte Position des darzustellenden Zeichenkästchens.
     * @returns Das Lit-Template des einzelnen Zeichenkästchens.
     */
    private renderSlot;
    /**
     * Überträgt den Fokus beim Klick auf den Container an das versteckte native Eingabefeld.
     */
    private focusInput;
    /**
     * Markiert die Komponente als fokussiert und liest die aktuelle Cursor- bzw. Auswahlposition aus.
     */
    private handleFocus;
    /**
     * Entfernt den Fokus-Zustand, sobald das versteckte Eingabefeld den Fokus verliert.
     */
    private handleBlur;
    /**
     * Aktualisiert die gespeicherte Textauswahl nach Maus-, Tastatur- oder Select-Ereignissen.
     */
    private handleSelect;
    /**
     * Übernimmt Start- und Endposition der aktuellen Textauswahl aus dem nativen Eingabefeld.
     */
    private updateSelection;
    /**
     * Bereinigt jede Benutzereingabe anhand von `mode` und `length`, wandelt Buchstaben in
     * Großbuchstaben um, setzt einen eventuell aktiven Fehler- oder Erfolgsstatus zurück und
     * meldet den neuen Wert per `value-changed`.
     *
     * @param e Das native `input`-Event des versteckten Textfelds.
     */
    private handleInput;
    /**
     * Sendet das Custom-Event `value-changed` mit dem aktuellen Code (`value`) sowie dem
     * Gültigkeitsflag (`valid`, `true` sobald `value.length === length`).
     */
    private dispatchChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "otp-input": OtpInput;
    }
}
