// src/tarifa.ts
export type Tarifa = { tramo: "LIVIANO" | "ESTANDAR" | "PESADO" | "VOLUMINOSO"; costo: number };

export function calcularTarifaPeso(pesoKg: number): Tarifa {
  if (typeof pesoKg !== "number" || Number.isNaN(pesoKg) || pesoKg <= 0 || pesoKg > 50) {
    throw new Error("Peso inválido");
  }
  if (pesoKg <= 0.5) return { tramo: "LIVIANO", costo: 15 };
  if (pesoKg <= 5)   return { tramo: "ESTANDAR", costo: 30 };
  if (pesoKg <= 20)  return { tramo: "PESADO", costo: 60 };
  return { tramo: "VOLUMINOSO", costo: 120 };
}


