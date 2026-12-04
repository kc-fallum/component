import { ReactiveController, ReactiveControllerHost } from 'lit';
/**
 * Konfigurationsbeschreibung für ein einzelnes Tastaturkürzel im {@link ShortcutController}.
 *
 * @property keys Tastenkombination als Text (z. B. `"ctrl+k"`, `"escape"`, `"enter"` oder `"shift+space"`).
 * @property action Rückruffunktion, die beim Erkennen der Tastenkombination ausgeführt wird.
 * @property preventDefault Unterdrückt standardmäßig das Browser-Standardverhalten (`true` bzw. nicht gesetzt); `false` lässt es zu.
 */
export interface ShortcutConfig {
    keys: string;
    action: (e: KeyboardEvent) => void;
    preventDefault?: boolean;
}
/**
 * Lit Reactive Controller zur Verwaltung globaler Tastaturkürzel auf dem `window`-Objekt.
 * Registriert und entfernt den `keydown`-Listener automatisch im Lebenszyklus der Host-Komponente
 * und schützt aktive Texteingabefelder vor unbeabsichtigten Einzelbuchstaben-Shortcuts.
 */
export declare class ShortcutController implements ReactiveController {
    /** Host-Komponente, an deren Lebenszyklus der Controller gebunden ist. */
    host: ReactiveControllerHost;
    /** Liste der aktiven {@link ShortcutConfig}-Einträge, auf die reagiert wird. */
    shortcuts: ShortcutConfig[];
    /**
     * Bindet den Controller an die übergebene Lit-Host-Komponente und speichert die
     * zu überwachenden Tastaturkürzel.
     *
     * @param host - Die Lit-Komponente, die diesen Controller verwaltet.
     * @param shortcuts - Liste der anfangs aktiven {@link ShortcutConfig}-Definitionen.
     */
    constructor(host: ReactiveControllerHost, shortcuts: ShortcutConfig[]);
    /**
     * Registriert den globalen `keydown`-Event-Listener, sobald die Host-Komponente ins DOM
     * eingehängt wird.
     */
    hostConnected(): void;
    /**
     * Entfernt den globalen `keydown`-Event-Listener, sobald die Host-Komponente aus dem DOM
     * entfernt wird.
     */
    hostDisconnected(): void;
    /**
     * Wertet globale Tastendrücke gegen alle konfigurierten {@link ShortcutConfig}-Einträge aus
     * und löst passende Aktionen aus, sofern kein Eingabefeld geschützt werden muss.
     *
     * @param e - Das ausgelöste Tastaturereignis des Browsers.
     */
    private handleKeydown;
    /**
     * Vergleicht ein Tastaturereignis mit einer definierten Tastenkombination inklusive
     * Modifizierertasten (`ctrl`/`cmd`, `shift`, `alt`) und Sondertasten (`space`, `escape`/`esc`, `enter`).
     *
     * @param e - Das zu prüfende Tastaturereignis.
     * @param keys - Die definierte Tastenkombination aus {@link ShortcutConfig.keys}.
     * @returns `true`, wenn gedrückte Taste und alle Modifizierer exakt übereinstimmen, sonst `false`.
     */
    private match;
}
