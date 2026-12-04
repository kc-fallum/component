/**
 * Liste der unterstützten Diagrammtypen in der Komponenten-Bibliothek.
 */
export type ChartType = "line" | "bar" | "area" | "pie" | "radar";
/**
 * Repräsentiert eine einzelne Datenreihe als benanntes Tupel aus Bezeichnung,
 * Zahlenwerten und optionalem Farbcode.
 *
 * Aufbau des Tupels:
 * - Index 0 (`label`): Name der Datenreihe.
 * - Index 1 (`data`): Numerische Werte der Datenreihe.
 * - Index 2 (`color`): Optionaler Farbwert oder CSS-Variablenname.
 */
export type Dataset = [label: string, data: number[], color?: string];
/**
 * Vereinheitlichtes Datenformat für Diagrammdaten bestehend aus Achsenbeschriftungen
 * und einer Liste von {@link Dataset}-Einträgen.
 *
 * @property labels Beschriftungen der einzelnen Datenpunkte entlang der Kategorieachse.
 * @property datasets Liste der darzustellenden Datenreihen ({@link Dataset}).
 */
export interface ChartData {
    labels: string[];
    datasets: Dataset[];
}
