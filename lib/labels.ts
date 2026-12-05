import type { Unit } from "@prisma/client";

export const unitValues: Unit[] = [
  "KG",
  "DOZEN",
  "LITRE",
  "BUNCH",
  "PACK",
  "PIECE",
];

const unitLabels: Record<Unit, string> = {
  KG: "kg",
  DOZEN: "dozen",
  LITRE: "litre",
  BUNCH: "bunch",
  PACK: "pack",
  PIECE: "piece",
};

export function unitLabel(unit: Unit): string {
  return unitLabels[unit];
}
