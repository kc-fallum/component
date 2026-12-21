import { AppHotkey, Hotkey, PlatformHotkeys } from '@tanstack/lit-hotkeys';
import { LitElement } from 'lit';
/**
 * Widget (`<shortcut-widget>`), das ein Tastaturkürzel über {@link HotkeyController} registriert,
 * plattformgerecht mit {@link FormatForDisplayController} anzeigt, `aria-keyshortcuts` via
 * {@link FormatForAriaController} setzt und bei aktivem {@link hintOnly} Hinweise erst über
 * {@link HotkeyHintController} einblendet.
 *
 * @property keys Tastenkombination als String (z. B. `"Mod+K"`, `"Enter"`, `"Escape"`).
 * @property binding Strukturiertes Kürzel (Chord, Sequenz, Plattform-Objekt oder `AppHotkey`).
 * @property scope Optionaler Hotkey-Scope.
 * @property disabled Deaktiviert die Registrierung des Kürzels.
 * @property hintOnly Zeigt das `<kbd>`-Badge nur während {@link HotkeyHintController} aktiv ist.
 * @property icon Optionale FontAwesome-Icon-Klasse.
 * @property label Optionaler Überschreibungstext für das Badge.
 */
export declare class ShortcutWidget extends LitElement {
    static styles: import('lit').CSSResult;
    keys: string;
    binding?: Hotkey | PlatformHotkeys<Hotkey> | AppHotkey | null;
    scope?: string;
    disabled: boolean;
    hintOnly: boolean;
    icon: string;
    label: string;
    private readonly display;
    private readonly aria;
    private readonly hint;
    /** Registriert das Kürzel über {@link HotkeyController}. */
    constructor();
    /**
     * Rendert das Widget mit `aria-keyshortcuts`, optionalem Icon, Slot und `<kbd>`-Badge.
     *
     * @returns Lit-Template des Shortcut-Widgets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Liefert die aktive Bindung aus {@link binding} oder dem normalisierten {@link keys}-Attribut.
     *
     * @returns Effektives Tastaturkürzel oder `undefined`.
     */
    private resolveBinding;
    /** Sendet das `"action"`-Event an übergeordnete Komponenten. */
    private triggerAction;
}
declare global {
    interface HTMLElementTagNameMap {
        "shortcut-widget": ShortcutWidget;
    }
}
