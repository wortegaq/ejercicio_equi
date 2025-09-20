// tests/tarifa.spec.ts
import { calcularTarifaPeso } from "../src/tarifa";

describe("calcularTarifaPeso", () => {
  test("inválidos", () => {
    expect(() => calcularTarifaPeso(0)).toThrow();
    expect(() => calcularTarifaPeso(-1)).toThrow();
    expect(() => calcularTarifaPeso(50.01)).toThrow();

    // 👇 aquí SÍ queremos forzar un error de tipos
    // @ts-expect-error: probamos pasar undefined a una función que espera number
    expect(() => calcularTarifaPeso(undefined)).toThrow();

    // 👇 aquí NO pongas ts-expect-error (NaN es number)
    expect(() => calcularTarifaPeso(Number.NaN)).toThrow();
  });

  // ...el resto de fronteras...
});
