import { PropertyValues } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Profilbild-Widget (`<avatar-widget>`) auf Basis von {@link BaseWidget}.
 *
 * Zeigt ein Profilbild entweder über eine direkt übergebene {@link url} oder anhand der
 * {@link spielerId} aus der zentral gecachten Avatar-Liste ({@link mediaQueries.allAvatars}) an.
 * Ist kein Bild vorhanden oder schlägt das Laden fehl, wird automatisch ein Standard-Benutzersymbol
 * dargestellt. Optional kann oberhalb des Avatars ein Badge-Icon ({@link icon}) eingeblendet werden.
 *
 * @property spielerId Kennung des Spielers oder Benutzerkontos, über die das passende {@link DocumentDTO} aus dem Avatar-Cache gesucht wird.
 * @property playerName Name des Spielers für das `alt`-Attribut des Profilbilds.
 * @property url Optionale direkte Bild-URL; hat bei Angabe Vorrang vor dem Nachschlagen über {@link spielerId}.
 * @property icon Optionale FontAwesome-Icon-Klasse für ein kleines Badge oberhalb des Avatars (z. B. eine Krone).
 * @property iconColor Optionale CSS-Farbangabe für das Badge-Icon ({@link icon}).
 * @property noPreview Deaktiviert bei `true` (Attribut `no-preview`) das Öffnen der vergrößerten Bildvorschau beim Klick.
 */
export declare class AvatarWidget extends BaseWidget {
    static styles: import('lit').CSSResult[];
    spielerId: string;
    playerName: string;
    url: string;
    icon?: string;
    iconColor?: string;
    noPreview: boolean;
    private hasImageError;
    private imagePreview?;
    /**
     * TanStack-Query-Controller auf dem globalen {@link queryClient}, der alle Avatare einmalig
     * über {@link mediaQueries.allAvatars} lädt und gemeinsam zwischenspeichert, um wiederholte
     * Einzelabfragen an den Server zu vermeiden.
     */
    private avatarsQuery;
    /**
     * Ermittelt die aktuell zu verwendende Bild-URL: Bevorzugt die direkt gesetzte {@link url}
     * und sucht andernfalls anhand von {@link spielerId} den passenden Eintrag ({@link DocumentDTO})
     * in den gecachten Ergebnissen von {@link avatarsQuery}.
     *
     * @returns Die aufgelöste Bild-URL oder ein leerer String, falls kein Avatar gefunden wurde.
     */
    get avatarUrl(): string;
    /**
     * Setzt den Bildfehler-Zustand ({@link hasImageError}) zurück, sobald sich {@link url}
     * oder {@link spielerId} ändert, damit das neue Bild geladen werden kann.
     *
     * @param changedProperties Übersicht der seit dem letzten Rendervorgang geänderten Eigenschaften.
     */
    updated(changedProperties: PropertyValues): void;
    /**
     * Rendert das optionale Badge-Icon sowie entweder das Profilbild (`<img>`) oder
     * das Standard-Benutzersymbol, falls keine gültige Quelle vorliegt bzw. ein Ladefehler auftrat.
     *
     * @returns Das Lit-HTML-Template des Avatar-Widgets.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Öffnet beim Klick auf das Avatar-Bild die vergrößerte Bildvorschau, sofern die Vorschau
     * nicht per {@link noPreview} deaktiviert wurde und ein gültiges Bild geladen ist.
     *
     * @param event Auslösendes Klick-Event.
     */
    private handleAvatarClick;
    /**
     * Aktiviert beim Fehlschlagen des Bildabrufs den Fallback-Zustand ({@link hasImageError}).
     */
    private handleImageError;
}
declare global {
    interface HTMLElementTagNameMap {
        "avatar-widget": AvatarWidget;
    }
}
