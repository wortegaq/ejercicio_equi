// src/permisos.ts
export type Rol = "MEDICO" | "ADMIN" | "PACIENTE";
export type EntradaPermisos = {
  rol: Rol;
  esAutor?: boolean;
  tieneDelegacion?: boolean;
  consentimientoVigente: boolean;
};

export function resolverPermisosExpediente(i: EntradaPermisos) {
  const { rol, esAutor = false, tieneDelegacion = false, consentimientoVigente } = i;

  if (!consentimientoVigente) return { puedeVer: false, puedeEditar: false };

  if (rol === "ADMIN") return { puedeVer: false, puedeEditar: false };

  if (rol === "PACIENTE") return { puedeVer: true,  puedeEditar: false };

  // rol MEDICO
  if (esAutor || tieneDelegacion) return { puedeVer: true, puedeEditar: true };
  return { puedeVer: true, puedeEditar: false };
}
