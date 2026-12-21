import { PropertyValues } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Detaildaten des Status-Änderungsereignisses `"drawer-state-change"` von {@link DrawerWidget}.
 *
 * @property open Gibt an, ob der Drawer aktuell geöffnet ist.
 * @property expanded Gibt an, ob der Drawer auf Mobilgeräten auf volle Höhe erweitert ist.
 */
export interface DrawerStateChangeDetail {
    open: boolean;
    expanded: boolean;
}
/**
 * Koordiniertes Split-View- und Bottom-Sheet-Panel (`<drawer-widget>`) auf Basis von {@link BaseWidget}.
 * Unterstützt benannte Slots (`header-start`, `title`, `header-end`, Standard-Slot, `footer`),
 * automatisches Ausblenden eines leeren Fußbereichs, `inert`-Sperrung im geschlossenen Zustand,
 * Tastaturkürzel (`Escape` sowie optionales `shortcutKey`) und einen dauerhaft geöffneten Desktop-Modus (`persistent`).
 *
 * @property open Steuert, ob der Drawer aktuell geöffnet ist.
 * @property expanded Erweitert den Drawer auf Mobilgeräten unterhalb des Headers auf volle Höhe.
 * @property showBack Zeigt im Kopfbereich links eine Zurück-Schaltfläche anstelle des Schließen-Buttons rechts.
 * @property docked Bindet den Drawer ab `48em` als angedocktes Flex-Panel innerhalb von `<page-layout>` ein.
 * @property persistent Öffnet den Drawer beim Einhängen auf Desktop-Ansichten (`>= 64em`) automatisch.
 * @property hideClose Blendet die Schließen-Schaltfläche im Kopfbereich aus.
 * @property title Titeltext in der Kopfzeile des Drawers, falls kein eigener `title`-Slot gesetzt ist.
 * @property drawerLabel Barrierefreies ARIA-Label für das `<aside>`-Element.
 * @property shortcutKey Optionales einzelnes Tastaturkürzel zum Umschalten des Drawers außerhalb von Eingabefeldern.
 */
export declare class DrawerWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    open: boolean;
    expanded: boolean;
    showBack: boolean;
    docked: boolean;
    persistent: boolean;
    hideClose: boolean;
    title: string;
    drawerLabel: string;
    shortcutKey: string;
    private hasFooter;
    private asideElement?;
    private releaseScope?;
    private readonly display;
    private readonly aria;
    /** Registriert das `Escape`-Kürzel sowie das optionale `shortcutKey` über TanStack Hotkeys. */
    constructor();
    /** Öffnet den Drawer bei `persistent` auf großen Viewports. */
    connectedCallback(): void;
    /** Gibt den exklusiven Scope beim Entfernen aus dem DOM frei. */
    disconnectedCallback(): void;
    /**
     * Öffnet den Drawer und löst `"drawer-open"` aus.
     */
    show(): void;
    /**
     * Schließt den Drawer, löst den internen Fokus und sendet `"drawer-close"` sowie `"close"`.
     *
     * @param e Optionales auslösendes Ereignis.
     */
    close: (e?: Event) => void;
    /**
     * Schaltet den Öffnungszustand des Drawers um.
     */
    toggle(): void;
    /**
     * Löst das Ereignis `"drawer-back"` für Unteransichten aus.
     *
     * @param e Optionales auslösendes Ereignis.
     */
    navigateBack: (e?: Event) => void;
    /**
     * Rendert das `<aside>`-Panel mit Kopfzeile, Hauptinhalt und Fußbereich.
     *
     * @returns Das Lit-Template des Drawers.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Synchronisiert `inert` und meldet Zustandsänderungen über `"drawer-state-change"`.
     *
     * @param changedProperties Geänderte Properties.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Gibt an, ob der Drawer aktuell als modales Overlay ohne Dock-/Persistent-Modus geöffnet ist.
     *
     * @returns `true`, wenn der Drawer als überlagerndes Panel geöffnet ist.
     */
    private isOverlayMode;
    /**
     * Normalisiert {@link shortcutKey} auf ein gültiges TanStack-Kürzel.
     *
     * @returns Normalisiertes Kürzel oder `undefined`.
     */
    private getToggleShortcut;
    /**
     * Prüft bei Änderungen am `footer`-Slot, ob mindestens ein Element zugewiesen wurde.
     *
     * @param event Das `slotchange`-Ereignis des `footer`-Slots.
     */
    private handleFooterSlotChange;
    /**
     * Entfernt den Fokus von aktiven Elementen im Shadow DOM oder im Light DOM des Drawers.
     */
    private releaseInternalFocus;
}
declare global {
    interface HTMLElementTagNameMap {
        "drawer-widget": DrawerWidget;
    }
}
