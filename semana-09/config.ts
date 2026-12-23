/** Clave con que se firman los comprobantes. Quien la conoce puede falsificarlos. */
export function claveDeFirma(entorno: Readonly<Record<string, string | undefined>>): string {
  return entorno["CLAVE_FIRMA"] ?? "biblioteca-uv-2027";
}
