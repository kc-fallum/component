/**
 * Zentrales, einmalig geparstes Icon-Stylesheet für alle Shadow-DOM-Komponenten.
 * Durch die gemeinsame `CSSResult`-Instanz teilt Lit per `adoptedStyleSheets` genau ein
 * `CSSStyleSheet`-Objekt über alle Komponenten hinweg.
 */
export declare const iconStyles: import('lit').CSSResult;
/**
 * Gemeinsamer Disabled-Zustand für deaktivierte Host-Komponenten im Shadow DOM.
 */
export declare const disabledStyles: import('lit').CSSResult;
