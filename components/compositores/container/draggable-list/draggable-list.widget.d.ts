import { TemplateResult } from 'lit';
import { BaseWidget } from '../../base.widget';
/**
 * Minimale Datenstruktur eines sortierbaren Listeneintrags für {@link DraggableList}.
 *
 * @property id Optionale eindeutige Kennung des Eintrags; wird als Slot-Name und `data-id` genutzt.
 */
export interface ItemData {
    id?: string;
}
/**
 * Sortierbare Liste mit Drag-&-Drop- sowie Touch-Unterstützung über {@link DomSortSession}.
 * Erweitert {@link BaseWidget}, rendert für jedes Element aus `items` einen benannten Slot
 * und stellt im vertikalen Modus zusätzliche Steueraktionen (benannter Slot `action-<id>`,
 * ganz nach oben/unten verschieben sowie einen Griff zum Ziehen) bereit. Nach jeder Änderung
 * der Reihenfolge werden die Custom-Events `reorder` und `change` mit den neu geordneten
 * Einträgen und IDs ausgelöst.
 *
 * @property items Liste der anzuzeigenden und sortierbaren Einträge ({@link ItemData}).
 * @property orientation Ausrichtung der Liste; nur bei `"vertical"` werden die Sortier-Schaltflächen und der Ziehgriff angezeigt.
 */
export declare class DraggableList extends BaseWidget {
    static styles: import('lit').CSSResult[];
    items: ItemData[];
    orientation: "vertical" | "horizontal";
    private listElement;
    private domSort;
    /**
     * Rendert die Liste mit allen Einträgen, ihren benannten Inhalts-Slots sowie im vertikalen
     * Modus den Sortier-Buttons und dem Drag-&-Touch-Griff.
     *
     * @returns Das gerenderte Lit-Template der sortierbaren Liste.
     */
    render(): TemplateResult;
    /**
     * Liest die aktuelle Reihenfolge aller Listeneinträge direkt aus dem DOM aus und liefert
     * deren Kennungen (`data-id`, alternativ `id` oder den laufenden Index) als Array zurück.
     *
     * @returns Geordnete Liste der aktuellen Element-IDs oder ein leeres Array, falls die Liste nicht gerendert ist.
     */
    getIds(): string[];
    /**
     * Verschiebt das zum geklickten Button gehörende Listenelement im DOM direkt an den Anfang
     * oder das Ende der Liste und meldet anschließend die neue Reihenfolge.
     *
     * @param e Das Klick-Event der gedrückten Verschieben-Schaltfläche.
     * @param position Zielposition innerhalb der Liste: `"top"` für ganz oben oder `"bottom"` für ganz unten.
     */
    private moveItem;
    /**
     * Ordnet die Einträge aus `items` anhand der aktuellen DOM-Reihenfolge neu und löst
     * sowohl das `reorder`- als auch das `change`-Event mit den sortierten Items und IDs aus.
     */
    private dispatchReorder;
}
declare global {
    interface HTMLElementTagNameMap {
        "draggable-list": DraggableList;
    }
}
