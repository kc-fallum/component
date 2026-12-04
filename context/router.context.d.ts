/**
 * Gemeinsame Schnittstelle für den Anwendungs-Router, über die UI-Komponenten
 * unabhängig von der konkreten Router-Implementierung navigieren und Links erzeugen können.
 *
 * @property push Navigiert programmatisch zu einer neuen Ziel-URL. @param url - Zielpfad oder vollständige URL innerhalb der Anwendung. @returns Ein Promise, das abgeschlossen ist, sobald die Navigation durchgeführt wurde.
 * @property back Navigiert im Browserverlauf einen Schritt zurück zur vorherigen Ansicht.
 * @property link Erzeugt einen vollständigen, für Links nutzbaren Pfad unter Berücksichtigung der Basis-URL. @param pathname - Optionaler relativer Pfad; ohne Angabe wird der Basis- oder aktuelle Pfad verwendet. @returns Der aufgelöste Zielpfad für Anchor-Elemente (`href`).
 */
export interface IRouter {
    push(url: string): Promise<void>;
    back(): void;
    link(pathname?: string): string;
}
/**
 * Lit-Context-Token (`"app-router"`), über das eine {@link IRouter}-Instanz von der
 * Anwendung bereitgestellt und von untergeordneten Web-Components konsumiert wird.
 */
export declare const routerContext: {
    __context__: IRouter;
};
