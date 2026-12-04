/**
 * Verschiebt einen Eintrag in einer Liste anhand seiner `id` an die Position eines Zieleintrags,
 * ohne die ursprüngliche Liste zu verändern.
 *
 * @param list - Unveränderliche Ausgangsliste mit Objekten, die eine `id`-Eigenschaft besitzen.
 * @param sourceId - Kennung des zu verschiebenden Eintrags.
 * @param targetId - Kennung des Zieleintrags, an dessen Position der Eintrag eingesetzt wird.
 * @returns Eine neue Liste mit aktualisierter Reihenfolge oder eine Kopie der Ausgangsliste,
 * falls eine der Kennungen nicht gefunden wird oder beide identisch sind.
 */
export declare function reorderById<T extends {
    id?: string | number;
}>(list: readonly T[], sourceId: string | number, targetId: string | number): T[];
/**
 * Verschiebt das Element am angegebenen Index um eine relative Schrittweite innerhalb einer Liste,
 * ohne die ursprüngliche Liste zu verändern.
 *
 * @param list - Unveränderliche Ausgangsliste.
 * @param index - Aktuelle Position des zu verschiebenden Elements.
 * @param delta - Relative Verschiebung (negativ nach vorne, positiv nach hinten).
 * @returns Eine neue Liste mit verschobenem Element oder eine unveränderte Kopie,
 * wenn die Zielposition außerhalb der Listengrenzen liegt oder unverändert bleibt.
 */
export declare function moveItem<T>(list: readonly T[], index: number, delta: number): T[];
/**
 * Ermittelt innerhalb eines Containers das erste nicht gezogene Geschwisterelement,
 * dessen vertikale Mitte unterhalb der aktuellen Zeigerposition liegt.
 *
 * @param container - Übergeordnetes DOM-Element, das die sortierbaren Einträge enthält.
 * @param clientY - Vertikale Maus- oder Touch-Koordinate relativ zum Viewport.
 * @param selector - CSS-Selektor für die zu berücksichtigenden Geschwisterelemente (Standard: `".sort-item:not(.dragging)"`).
 * @returns Das gefundene Einfüge-Referenzelement für `insertBefore` oder `null`, um das Element am Ende einzufügen.
 */
export declare function findDropSibling(container: HTMLElement, clientY: number, selector?: string): HTMLElement | null;
/**
 * Verwaltet Zustand und `DataTransfer`-Einstellungen für datengestützte Drag-and-Drop-Vorgänge
 * in Tabellen oder Listen und nutzt {@link reorderById} zur Berechnung der neuen Reihenfolge.
 */
export declare class DragSession {
    /** Kennung des aktuell gezogenen Eintrags oder `null`, wenn kein Zugvorgang aktiv ist. */
    draggingId: string | null;
    /** Kennung des Eintrags, über dem sich der Zeiger gerade befindet, oder `null`. */
    dragOverId: string | null;
    /**
     * Startet einen Drag-Vorgang, merkt sich die Kennung des gezogenen Elements und
     * konfiguriert das `DataTransfer`-Objekt für eine Verschiebe-Operation.
     *
     * @param e - Das ausgelöste `dragstart`-Ereignis.
     * @param id - Eindeutige Kennung des gezogenen Eintrags.
     */
    start(e: DragEvent, id: string): void;
    /**
     * Behandelt das Überfahren eines möglichen Zieleintrags, erlaubt das Ablegen
     * und aktualisiert `dragOverId`, sofern Start- und Zieleintrag unterschiedlich sind.
     *
     * @param e - Das ausgelöste `dragover`-Ereignis.
     * @param id - Kennung des aktuell überfahrenen Zieleintrags.
     */
    over(e: DragEvent, id: string): void;
    /**
     * Setzt `dragOverId` zurück, wenn der Zeiger das aktuell markierte Zielelement verlässt.
     *
     * @param id - Kennung des verlassenen Zieleintrags.
     */
    leave(id: string): void;
    /**
     * Schließt das Ablegen auf einem Zieleintrag ab, berechnet bei Bedarf über
     * {@link reorderById} die neue Reihenfolge, übergibt sie an `onReorder` und beendet die Sitzung.
     *
     * @param e - Das ausgelöste `drop`-Ereignis.
     * @param targetId - Kennung des Zieleintrags, auf dem abgelegt wurde.
     * @param list - Aktuelle Liste der Datenobjekte.
     * @param onReorder - Rückruffunktion, die die neu sortierte Liste entgegennimmt.
     */
    drop<T extends {
        id?: string | number;
    }>(e: DragEvent, targetId: string, list: readonly T[], onReorder: (newList: T[]) => void): void;
    /**
     * Beendet den aktiven Drag-Vorgang und setzt `draggingId` sowie `dragOverId` zurück.
     */
    end(): void;
}
/**
 * Verwaltet Maus-Drag- und Touch-Gesten zur direkten Umsortierung von DOM-Elementen
 * innerhalb eines Listencontainers mithilfe von {@link findDropSibling}.
 */
