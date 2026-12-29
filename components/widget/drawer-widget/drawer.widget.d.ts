import { PropertyValues, TemplateResult } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Kompakter Kopfbereich für den Profil-Eintrag in {@link DrawerWidget}.
 *
 * @property title Haupttitel (z. B. Spieler-, Nutzer- oder Transaktionsname).
 * @property subtitle Optionaler Untertitel unterhalb des Haupttitels.
 * @property icon Optionale FontAwesome-Icon-Klasse für eine Icon-Kachel.
 * @property iconBg Optionale Hintergrundfarbe für eine farbige Icon-Kachel (z. B. Strafentyp-Farbe).
 * @property spielerId Optionale Spieler-ID; aktiviert bei Angabe (auch leerem String) das `<avatar-widget>`.
 * @property playerName Optionaler Anzeigename für das `<avatar-widget>`.
 */
export interface DrawerProfile {
    title: string;
    subtitle?: string;
    icon?: string;
    iconBg?: string;
    spielerId?: string;
    playerName?: string;
}
/**
 * Deklarative Fußzeilen-Aktion für {@link DrawerWidget}.
 *
 * @property label Sichtbare Beschriftung des Buttons.
 * @property icon Optionale FontAwesome-Icon-Klasse vor der Beschriftung.
 * @property appearance Farbliche Gewichtung (`"primary"`, `"secondary"` oder `"destructive"`).
 * @property variant Visuelle Variante (`"full"`, `"outline"` oder `"ghost"`).
 * @property disabled Deaktiviert den Button bei `true`.
 * @property dataId Optionales `data-id`-Attribut für Tests.
 * @property onClick Klick-Handler der Aktion.
 */
export interface DrawerAction {
    label: string;
    icon?: string;
    appearance?: "primary" | "secondary" | "destructive";
    variant?: "full" | "outline" | "ghost";
    disabled?: boolean;
    dataId?: string;
    onClick: () => void;
}
/**
 * Einzelner Kennzahl-Eintrag für die Stats-Zeile in {@link DrawerWidget}.
 *
 * @property label Kurze Beschriftung oberhalb des Werts.
 * @property value Formatierter Anzeigewert.
 * @property tone Optionale farbliche Hervorhebung (`"success"`, `"error"` oder `"default"`).
 */
export interface DrawerStat {
    label: string;
    value: string;
    tone?: "success" | "error" | "default";
}
/**
 * Einzelnes Schlüssel-Wert-Feld für die Stammdatenliste in {@link DrawerWidget}.
 *
 * @property label Feldbezeichnung.
 * @property value Anzeigewert des Felds.
 * @property mono Stellt den Wert in Monospace-Schrift dar.
 */
export interface DrawerField {
    label: string;
    value: string;
    mono?: boolean;
}
/**
 * Deklarative Vor-/Zurück-Navigation über `<pagination-widget>` in der Fußzeile von {@link DrawerWidget}.
 *
 * @property index Nullbasierter Index des aktuell angezeigten Eintrags.
 * @property total Gesamtanzahl der Einträge in der Liste.
 * @property onNavigate Callback beim Klick auf „Zurück“ oder „Weiter“ mit dem neuen Index.
 */
export interface DrawerNavigation {
    index: number;
    total: number;
    onNavigate: (nextIndex: number) => void;
}
/**
 * Schlankes Seitenpanel (`<drawer-widget>`) auf Basis von {@link BaseWidget}.
 * Rendert auf Desktop-Ansichten (`>= 48em`) ein `<aside>`-Panel (optional angedockt und per CSS
 * größenveränderbar) und auf Mobilgeräten (`< 48em`) ein {@link BottomSheetWidget} mit fixierter
 * Kopf- und Fußzeile.
 * Stellt {@link stats} als kompakte Kennzahlenleiste und {@link fields} als flache
 * Stammdatenliste mit Trennlinien dar und rendert eine optionale {@link navigation} über
 * `<pagination-widget>` in der Fußzeile.
 *
 * @property open Steuert, ob der Drawer aktuell geöffnet ist.
 * @property title Titeltext in der Kopfzeile bzw. im mobilen {@link BottomSheetWidget}.
 * @property docked Bindet den Drawer ab `48em` als angedocktes Flex-Panel in `<page-layout>` ein.
 * @property resizable Erlaubt ab `48em` das horizontale Ändern der Breite per CSS `resize: horizontal`.
 * @property profile Optionaler deklarativer Profil-Header ({@link DrawerProfile}).
 * @property stats Optionale Liste kompakter Kennzahl-Karten ({@link DrawerStat}).
 * @property fields Optionale Liste vertikal gestapelter Stammdaten-Felder ({@link DrawerField}); leere Werte werden ausgeblendet.
 * @property actions Optionale Liste deklarativer Footer-Buttons ({@link DrawerAction}).
 * @property navigation Optionale Vor-/Zurück-Navigation per `<pagination-widget>` in der Fußzeile ({@link DrawerNavigation}).
 */
export declare class DrawerWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    open: boolean;
    title: string;
    docked: boolean;
    resizable: boolean;
    profile?: DrawerProfile;
    stats: DrawerStat[];
    fields: DrawerField[];
    actions: DrawerAction[];
    navigation?: DrawerNavigation;
    private mediaQuery;
    private isMobile;
    private hasFooter;
    /** Schließt den geöffneten Desktop-Drawer per `Escape`. */
    protected handleEscape(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    /**
     * Schließt den Drawer und sendet das Ereignis `"close"`.
     */
    close: () => void;
    /**
     * Rendert auf Mobilgeräten direkt `<bottom-sheet-widget>` und auf Desktop das `<aside>`-Panel.
     *
     * @returns Das Lit-Template des Drawers.
     */
    render(): TemplateResult<1>;
    private renderNavigation;
    private renderProfile;
    private renderActions;
    private renderBodyContent;
    private onFooterSlotChange;
    protected updated(changedProperties: PropertyValues): void;
    private handleMediaChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "drawer-widget": DrawerWidget;
    }
}
