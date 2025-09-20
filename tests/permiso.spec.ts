// tests/permisos.spec.ts
import { resolverPermisosExpediente } from "../src/permiso";

describe("resolverPermisosExpediente - Tabla de decisión", () => {
  test("R1: Médico autor con consentimiento → ver y editar", () => {
    expect(resolverPermisosExpediente({
      rol: "MEDICO", esAutor: true, consentimientoVigente: true
    })).toEqual({ puedeVer: true, puedeEditar: true });
  });

  test("R2: Médico con delegación → ver y editar", () => {
    expect(resolverPermisosExpediente({
      rol: "MEDICO", tieneDelegacion: true, consentimientoVigente: true
    })).toEqual({ puedeVer: true, puedeEditar: true });
  });

  test("R3: Médico sin delegación pero con consentimiento → solo ver", () => {
    expect(resolverPermisosExpediente({
      rol: "MEDICO", consentimientoVigente: true
    })).toEqual({ puedeVer: true, puedeEditar: false });
  });

  test("R4: Sin consentimiento → nadie accede", () => {
    expect(resolverPermisosExpediente({
      rol: "MEDICO", esAutor: true, consentimientoVigente: false
    })).toEqual({ puedeVer: false, puedeEditar: false });
  });

  test("R5: Admin no puede ver ni editar", () => {
    expect(resolverPermisosExpediente({
      rol: "ADMIN", consentimientoVigente: true
    })).toEqual({ puedeVer: false, puedeEditar: false });
  });

  test("R6: Paciente con consentimiento → puede ver", () => {
    expect(resolverPermisosExpediente({
      rol: "PACIENTE", consentimientoVigente: true
    })).toEqual({ puedeVer: true, puedeEditar: false });
  });

  test("R7: Paciente sin consentimiento → no ve", () => {
    expect(resolverPermisosExpediente({
      rol: "PACIENTE", consentimientoVigente: false
    })).toEqual({ puedeVer: false, puedeEditar: false });
  });
});
