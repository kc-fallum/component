import { LitElement } from 'lit';
/**
 * Widget (`<shortcut-widget>`), das ein Tastaturkürzel visuell darstellt und mithilfe des
 * {@link ShortcutController} automatisch den passenden Tastatur-Listener auf dem Fenster registriert.
 *
 * Löst das benutzerdefinierte Ereignis `"action"` (bubbling und composed) aus, sobald die
 * hinterlegte Tastenkombination gedrückt oder das Widget angeklickt wird.
 *
 * @property keys Tastenkombination für das Kürzel (z. B. `"Ctrl+K"`, `"Enter"` oder `"Escape"`), ausgewertet durch {@link ShortcutController}.
 * @property icon Optionale FontAwesome-Icon-Klasse (z. B. `"fa-solid fa-check"`), die links im Widget angezeigt wird.
 * @property label Optionaler Text, der rechts als Shortcut-Badge angezeigt wird (z. B. `"Strg+K"`).
 */
export declare class ShortcutWidget extends LitElement {
    static styles: import('lit').CSSResult;
    keys: string;
    icon: string;
    label: string;
    /** Interner {@link ShortcutController}, der globale Tastatureingaben überwacht. */
    private shortcutController;
    /**
     * Bindet beim Einhängen ins DOM die konfigurierte Tastenkombination ({@link keys})
     * im {@link ShortcutController}, sofern eine angegeben ist.
     */
    connectedCallback(): void;
    /**
     * Rendert den anklickbaren Shortcut-Container mit optionalem Icon, Standard-Slot und optionalem Badge-Label.
     *
     * @returns Das Lit-HTML-Template des Shortcut-Widgets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Sendet das benutzerdefinierte Ereignis `"action"` an übergeordnete Komponenten.
     */
    private triggerAction;
}
declare global {
    interface HTMLElementTagNameMap {
        "shortcut-widget": ShortcutWidget;
    }
}
