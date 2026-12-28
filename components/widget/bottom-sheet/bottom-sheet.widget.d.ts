import { PropertyValues } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Stellt ein modales Bottom-Sheet (`<bottom-sheet-widget>`) auf Basis von {@link BaseWidget}
 * und einem nativen `<dialog>`-Element dar.
 *
 * Das Wegziehen nach unten funktioniert über CSS Scroll-Snapping: Der Dialog ist ein
 * Scroll-Container mit einer unsichtbaren Schließ-Zone oberhalb des Sheets. Rastet der
 * Scrollvorgang in dieser Zone ein, wird das Sheet automatisch geschlossen.
 *
 * Unterstützte Slots:
 * - `title`: Überschreibt die Standard-Überschrift aus {@link title}.
 * - `action`: Optionale Aktions-Buttons links neben dem Schließen-Button in der Kopfzeile.
 * - Standard-Slot: Beliebiger Hauptinhalt im scrollbaren Körper des Sheets.
 * - `footer`: Optionale Fußzeile, die unten über der Safe-Area angepinnt bleibt.
 *
 * Ausgelöste Ereignisse:
 * - `"sheet-open"`: Beim Öffnen über {@link show}.
 * - `"close"`: Beim Schließen über {@link close}, die Schließen-Schaltfläche, die Schließ-Zone oder Herunterziehen.
 *
 * @property open Steuert, ob das Bottom-Sheet aktuell geöffnet ist.
 * @property title Titeltext in der Kopfzeile des Sheets, falls kein eigener `title`-Slot belegt ist.
 */
export declare class BottomSheetWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    open: boolean;
    title: string;
    private dialogElement;
    private hasFooter;
    private releaseScope?;
    private dismissedBySwipe;
    private readonly formatForAria;
    /** Schließt das geöffnete Bottom-Sheet per `Escape` im exklusiven Scope. */
    protected handleEscape(): void;
    /**
     * Schließt das Bottom-Sheet, sofern es aktuell geöffnet ist, und versendet
     * das benutzerdefinierte Ereignis `"close"`.
     *
     * @param e Optionales auslösendes DOM-Ereignis, dessen Weiterleitung (`stopPropagation`) unterbunden wird.
     */
    close: (e?: Event) => void;
    /**
     * Öffnet das Bottom-Sheet ({@link open} = `true`) und versendet das Ereignis `"sheet-open"`.
     */
    show(): void;
    /**
     * Schließt das native `<dialog>`-Element vorsorglich, sobald die Komponente aus dem DOM entfernt wird.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den nativen `<dialog>`-Container als 3-Zonen-Bottom-Sheet mit Schließ-Zone, Ziehgriff,
     * fixierter Kopfzeile (inklusive `action`-Slot und Schließen-Schaltfläche {@link ButtonInput}),
     * scrollbarem Standard-Inhaltsslot und optionalem fixiertem `footer`-Slot.
     *
     * @returns Das Lit-HTML-Template des Bottom-Sheets.
     */
    render(): import('lit-html').TemplateResult<1>;
    private onFooterSlotChange;
    /**
     * Synchronisiert den geöffneten Zustand des nativen `<dialog>`-Elements ({@link dialogElement})
     * mit der Eigenschaft {@link open}. Beim Öffnen wird Scroll-Snapping kurz pausiert, damit das Sheet
     * ohne Sprung an den unteren Rand gesetzt und per Top-Layer-Transition eingeblendet wird.
     *
     * @param changedProperties Übersicht der seit dem letzten Rendervorgang geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Leitet native `cancel`-Ereignisse (z. B. `Escape`) auf {@link close} um,
     * damit auch diese Schließpfade animiert ablaufen.
     *
     * @param event Das native `cancel`-Ereignis des `<dialog>`-Elements.
     */
    private onDialogCancel;
    /**
     * Schließt das `<dialog>`-Element direkt bei nativer Top-Layer-Unterstützung oder spielt die
     * Ausblend-Transition über `data-closing` ab, bevor `close()` aufgerufen wird.
     */
    private closeDialogAnimated;
    /**
     * Prüft nach Abschluss eines Scrollvorgangs, ob der Dialog ganz oben in der Schließ-Zone
     * eingerastet ist (`scrollTop < 2`), und schließt das Sheet in diesem Fall ohne zusätzliche Ausblend-Transition.
     */
    private onScrollEnd;
}
declare global {
    interface HTMLElementTagNameMap {
        "bottom-sheet-widget": BottomSheetWidget;
    }
}
