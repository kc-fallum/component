import { LitElement } from 'lit';
/**
 * Seitenleisten-Widget (`sidebar-widget`) für die Hauptnavigation.
 *
 * Stellt die Slots `header` (Kopfzeile), Standard-Slot (Navigationsbereich) und `footer`
 * (Fußbereich) bereit. Unterstützt einen eingeklappten Zustand (`collapsed`) sowie eine
 * mobile Overlay-Ansicht (`mobileOpen`), die über das globale Window-Event
 * `"toggle-mobile-sidebar"` umgeschaltet und über die eingebaute Schließen-Schaltfläche
 * wieder geschlossen werden kann.
 *
 * @property collapsed Klappt die Seitenleiste bei `true` ein (wird als HTML-Attribut reflektiert).
 * @property mobileOpen Öffnet bei `true` die Seitenleiste als mobiles Overlay (wird als HTML-Attribut reflektiert).
 */
export declare class SidebarWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    collapsed: boolean;
    mobileOpen: boolean;
    /**
     * Registriert beim Einhängen ins DOM den globalen `window`-Listener für das
     * `"toggle-mobile-sidebar"`-Event.
     */
    connectedCallback(): void;
    /**
     * Entfernt den globalen `"toggle-mobile-sidebar"`-Listener beim Aushängen aus dem DOM.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den `<aside>`-Container mit Kopfzeile (inklusive mobiler Schließen-Schaltfläche),
     * Navigations-Slot und Fußbereich.
     *
     * @returns Das gerenderte Lit-HTML-Template der Seitenleiste.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Schaltet die mobile Overlay-Ansicht (`mobileOpen`) beim Empfang des globalen
     * `"toggle-mobile-sidebar"`-Events um.
     */
    private handleToggleMobile;
}
declare global {
    interface HTMLElementTagNameMap {
        "sidebar-widget": SidebarWidget;
    }
}
