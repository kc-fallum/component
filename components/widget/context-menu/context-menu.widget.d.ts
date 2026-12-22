import { LitElement, PropertyValues } from 'lit';
/**
 * Kontextmenü-Komponente (`context-menu-widget`) zur Anzeige von Aktionen über einen Icon-Button.
 *
 * Auf Desktop-Ansichten (ab `30em` Breite mit feinem Zeiger) wird das Menü als manuelles Popover
 * relativ zur Auslöser-Schaltfläche positioniert. Auf schmalen Bildschirmen (`width < 30em`) oder
 * bei grober Zeigereingabe (`pointer: coarse`) öffnet sich stattdessen ein {@link BottomSheetWidget}.
 * Die eigentlichen Menüeinträge werden über den Standard-Slot übergeben.
 *
 * @property icon FontAwesome-Icon-Klassen für die Auslöser-Schaltfläche.
 * @property title Überschrift des mobilen {@link BottomSheetWidget}.
 * @property variant Darstellungsvariante des Auslöser-Buttons (`"ghost"`, `"outline"` oder `"full"`).
 * @property open Gibt an, ob das Kontextmenü aktuell geöffnet ist (wird als HTML-Attribut reflektiert).
 */
export declare class ContextMenuWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    icon: string;
    title: string;
    variant: "ghost" | "outline" | "full";
    open: boolean;
    private mediaQuery;
    private isMobileView;
    private menuEl?;
    /**
     * Registriert beim Einhängen ins DOM globale Listener für Klicks außerhalb des Menüs
     * sowie den Wechsel zwischen Desktop- und Mobilansicht.
     */
    connectedCallback(): void;
    /**
     * Entfernt alle globalen Event-Listener, sobald die Komponente aus dem DOM entfernt wird.
     */
    disconnectedCallback(): void;
    /**
     * Rendert die Auslöser-Schaltfläche sowie abhängig von der Bildschirmbreite entweder das
     * Desktop-Popover oder das mobile {@link BottomSheetWidget} mit dem Standard-Slot.
     *
     * @returns Das gerenderte Lit-HTML-Template des Kontextmenüs.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Synchronisiert den Öffnungszustand des Desktop-Popovers mit `open` und dem Ansichtsmodus;
     * CSS Anchor Positioning richtet das Menü am Auslöser aus.
     *
     * @param changedProperties Übersicht der seit dem letzten Render-Durchlauf geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Schließt das geöffnete Kontextmenü, sobald außerhalb der Komponente geklickt wird.
     *
     * @param e Das auf `document` ausgelöste Mausklick-Event.
     */
    private handleDocumentClick;
    /**
     * Aktualisiert den internen Mobil-Zustand, wenn sich die Viewport-Breite (`width < 30em`)
     * oder die Zeigerart (`pointer: coarse`) ändert.
     *
     * @param e Das Änderungs-Event der registrierten Media-Query.
     */
    private handleMediaChange;
    /**
     * Wechselt beim Klick auf die Auslöser-Schaltfläche zwischen geöffnetem und geschlossenem Zustand.
     *
     * @param e Das Klick-Event der Auslöser-Schaltfläche, dessen Weiterleitung gestoppt wird.
     */
    private toggle;
    /**
     * Schließt das Kontextmenü automatisch, nachdem ein Eintrag im Slot angeklickt wurde.
     */
    private handleSlotClick;
}
declare global {
    interface HTMLElementTagNameMap {
        "context-menu-widget": ContextMenuWidget;
    }
}
