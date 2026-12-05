import { PropertyValues, TemplateResult } from 'lit';
import { BaseWidget } from '../../base.widget';
/**
 * Beschreibt ein einzelnes Slide-Element im {@link CarouselWidget}.
 *
 * @property id Eindeutige Kennung des Slides; dient zugleich als Name des zugehörigen HTML-Slots.
 */
export interface CarouselItem {
    id: string;
}
/**
 * Optionale Steuerungseinstellungen für die Navigationselemente im {@link CarouselWidget}.
 *
 * @property arrows Steuert explizit die Sichtbarkeit der Vor- und Zurück-Navigationspfeile.
 * @property dots Steuert explizit die Sichtbarkeit der Navigationspunkte unterhalb der Slides.
 * @property lines Optionale Linien-Darstellung der Navigation.
 */
export interface CarouselOptions {
    arrows?: boolean;
    dots?: boolean;
    lines?: boolean;
}
/**
 * Horizontal scrollbarer Karussell-Container mit CSS-Snap-Verhalten, optionalen Navigationspfeilen
 * und Statuspunkten. Erweitert {@link BaseWidget}, beobachtet die Höhen aller zugewiesenen Slots
 * über einen `ResizeObserver`, setzt die kleinste Elementhöhe als CSS-Variable
 * `--carousel-min-child-height` und meldet Slide-Wechsel über das Custom-Event `change`.
 *
 * @property className Zusätzliche CSS-Klassen für den scrollbaren Slide-Container.
 * @property items Liste der anzuzeigenden Slides ({@link CarouselItem}); für jeden Eintrag wird ein benannter Slot gerendert.
 * @property showNav Erzwingt die Anzeige der Navigationspfeile, sofern `options.arrows` nicht explizit gesetzt ist.
 * @property showDots Zeigt bei mehreren Slides Navigationspunkte an, sofern `options.dots` nicht explizit gesetzt ist.
 * @property options Optionale Detailkonfiguration ({@link CarouselOptions}), die `showNav` und `showDots` überschreibt.
 * @property selectedId Kennung des aktuell ausgewählten Slides; Änderungen von außen scrollen automatisch dorthin.
 */
export declare class CarouselWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    className: string;
    items: CarouselItem[];
    showNav: boolean;
    showDots: boolean;
    options?: CarouselOptions;
    selectedId?: string;
    private activeIndex;
    private slots;
    private carouselRoot;
    private resizeObserver?;
    private scrollTimeout?;
    /**
     * Richtet nach dem ersten Rendern den `ResizeObserver` für alle vorhandenen Slots ein
     * und scrollt bei gesetzter `selectedId` leicht verzögert zum entsprechenden Slide.
     */
    firstUpdated(): void;
    /**
     * Synchronisiert die Scroll-Position des Karussells, wenn `selectedId` von außen auf ein
     * anderes als das derzeit aktive Slide geändert wird.
     *
     * @param changedProperties Map der seit dem letzten Render-Zyklus geänderten Properties.
     */
    updated(changedProperties: PropertyValues): void;
    /**
     * Beendet die Höhenbeobachtung des `ResizeObserver`, sobald die Komponente aus dem DOM entfernt wird.
     */
    disconnectedCallback(): void;
    /**
     * Rendert den barrierefreien Karussell-Container mit benannten Slots (oder einem Standard-Slot
     * bei leerer `items`-Liste), optionalen Navigationspfeilen, Statuspunkten und einer
     * Screenreader-Statusmeldung.
     *
     * @returns Das gerenderte Lit-Template des Karussells.
     */
    render(): TemplateResult;
    /**
     * Scrollt sanft zum Slide am angegebenen Index, aktualisiert `activeIndex` und `selectedId`
     * und löst das Custom-Event `change` mit der neuen ID und dem Index aus.
     *
     * @param index Nullbasierter Index des Ziel-Slides.
     */
    private scrollToIndex;
    /**
     * Sucht ein Slide anhand seiner Kennung in `items` und scrollt dorthin, falls es gefunden wird.
     *
     * @param id Eindeutige Kennung des gewünschten Slides.
     */
    private scrollToItem;
    /**
     * Navigiert zum vorherigen Slide oder springt vom ersten Slide zyklisch zum letzten Slide.
     *
     * @param e Das auslösende Klick-Event des Zurück-Buttons (Propagation wird gestoppt).
     */
    private scrollPrev;
    /**
     * Navigiert zum nächsten Slide oder springt vom letzten Slide zyklisch wieder zum ersten Slide.
     *
     * @param e Das auslösende Klick-Event des Weiter-Buttons (Propagation wird gestoppt).
     */
    private scrollNext;
    /**
     * Verzögert die Auswertung von Scroll-Events um 50 ms, damit das aktive Element erst nach
     * dem Auslaufen der Scrollbewegung berechnet wird.
     */
    private handleScroll;
    /**
     * Bestimmt anhand der horizontalen Mittelpunkte aller Slide-Container das Slide, das der
     * Mitte des sichtbaren Bereichs am nächsten liegt, und löst bei einem Wechsel das `change`-Event aus.
     */
    private detectActiveItem;
    /**
     * Reagiert auf geänderte Slot-Zuweisungen und meldet die neu eingesetzten Elemente am
     * `ResizeObserver` an.
     *
     * @param e Das `slotchange`-Event des betroffenen HTML-Slots.
     */
    private handleSlotChange;
    /**
     * Meldet alle aktuell einem Slot zugewiesenen Elemente beim `ResizeObserver` an und
     * stößt anschließend eine Neuberechnung der minimalen Höhe an.
     *
     * @param slot Das Slot-Element, dessen zugewiesene Kind-Elemente überwacht werden sollen.
     */
    private observeSlotted;
    /**
     * Ermittelt die kleinste positive `scrollHeight` über alle zugewiesenen Slot-Elemente
     * und schreibt sie im nächsten Animationsframe in die CSS-Variable `--carousel-min-child-height`.
     */
    private updateHeight;
}
declare global {
    interface HTMLElementTagNameMap {
        "carousel-widget": CarouselWidget;
    }
}
