import { LitElement, PropertyValues } from 'lit';
/**
 * Erlaubte Platzierungsrichtungen eines {@link TooltipWidget} relativ zu seinem Auslöser.
 */
export type TooltipPosition = "top" | "bottom" | "left" | "right";
/**
 * Tooltip-Komponente (`<tooltip-widget>`) zur Anzeige von Hinweistexten oder eigenen
 * Slot-Inhalten über ein natives Popover. Öffnet und schließt automatisch bei Mausbewegung,
 * Fokuswechsel oder Klick und positioniert die Popover-Box mit CSS Anchor Positioning.
 *
 * @property text Anzuzeigender Hinweistext; bleibt er leer, wird stattdessen der Standard-Slot gerendert.
 * @property position Gewünschte Seite des Auslösers, an der der Tooltip gemäß {@link TooltipPosition} erscheint.
 * @property icon Icon-Klasse für den Standard-Auslöser, falls kein eigener `trigger`-Slot übergeben wird.
 * @property open Steuert, ob das Popover-Element aktuell sichtbar ist.
 */
export declare class TooltipWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    text: string;
    position: TooltipPosition;
    icon: string;
    open?: boolean;
    private tooltipEl;
    /**
     * Rendert den interaktiven Auslöser (Standard-Icon oder `trigger`-Slot) sowie die
     * manuell gesteuerte Popover-Box mit Hinweistext bzw. Standard-Slot und Pfeil.
     *
     * @returns Das gerenderte Lit-Template des Tooltips.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Synchronisiert den Zustand des nativen Popover-Elements mit der Eigenschaft `open`
     * und zeigt es bei geöffnetem Zustand an.
     *
     * @param changedProperties - Sammlung der seit dem letzten Update geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tooltip-widget": TooltipWidget;
    }
}
