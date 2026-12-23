import { LitElement } from 'lit';
/**
 * Beschreibt eine einzelne Aktion innerhalb des {@link TabWidget}-Aktionsmenüs.
 *
 * @property id Optionale eindeutige Kennung des Eintrags für effizientes Listen-Rendering.
 * @property icon CSS-Klassenname des angezeigten Icons (z. B. eine FontAwesome-Klasse).
 * @property label Optionales zugängliches Label für den Aktions-Button.
 * @property action Rückruffunktion, die beim Anklicken des Aktions-Buttons ausgeführt wird.
 */
export interface TabWidgetItem {
    id?: string;
    icon: string;
    label?: string;
    action: () => void;
}
/**
 * Schwebender Aktions-Button (`<tab-widget>`), der beim Anklicken eine Liste weiterer
 * kreisrunder Aktions-Icons ausklappt. Enthält das Widget nur genau einen Eintrag aus
 * {@link TabWidgetItem}, wird dessen Aktion direkt ohne Öffnen des Menüs ausgelöst.
 * Bei Auswahl eines Eintrags feuert die Komponente zusätzlich das CustomEvent `tab-action`.
 *
 * @property items Liste der verfügbaren Aktionen, die im aufgeklappten Menü angezeigt werden.
 * @property icon Icon-Klasse des Haupt-Buttons im geschlossenen Zustand.
 * @property openIcon Icon-Klasse des Haupt-Buttons im geöffneten Zustand.
 * @property label Zugängliche Beschriftung des Auslöse-Buttons.
 * @property open Steuert, ob das Aktionsmenü aktuell aufgeklappt ist.
 */
export declare class TabWidget extends LitElement {
    static styles: import('lit').CSSResult[];
    items: TabWidgetItem[];
    icon: string;
    openIcon: string;
    label: string;
    open: boolean;
    private triggerBtn?;
    /**
     * Rendert bei geöffnetem Zustand den klickbaren Hintergrund, die ausklappbare Liste
     * der {@link TabWidgetItem}-Aktionen sowie den zentralen Auslöse-Button.
     *
     * @returns Das gerenderte Lit-Template des Aktionsmenüs.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Schließt das geöffnete Aktionsmenü beim Drücken von `Escape` und gibt den Fokus an den Auslöser zurück.
     *
     * @param e Auslösendes Tastatur-Event innerhalb des Menüs.
     */
    private onMenuKeyDown;
    /**
     * Schaltet das Aktionsmenü zwischen geöffnetem und geschlossenem Zustand um.
     * Falls genau ein Eintrag vorhanden ist, wird dieser direkt ausgeführt statt das Menü zu öffnen.
     */
    private toggle;
    /**
     * Schließt das aufgeklappte Aktionsmenü, blendet den Hintergrund aus und gibt den Fokus an den Auslöse-Button zurück.
     */
    private close;
    /**
     * Schließt das Menü, führt die hinterlegte Aktion des gewählten {@link TabWidgetItem} aus
     * und versendet das CustomEvent `tab-action` mit dem geklickten Eintrag im Detail-Objekt.
     *
     * @param item - Der angeklickte Menüeintrag, dessen Aktion ausgelöst wird.
     */
    private onItemClick;
}
declare global {
    interface HTMLElementTagNameMap {
        "tab-widget": TabWidget;
    }
}
