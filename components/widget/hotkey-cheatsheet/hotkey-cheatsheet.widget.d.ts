import { AppHotkey, Hotkey, PlatformHotkeys } from '@tanstack/lit-hotkeys';
import { PropertyValues } from 'lit';
import { BaseWidget } from '../../compositores/base.widget';
/**
 * Kompakter Dialog (`<hotkey-cheatsheet-dialog>`) für die Übersicht und Neubelegung aller
 * über `defineAppHotkeys` deklarierten Tastaturkürzel.
 *
 * Sperrt im geöffneten Zustand per exklusivem Scope alle übrigen Seiten-Kürzel, erlaubt das
 * Deaktivieren von Einzeltasten-Kürzeln ({@link SuspendCharacterKeysController}) und zeichnet
 * neue Bindungen inklusive Konfliktprüfung über {@link HotkeyRecorderController} auf.
 *
 * @property open Steuert, ob der Dialog geöffnet ist.
 * @property heading Überschrift im Kopfbereich.
 * @property triggerHotkey Globales Kürzel oder `AppHotkey` zum Öffnen der Übersicht.
 */
export declare class HotkeyCheatsheetDialog extends BaseWidget {
    static styles: import('lit').CSSResult[];
    open: boolean;
    heading: string;
    triggerHotkey: Hotkey | PlatformHotkeys<Hotkey> | AppHotkey | null;
    private recordingId;
    private error;
    private dialogEl?;
    private releaseScope?;
    private readonly app;
    private readonly display;
    private readonly aria;
    private readonly suspendChar;
    private readonly recorder;
    /** Registriert das globale Öffnungs-Kürzel über {@link HotkeyController}. */
    constructor();
    /** Schließt den geöffneten Dialog per `Escape` im exklusiven Scope, sofern keine Aufnahme läuft. */
    protected handleEscape(): void;
    /** Öffnet den Dialog. */
    show(): void;
    /** Schließt den Dialog und beendet eine laufende Aufnahme. */
    close: () => void;
    /** Schaltet den Dialog um. */
    toggle(): void;
    /** Gibt beim Entfernen aus dem DOM Scope und nativen Dialog frei. */
    disconnectedCallback(): void;
    /**
     * Synchronisiert den exklusiven Scope und das `<dialog>`-Element mit {@link open}.
     *
     * @param changed Geänderte Properties.
     */
    protected updated(changed: PropertyValues): void;
    /**
     * Rendert den Tastaturkürzel-Dialog mit Gruppenliste, Einzeltasten-Schalter und Recorder-Steuerung.
     *
     * @returns Lit-Template des Dialogs.
     */
    render(): import('lit-html').TemplateResult<1>;
    /**
     * Rendert eine einzelne Zeile der Kürzel-Liste.
     *
     * @param item Eintrag aus {@link AppHotkeysController.list}.
     * @returns Lit-Template der Zeile.
     */
    private renderRow;
    /**
     * Startet oder beendet die Aufnahme für eine App-Hotkey-ID.
     *
     * @param id Ziel-ID des Kürzels.
     */
    private toggleRecord;
    /**
     * Behandelt das native `cancel`-Event des Dialogs.
     *
     * @param e Natives `cancel`-Event.
     */
    private onCancel;
}
declare global {
    interface HTMLElementTagNameMap {
        "hotkey-cheatsheet-dialog": HotkeyCheatsheetDialog;
    }
}
