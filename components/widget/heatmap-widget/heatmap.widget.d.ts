import { BaseWidget } from '../../compositores/base.widget';
export { mapBeitragHeapmap } from './heatmap.utils';
/**
 * Beschreibt eine einzelne Zelle innerhalb einer {@link HeatmapBatch}-Zeile im {@link HeatmapWidget}.
 *
 * @property id Eindeutige Kennung der Zelle innerhalb ihrer Zeile.
 * @property label Optionaler angezeigter Text innerhalb der Zelle.
 * @property icon Optionale FontAwesome-Icon-Klassen zur Kennzeichnung der Zelle.
 * @property textColor Optionale CSS-Textfarbe (wird als `--cell-text` gesetzt).
 * @property bgColor Optionale CSS-Hintergrundfarbe (wird als `--cell-bg` gesetzt).
 * @property borderColor Optionale CSS-Rahmenfarbe (wird als `--cell-border` gesetzt).
 * @property payload Beliebige fachliche Nutzdaten, die beim Klick im {@link HeatmapCellDetail} mitgeliefert werden.
 */
export interface HeatmapItem {
    id: string;
    label?: string;
    icon?: string;
    textColor?: string;
    bgColor?: string;
    borderColor?: string;
    payload?: unknown;
}
/**
 * Beschreibt eine vollständige Zeile (Batch) im {@link HeatmapWidget}.
 *
 * @property id Eindeutige Kennung der Zeile (dient auch als Suffix für die Slots `label-<id>` und `action-<id>`).
 * @property items Geordnete Liste der darzustellenden {@link HeatmapItem}-Zellen in dieser Zeile.
 */
export interface HeatmapBatch {
    id: string;
    items: HeatmapItem[];
}
/**
 * Detail-Objekt des CustomEvents `"cell-click"`, das beim Anklicken einer Zelle im
 * interaktiven Modus von {@link HeatmapWidget} ausgelöst wird.
 *
 * @property batchId Kennung der angeklickten {@link HeatmapBatch}-Zeile.
 * @property itemId Kennung des angeklickten {@link HeatmapItem}.
 * @property payload Hinterlegte Nutzdaten (`payload`) der angeklickten Zelle.
 */
export interface HeatmapCellDetail {
    batchId: string;
    itemId: string;
    payload: unknown;
}
/**
 * Allgemeine Heatmap-Visualisierung (`heatmap-widget`) auf Basis von {@link BaseWidget}.
 *
 * Stellt beliebig viele {@link HeatmapBatch}-Zeilen mit zeilenumbruchfähigen Zellen-Rastern dar.
 * Pro Zeile stehen die benannten Slots `label-<batchId>` (links) und `action-<batchId>` (rechts)
 * zur Verfügung. Bei aktiviertem `interactive` löst ein Klick auf eine Zelle das Event
 * `"cell-click"` mit {@link HeatmapCellDetail} als Detail aus.
 *
 * @property batches Liste der anzuzeigenden Zeilen ({@link HeatmapBatch}) der Heatmap.
 * @property interactive Aktiviert bei `true` die Klick-Interaktion auf den Zellen (wird als HTML-Attribut reflektiert).
 */
export declare class HeatmapWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    batches: HeatmapBatch[];
    interactive: boolean;
    /**
     * Rendert den äußeren Heatmap-Container mit allen konfigurierten {@link HeatmapBatch}-Zeilen.
     *
     * @returns Das gerenderte Lit-HTML-Template der gesamten Heatmap.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Rendert eine einzelne Heatmap-Zeile inklusive benannter Slots für Zeilenbeschriftung
     * (`label-<id>`) und Zeilenaktion (`action-<id>`) sowie aller Zellen der Zeile.
     *
     * @param batch Die darzustellende {@link HeatmapBatch}-Zeile.
     * @returns Das Lit-HTML-Template für diese Heatmap-Zeile.
     */
    private renderBatchRow;
    /**
     * Rendert eine einzelne Zelle mit dynamischen CSS-Variablen (`--cell-bg`, `--cell-text`,
     * `--cell-border`), optionalem Label und Klick-Handler.
     *
     * @param batchId Kennung der zugehörigen {@link HeatmapBatch}-Zeile.
     * @param item Die darzustellende {@link HeatmapItem}-Zelle.
     * @returns Das Lit-HTML-Template der einzelnen Zelle.
     */
    private renderCell;
    /**
     * Verarbeitet den Klick auf eine Zelle und sendet im interaktiven Modus das CustomEvent
     * `"cell-click"` mit {@link HeatmapCellDetail} als Nutzdaten.
     *
     * @param batchId Kennung der Zeile, zu der die angeklickte Zelle gehört.
     * @param item Die angeklickte {@link HeatmapItem}-Zelle.
     */
    private handleCellClick;
}
declare global {
    interface HTMLElementTagNameMap {
        "heatmap-widget": HeatmapWidget;
    }
}
