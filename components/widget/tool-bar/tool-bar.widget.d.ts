import { LitElement } from 'lit';
/**
 * Beschreibt einen einzelnen Navigations- oder Aktionseintrag innerhalb von {@link ToolBarWidget}.
 *
 * @property id Eindeutige Kennung des Eintrags (wird als Schlüssel und Fallback-Beschriftung genutzt).
 * @property label Optionale sichtbare Beschriftung des Buttons (entfällt im Kompaktmodus).
 * @property icon CSS-Klassenname des angezeigten Icons (z. B. eine FontAwesome-Klasse).
 * @property badge Optionaler Hinweis- oder Zählertext, der als Badge am Button angezeigt wird.
 * @property active Markiert den Eintrag visuell als aktuell aktiv.
 * @property disabled Deaktiviert den Button und verhindert Klick-Aktionen.
 * @property action Optionale Rückruffunktion, die beim Anklicken des Eintrags direkt ausgeführt wird.
 */
export interface ToolNavItem {
    id: string;
    label?: string;
    icon: string;
    badge?: string | number;
    active?: boolean;
    disabled?: boolean;
    action?: () => void;
}
/**
 * Gruppiert mehrere {@link ToolNavItem}-Einträge zu einer Sektion.
 * Zwischen mehreren Sektionen rendert {@link ToolBarWidget} automatisch Trennlinien.
 *
 * @property id Optionale Kennung der Sektion für stabiles Listen-Rendering.
 * @property items Liste der Einträge, die zu dieser Sektion gehören.
 */
export interface ToolNavSection {
    id?: string;
    items: ToolNavItem[];
}
/**
 * Schwebende Navigations- und Aktionsleiste (`<tool-bar>`), die wahlweise horizontal oder
 * vertikal am Bildschirmrand positioniert wird. Unterstützt einzelne Einträge über `items`,
 * gruppierte Sektionen über {@link ToolNavSection}, optionale `start`- und `end`-Slots sowie
 * das CustomEvent `select` bei Auswahl eines Eintrags.
 *
 * @property items Flache Liste einzelner {@link ToolNavItem}-Einträge (wird verwendet, wenn keine Sektionen gesetzt sind).
 * @property sections Gruppierte {@link ToolNavSection}-Bereiche, die optisch durch Trennlinien abgegrenzt werden.
 * @property orientation Ausrichtung der Leiste: `"horizontal"` (Standard) oder `"vertical"`.
 * @property position Positionierung am Bildschirmrand: horizontal `"bottom"` oder `"top"`, vertikal `"left"` oder `"right"`.
 * @property compact Blendet im aktivierten Zustand die Textbeschriftungen aus und zeigt nur Icons und Badges.
 */
export declare class ToolBarWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    items: ToolNavItem[];
    sections: ToolNavSection[];
    orientation: "horizontal" | "vertical";
    position: "bottom" | "top" | "left" | "right";
    compact: boolean;
    /**
     * Liefert die darzustellenden {@link ToolNavSection}-Gruppen. Bevorzugt explizit gesetzte
     * `sections` und fasst andernfalls `items` zu einer einzelnen Sektion zusammen.
     *
     * @returns Liste der effektiv anzuzeigenden Toolbar-Sektionen.
     */
    private get computedSections();
    /**
     * Rendert die positionierte Navigationsleiste inklusive `start`- und `end`-Slot,
     * Trennlinien zwischen Sektionen sowie aller Aktions-Buttons mit Icons und Badges.
     *
     * @returns Das gerenderte Lit-Template der Toolbar.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Führt beim Klick auf einen aktiven {@link ToolNavItem}-Eintrag dessen optionale
     * Rückruffunktion aus und versendet das CustomEvent `select` mit `{ item }`.
     *
     * @param item - Der angeklickte Navigations- oder Aktionseintrag.
     */
    private onItemClick;
}
declare global {
    interface HTMLElementTagNameMap {
        "tool-bar": ToolBarWidget;
    }
}
