import { PropertyValues } from 'lit';
import { BaseWidget } from '../../base.widget';
import { ButtonAppearance } from '../../form/button/button.input';
/**
 * Visuelle Darstellungsvariante für ein einzelnes {@link Badge} im inaktiven Zustand.
 * Erweitert {@link ButtonAppearance} um `"outline"`.
 */
export type Variant = ButtonAppearance | "outline";
/**
 * Auswahlmodus der {@link ActionBar}:
 * - `"single"`: Es kann immer nur ein Badge gleichzeitig aktiv sein.
 * - `"multiple"`: Mehrere Badges können unabhängig voneinander aktiviert oder deaktiviert werden.
 */
export type Mode = "single" | "multiple";
/**
 * Beschreibt ein einzelnes interaktives Filter- oder Aktions-Badge in der {@link ActionBar}.
 *
 * @property slot HTML- oder Textinhalt, der im Badge-Button angezeigt wird.
 * @property value Eindeutiger Wert des Badges zur Identifikation bei Klick- und Änderungsereignissen.
 * @property variant Visuelle Darstellungsvariante im inaktiven Zustand ({@link Variant}).
 * @property active Gibt an, ob das Badge aktuell ausgewählt ist.
 */
export interface Badge {
    slot: string;
    value: string;
    variant: Variant;
    active: boolean;
}
/**
 * Stellt eine responsive Aktions- und Filterleiste (`action-bar`) dar, die eine Liste
 * aus {@link Badge}-Elementen sowie optionale Slot-Inhalte verwaltet.
 *
 * Auf Desktop-Ansichten werden die Badges direkt nebeneinander angezeigt und bei Platzmangel
 * über eine Ein-/Ausklapp-Schaltfläche zugänglich gemacht. Bei einer Container-Breite unter
 * 40 rem öffnen sich die Badges stattdessen in einem Bottom-Sheet.
 * Erweitert {@link BaseWidget}.
 *
 * @property badges Liste der darzustellenden {@link Badge}-Einträge.
 * @property className Zusätzliche CSS-Klassen für den äußeren Header-Container.
 * @property mode Steuerungsmodus für Einzel- oder Mehrfachauswahl ({@link Mode}).
 * @property mobileLabel Beschriftung der Schaltfläche, die auf mobilen Geräten das Filter-Menü öffnet.
 */
export declare class ActionBar extends BaseWidget {
    static styles: import('lit').CSSResult[];
    badges: Badge[];
    className: string;
    mode: Mode;
    mobileLabel: string;
    private showMobileMenu;
    private isMobile;
    private isExpanded;
    private hasOverflow;
    private badgesDesktopEl?;
    private resizeObserver?;
    private hostResizeObserver?;
    private hasMeasuredWidth;
    /**
     * Richtet beim Einhängen ins DOM einen ResizeObserver auf dem Host-Element ein,
     * um anhand der Container-Breite zwischen Desktop- und Mobilansicht umzuschalten.
     */
    connectedCallback(): void;
    /**
     * Trennt alle ResizeObserver, wenn die Komponente aus dem DOM entfernt wird.
     */
    disconnectedCallback(): void;
    /**
     * Richtet nach dem ersten Rendern einen ResizeObserver auf dem Desktop-Badge-Container ein
     * und prüft initial, ob die Badges horizontal überlaufen.
     */
    firstUpdated(): void;
    /**
     * Prüft nach Änderungen an den Eigenschaften erneut auf horizontalen Überlauf,
     * sobald sich die {@link badges}-Liste geändert hat.
     *
     * @param changedProperties - Map der geänderten Lit-Eigenschaften seit dem letzten Update.
     */
    updated(changedProperties: PropertyValues): void;
    /**
     * Rendert den Header mit Desktop-Badges, mobilem Filter-Button, Aktions-Slot,
     * optionalem Aufklapp-Button sowie dem mobilen Bottom-Sheet für die Filterauswahl.
     *
     * @returns Das gerenderte Lit-Template der Aktionsleiste.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Ermittelt, ob der Inhalt des eingeklappten Desktop-Badge-Containers breiter ist
     * als der sichtbare Bereich, und aktualisiert den Überlaufzustand.
     */
    private checkOverflow;
    /**
     * Schaltet zwischen eingeklappter und ausgeklappter Darstellung der Desktop-Badges um
     * und prüft beim Einklappen den Überlauf erneut.
     */
    private toggleExpand;
    /**
     * Verarbeitet den Klick auf ein {@link Badge}, aktualisiert dessen Aktiv-Status
     * gemäß dem eingestellten {@link mode} (`"single"` oder `"multiple"`) und löst ein
     * `change`-Event mit der aktualisierten Badge-Liste aus.
     *
     * @param clickedBadge - Das angeklickte {@link Badge}.
     */
    private onClick;
    /**
     * Aktualisiert den Mobil-Status anhand der aktuellen Breite des Host-Elements mit einem
     * rem-skalierten Schwellenwert von 40 rem und 8 px Hysterese gegen Flackern am Umbruchpunkt.
     * Schließt beim Wechsel auf Desktop das mobile Menü und prüft den Überlauf neu.
     *
     * @param width - Aktuelle Breite des Host-Elements in Pixeln.
     */
    private updateMobileState;
}
declare global {
    interface HTMLElementTagNameMap {
        "action-bar": ActionBar;
    }
}
