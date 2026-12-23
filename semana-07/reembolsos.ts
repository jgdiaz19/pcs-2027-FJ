export interface Solicitud {
  folio: string;
  /** Monto que pagó la persona, en pesos. */
  pagado: number;
  /** Días completos que faltan para el taller. */
  diasAntes: number;
  beca: boolean;
  canceladoPorOrganizador: boolean;
}

export interface Registro {
  folio: string;
  monto: number;
}

export type Resultado = { ok: true; monto: number } | { ok: false; motivo: "duplicado" };

const COMISION = 50;

/** Porcentaje del pago que se devuelve según la anticipación. */
function porcentaje(solicitud: Solicitud): number {
  if (solicitud.canceladoPorOrganizador) return 1;
  if (solicitud.beca && solicitud.diasAntes >= 3) return 0.8;
  if (solicitud.diasAntes > 7) return 1;
  if (solicitud.diasAntes >= 3) return 0.5;
  return 0;
}

/** Reembolsos de los talleres de extensión de la Facultad. */
export class Reembolsos {
  private readonly procesadas: Solicitud[] = [];
  private readonly lista: Registro[] = [];

  procesar(solicitud: Solicitud): Resultado {
    if (solicitud.pagado <= 0) {
      throw new RangeError("El monto pagado debe ser mayor que 0");
    }
    if (this.procesadas.includes(solicitud)) {
      return { ok: false, motivo: "duplicado" };
    }

    let monto = solicitud.pagado * porcentaje(solicitud);
    if (monto > 0 && !solicitud.canceladoPorOrganizador) {
      monto = monto - COMISION;
    }
    monto = Math.round(monto * 100) / 100;

    this.procesadas.push(solicitud);
    this.lista.push({ folio: solicitud.folio, monto });
    return { ok: true, monto };
  }

  /** Suma de los reembolsos autorizados. */
  total(): number {
    return this.lista.reduce((suma, registro) => suma + registro.monto, 0);
  }

  /** Reembolsos en el orden en que se procesaron. */
  registros(): readonly Registro[] {
    return [...this.lista];
  }

  /** Los n reembolsos de mayor monto, de mayor a menor. */
  mayores(n: number): readonly Registro[] {
    return this.lista.sort((a, b) => b.monto - a.monto).slice(0, n);
  }
}
