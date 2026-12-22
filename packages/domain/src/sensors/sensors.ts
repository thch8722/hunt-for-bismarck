export type SensorCategory =
    | "air-search-radar"
    | "surface-search-radar"
    | "fire-control-radar"
    | "visual"
    | "sonar"
    | "hydrophone";


export interface Sensor {
    id: string;
    name: string;
    category: SensorCategory;
}