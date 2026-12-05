import { BaseInput } from '../base.input';
type Variant = "checkbox" | "switch";
/**
 * Umschalt-Komponente auf Basis von {@link BaseInput} für boolesche Einstellungen.
 * Unterstützt die Darstellung als klassische Checkbox (`"checkbox"`) oder als Schiebeschalter (`"switch"`)
 * inklusive Barrierefreiheit über ein natives, visuell verborgenes Checkbox-Element.
 *
 * @property checked Gibt an, ob die Checkbox bzw. der Schalter aktuell aktiviert ist.
 * @property variant Visuelle Darstellungsform (`"checkbox"` mit Häkchen oder `"switch"` mit Schieberegler).
 */
export declare class ToggleInput extends BaseInput {
    static styles: import('lit').CSSResult[];
    checked: boolean;
    variant: Variant;
    /**
     * Rendert das barrierefreie Label mit dem nativen Checkbox-Input, der gestalteten Steuerfläche
     * und dem Standard-Slot für einen optionalen Beschriftungstext.
     *
     * @returns Das gerenderte HTML-Template der Toggle-Komponente.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Aktualisiert {@link checked} bei einer Zustandsänderung des inneren Inputs (sofern nicht deaktiviert)
     * und leitet ein `"change"`-Event über die Shadow-DOM-Grenze hinaus weiter.
     *
     * @param e Das native `change`-Ereignis der inneren Checkbox.
     */
    private onChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "toggle-input": ToggleInput;
    }
}
export {};
