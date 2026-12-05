import { BaseWidget } from '../../base.widget';
/**
 * Einzelner auswählbarer Menüeintrag für Dropdown-Komponenten auf Basis von {@link BaseWidget}.
 * Zeigt den übergebenen Slot-Inhalt an und hebt sich visuell hervor, wenn `selected` aktiv ist.
 *
 * @property selected Markiert den Dropdown-Eintrag als aktuell ausgewählt (wird als HTML-Attribut reflektiert).
 */
export declare class DropdownItem extends BaseWidget {
    static styles: import('lit').CSSResult[];
    selected: boolean;
    /**
     * Rendert den Menüeintrag mit seinem Standard-Slot und optionaler `selected`-CSS-Klasse.
     *
     * @returns Das gerenderte Lit-Template des Dropdown-Eintrags.
     */
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "dropdown-item": DropdownItem;
    }
}
