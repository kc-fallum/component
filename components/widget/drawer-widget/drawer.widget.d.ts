import { PropertyValues, TemplateResult } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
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
 * Einzelnes Schlüssel-Wert-Feld für das Stammdaten-Raster in {@link DrawerWidget}.
 *
 * @property label Feldbezeichnung.
 * @property value Anzeigewert des Felds.
 * @property full Erstreckt das Feld über die gesamte Breite (beide Spalten).
 * @property mono Stellt den Wert in Monospace-Schrift dar (z. B. für IDs oder Referenznummern).
 */
export interface DrawerField {
    label: string;
    value: string;
    full?: boolean;
    mono?: boolean;
}
/**
 * Schlankes Seitenpanel (`<drawer-widget>`) auf Basis von {@link BaseWidget}.
 * Rendert auf Desktop-Ansichten (`>= 48em`) ein `<aside>`-Panel (optional angedockt und per CSS
 * größenveränderbar) und auf Mobilgeräten (`< 48em`) direkt ein {@link FormWidget} im Modal-Modus.
 * Unterstützt deklarative {@link stats}-Karten und {@link fields}-Stammdaten sowie die Slots
 * `header-end`, `profile`, Standard-Slot und `footer`.
 *
 * @property open Steuert, ob der Drawer aktuell geöffnet ist.
 * @property title Titeltext in der Kopfzeile bzw. im mobilen {@link FormWidget}.
 * @property docked Bindet den Drawer ab `48em` als angedocktes Flex-Panel in `<page-layout>` ein.
 * @property resizable Erlaubt ab `48em` das horizontale Ändern der Breite per CSS `resize: horizontal`.
 * @property stats Optionale Liste kompakter Kennzahl-Karten ({@link DrawerStat}).
 * @property fields Optionale Liste zweispaltiger Stammdaten-Felder ({@link DrawerField}).
 */
export declare class DrawerWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    open: boolean;
    title: string;
    docked: boolean;
    resizable: boolean;
    stats: DrawerStat[];
    fields: DrawerField[];
    private mediaQuery;
    private isMobile;
    /** Schließt den geöffneten Desktop-Drawer per `Escape`. */
    protected handleEscape(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    /**
     * Schließt den Drawer und sendet das Ereignis `"close"`.
     */
    close: () => void;
    /**
     * Rendert auf Mobilgeräten direkt `<form-widget>` und auf Desktop das `<aside>`-Panel.
     *
     * @returns Das Lit-Template des Drawers.
     */
    render(): TemplateResult<1> | undefined;
    private renderBodyContent;
    protected updated(changedProperties: PropertyValues): void;
    private handleMediaChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "drawer-widget": DrawerWidget;
    }
}
