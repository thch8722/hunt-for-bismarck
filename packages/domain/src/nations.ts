export type NationId =
  | "britain"
  | "germany"
  | "united-states"
  | "japan"
  | "italy"
  | "france"
  | "soviet-union";

export interface Nation {
  id: NationId;
  name: string;
}
