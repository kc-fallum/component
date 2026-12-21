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
 * - Standard-Slot: Beliebiger Hauptinhalt im Körper des Sheets.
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
     * Schließt das native `<dialog>`-Element vorsorglich, sobald die Komponente aus dem DOM entfernt wird.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den nativen `<dialog>`-Container samt Schließ-Zone, Ziehgriff, Titel-Kopfzeile,
     * Schließen-Schaltfläche ({@link ButtonInput}) und dem Standard-Inhaltsslot.
     *
     * @returns Das Lit-HTML-Template des Bottom-Sheets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Synchronisiert den geöffneten Zustand des nativen `<dialog>`-Elements ({@link dialogElement})
     * mit der Eigenschaft {@link open}. Beim Öffnen wird per `showModal()` geöffnet und ans Ende
     * gescrollt, damit das Sheet vollständig im sichtbaren Bereich einrastet.
     *
     * @param changedProperties Übersicht der seit dem letzten Rendervorgang geänderten Eigenschaften.
     */
    protected updated(changedProperties: PropertyValues): void;
    /**
     * Prüft nach Abschluss eines Scrollvorgangs, ob der Dialog ganz oben in der Schließ-Zone
     * eingerastet ist (`scrollTop < 2`), und schließt das Sheet in diesem Fall über {@link close}.
     */
    private onScrollEnd;
}
declare global {
    interface HTMLElementTagNameMap {
        "bottom-sheet-widget": BottomSheetWidget;
    }
}
