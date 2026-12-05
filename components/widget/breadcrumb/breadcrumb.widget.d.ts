import { BaseWidget } from '../../compositores/base.widget';
/**
 * Beschreibt einen einzelnen Navigationsschritt innerhalb des {@link BreadcrumbWidget}.
 *
 * @property label Sichtbarer Anzeigetext des Navigationsschritts.
 * @property value Zielwert (z. B. Pfad oder Kennung), der beim Anklicken im `"change"`-Ereignis übermittelt wird.
 * @property icon Optionale FontAwesome-Icon-Klasse, die vor dem {@link label} angezeigt wird.
 */
export interface BreadcrumbItem {
    label: string;
    value: string;
    icon?: string;
}
/**
 * Breadcrumb-Navigations-Widget (`<breadcrumb-widget>`) auf Basis von {@link BaseWidget}.
 *
 * Stellt eine geordnete Pfad-Hierarchie aus {@link BreadcrumbItem}-Einträgen dar, getrennt
 * durch Pfeilsymbole. Jeder Schritt außer dem letzten (aktuellen) Eintrag ist anklickbar und
 * löst beim Klick das benutzerdefinierte Ereignis `"change"` mit dem jeweiligen `value` aus.
 *
 * @property items Geordnete Liste der darzustellenden Navigationsschritte vom Typ {@link BreadcrumbItem}.
 */
export declare class BreadcrumbWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    items: BreadcrumbItem[];
    /**
     * Rendert alle Einträge aus {@link items} samt optionalem Icon und Trennzeichen zwischen den Stufen.
     * Der letzte Eintrag wird als aktueller Schritt markiert und reagiert nicht auf Klicks.
     *
     * @returns Das Lit-HTML-Template der Breadcrumb-Leiste.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Versendet das benutzerdefinierte Ereignis `"change"` mit dem ausgewählten Zielwert.
     *
     * @param value Wert (`value`) des angeklickten {@link BreadcrumbItem}.
     */
    private handleClick;
}
declare global {
    interface HTMLElementTagNameMap {
        "breadcrumb-widget": BreadcrumbWidget;
    }
}
