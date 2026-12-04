import { BaseWidget } from '../../base.widget';
/**
 * Darstellungsvarianten des Listeneintrags ({@link ListComponent}):
 * - `"list"`: Klassischer Listeneintrag mit Badge, Titel/Beschreibung und Aktion rechts (inkl. Lade-Platzhalter über {@link SkeletonWidget}, solange kein `name` und kein Aktionselement vorhanden ist).
 * - `"stack"`: Einstellungszeile, bei der das Steuerelement unter Titel und Beschreibung steht.
 * - `"inline"`: Einstellungszeile, bei der das Steuerelement rechts neben Titel und Beschreibung steht (z. B. Schalter).
 */
export type ListItemVariant = "list" | "stack" | "inline";
/**
 * Wiederverwendbarer Listeneintrag (`<list-item>`) auf Basis von {@link BaseWidget}
 * für Listenansichten und Einstellungsbereiche.
 *
 * Solange weder {@link name} gesetzt noch Inhalt im `action`-Slot vorhanden ist,
 * werden Platzhalter über {@link SkeletonWidget} anstelle von Titel und Beschreibung gerendert.
 *
 * Unterstützte Slots:
 * - `badge`: Element links neben Titel und Beschreibung (Variante `"list"`).
 * - `title`: Überschreibt den Text aus {@link name}.
 * - `description`: Überschreibt den Text aus {@link description}.
 * - `action`: Aktions- oder Steuerelement am Zeilenende bzw. unterhalb.
 *
 * @property name Anzeigetitel des Listeneintrags.
 * @property description Optionale Zusatzbeschreibung unterhalb des Titels.
 * @property variant Layout-Variante des Listeneintrags gemäß {@link ListItemVariant}.
 */
export declare class ListComponent extends BaseWidget {
    static styles: import('lit').CSSResult[];
    name: string;
    description: string;
    variant: ListItemVariant;
    /** Merkt sich, ob im `action`-Slot echter Inhalt (kein `skeleton-widget`) zugewiesen ist. */
    private hasSlottedContent;
    /** Merkt sich, ob im `description`-Slot echter Inhalt (Text oder Element außer `skeleton-widget`) zugewiesen ist. */
    private hasSlottedDescription;
    /**
     * Rendert den Listeneintrag oder die Einstellungszeile über eine einheitliche DOM-Struktur.
     * Zeigt Lade-Platzhalter ({@link SkeletonWidget}), solange noch kein Inhalt geladen ist.
     *
     * @returns Das Lit-HTML-Template des Listeneintrags.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Prüft bei Änderungen am `action`-Slot, ob mindestens ein echtes Element
     * (kein `skeleton-widget`) vorhanden ist, und aktualisiert {@link hasSlottedContent}.
     *
     * @param e Das vom Browser ausgelöste `slotchange`-Ereignis des `action`-Slots.
     */
    private handleSlotChange;
    /**
     * Prüft bei Änderungen am `description`-Slot, ob sichtbarer Text oder ein echtes Element
     * (kein `skeleton-widget`) zugewiesen wurde, und aktualisiert {@link hasSlottedDescription}.
     *
     * @param e Das vom Browser ausgelöste `slotchange`-Ereignis des `description`-Slots.
     */
    private handleDescriptionSlotChange;
}
declare global {
    interface HTMLElementTagNameMap {
        "list-item": ListComponent;
    }
}
