import { PropertyValues } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Stellt ein modales Bottom-Sheet (`<bottom-sheet-widget>`) auf Basis von {@link BaseWidget}
 * und einem nativen `<dialog>`-Element dar.
 *
 * Das Herunterziehen zum Schließen erfolgt vollständig über CSS Scroll-Snapping: Der Dialog
 * enthält eine unsichtbare Schließ-Zone oberhalb des Sheets; rastet der Scrollvorgang dort ein,
 * wird das Sheet ohne doppelte Ausblend-Animation geschlossen. Öffnen und Schließen animieren
 * das `<dialog>`-Element selbst über `@starting-style`, `overlay` und
 * `transition-behavior: allow-discrete` (mit `data-closing`-Fallback für Browser ohne
 * vollständige Unterstützung).
 *
 * Unterstützte Slots:
 * - `title`: Überschreibt die Standard-Überschrift aus {@link title}.
 * - `action`: Optionale Aktions-Buttons links neben dem Schließen-Button in der Kopfzeile.
 * - Standard-Slot: Beliebiger Hauptinhalt im scrollbaren Körper des Sheets.
 * - `footer`: Optionale Fußzeile, die unten über der Safe-Area angepinnt bleibt.
 *
 * Ausgelöste Ereignisse:
 * - `"sheet-open"`: Beim Öffnen über {@link show}.
 * - `"close"`: Beim Schließen über {@link close}, die Schließen-Schaltfläche, die Schließ-Zone, `Escape` oder Herunterziehen.
 *
 * @property open Steuert, ob das Bottom-Sheet aktuell geöffnet ist.
 * @property title Titeltext in der Kopfzeile des Sheets, falls kein eigener `title`-Slot belegt ist.
 */
export declare class BottomSheetWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    open: boolean;
    title: string;
    private dialogElement;
    private sheetElement;
    private mainElement;
    private footerElement;
    private releaseScope?;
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
     * Schließt das native `<dialog>`-Element und gibt den Hotkey-Scope beim Entfernen aus dem DOM frei.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den nativen `<dialog>`-Container mit CSS-Scroll-Snap-Schließzone, Ziehgriff,
     * Kopfzeile, scrollbarem Inhaltsslot und optionalem `footer`-Slot.
     *
     * @returns Das Lit-HTML-Template des Bottom-Sheets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Synchronisiert den geöffneten Zustand des nativen `<dialog>`-Elements ({@link dialogElement})
     * mit der Eigenschaft {@link open} und steuert Hotkey-Scope sowie Top-Layer-Ausblendung.
     *
     * @param changedProperties Übersicht der seit dem letzten Rendervorgang geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    private openDialog;
    private closeDialog;
    private onDialogCancel;
    private onNativeClose;
    private onScrollEnd;
    private onFooterSlotChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "bottom-sheet-widget": BottomSheetWidget;
    }
}