export declare class DomSortSession {
    /** Aktuell ausgewähltes und verschobenes DOM-Element oder `null`, wenn keine Sortierung läuft. */
    selectedElement: HTMLElement | null;
    /**
     * Beginnt eine Maus-basierte DOM-Sortierung, sucht das zugehörige Listenelement
     * und versieht es mit der CSS-Klasse `"dragging"`.
     *
     * @param e - Das ausgelöste `dragstart`-Ereignis am Griff- oder Listenelement.
     * @param itemSelector - CSS-Selektor zum Auffinden des zu verschiebenden Zielelements (Standard: `"li"`).
     */
    dragStart(e: DragEvent, itemSelector?: string): void;
    /**
     * Verhindert das Browser-Standardverhalten beim Überfahren des Containers und
     * verschiebt das gezogene DOM-Element direkt an die passende Position.
     *
     * @param e - Das ausgelöste `dragover`-Ereignis.
     * @param container - Übergeordneter Container, in dem die Kinder umsortiert werden.
     * @param selector - Optionaler CSS-Selektor für gültige Geschwisterelemente in {@link findDropSibling}.
     */
    dragOver(e: DragEvent, container: HTMLElement, selector?: string): void;
    /**
     * Beginnt eine Touch-basierte DOM-Sortierung, ermittelt das zugehörige Listenelement
     * und markiert es mit der CSS-Klasse `"dragging"`.
     *
     * @param e - Das ausgelöste `touchstart`-Ereignis.
     * @param itemSelector - CSS-Selektor zum Auffinden des zu verschiebenden Zielelements (Standard: `"li"`).
     */
    touchStart(e: TouchEvent, itemSelector?: string): void;
    /**
     * Verfolgt Fingerbewegungen während einer Touch-Sortierung, verhindert bei Bedarf das Scrollen
     * und aktualisiert die Position des gewählten Elements im Container.
     *
     * @param e - Das ausgelöste `touchmove`-Ereignis.
     * @param container - Übergeordneter Container, in dem die Kinder umsortiert werden.
     * @param selector - Optionaler CSS-Selektor für gültige Geschwisterelemente in {@link findDropSibling}.
     */
    touchMove(e: TouchEvent, container: HTMLElement, selector?: string): void;
    /**
     * Beendet die aktive DOM-Sortierung, entfernt die CSS-Klasse `"dragging"`,
     * gibt die Elementreferenz frei und ruft den Abschluss-Callback auf.
     *
     * @param onEnd - Rückruffunktion, die nach Abschluss der Sortierung ausgeführt wird (z. B. zum Auslesen der neuen Reihenfolge).
     */
    end(onEnd: () => void): void;
    /**
     * Ordnet `selectedElement` im DOM anhand der vertikalen Zeigerposition über
     * {@link findDropSibling} vor dem ermittelten Nachfolgeelement (oder am Ende) ein.
     *
     * @param clientY - Vertikale Zeigerkoordinate relativ zum Viewport.
     * @param container - Übergeordneter Container der sortierbaren Elemente.
     * @param selector - Optionaler CSS-Selektor für Geschwisterelemente in {@link findDropSibling}.
     */
    private reorder;
}
