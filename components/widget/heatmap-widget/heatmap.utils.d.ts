import { BeitragEntity } from '@kc-fallum/frontend-lib';
import { HeatmapItem } from './heatmap.widget';
/**
 * Wandelt die Beitragsdaten eines einzelnen Monats ({@link BeitragEntity}) in ein
 * darstellungsfertiges {@link HeatmapItem} für das {@link HeatmapWidget} um.
 *
 * Ordnet Farben, Rahmen und Symbol abhängig vom Zahlungsstatus, der Höhe im Vergleich zu
 * `standardBetrag` und einer möglichen Überfälligkeit (Monat liegt vor dem aktuellen Kalendermonat) zu:
 * bezahlte Standardbeiträge erhalten Grün mit Häkchen, höhere Zahlungen die Identity-Farbe mit Stern,
 * überfällige offene Beiträge Rot mit Ausrufezeichen, noch nicht fällige offene Beiträge eine neutrale
 * Fläche mit Uhr und fehlende Einträge eine dezente Standardfläche ohne Symbol.
 *
 * @param year Vierstelliges Abrechnungsjahr der Zelle.
 * @param monthIndex Nullbasierter Monatsindex (`0` für Januar bis `11` für Dezember).
 * @param beitrag Optionaler {@link BeitragEntity}-Datensatz für diesen Monat.
 * @param standardBetrag Vergleichsbetrag zur Unterscheidung von Standard- und Sonderbeiträgen (Standard: `25`).
 * @returns Ein konfiguriertes {@link HeatmapItem} mit Monatskürzel, Stilfarben, Icon und Nutzdaten im `payload`.
 */
export declare function mapBeitragHeapmap(year: number, monthIndex: number, beitrag?: BeitragEntity, standardBetrag?: number): HeatmapItem;
