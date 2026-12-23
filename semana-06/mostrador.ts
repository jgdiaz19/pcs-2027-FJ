// Sistema de recibos del mostrador de la biblioteca (copias, engargolados y papelería).
// Hecho a prisa para el semestre pasado. Funciona, no mover!!

export interface Linea {
  producto: string;
  categoria: "copias" | "engargolado" | "papeleria";
  precio: number;
  cantidad: number;
}

export interface Pedido {
  folio: string;
  tipo: "estudiante" | "docente" | "administrativo";
  /** Hora de entrega, entera de 7 a 20. */
  hora: number;
  conPasta: boolean;
  lineas: Linea[];
  cupon?: string;
}

export interface Recibo {
  folio: string;
  renglones: string[];
  subtotal: number;
  descuento: number;
  pasta: number;
  total: number;
  puntos: number;
}

export interface Resumen {
  pedidos: number;
  ventas: number;
  masVendido: string;
}

// calcula (modo true = con descuento de tipo, modo false = sin descuento de tipo)
function calc(s: number, t: string, b: boolean, c: boolean, cup: string, modo: boolean): number {
  let d = 0;
  if (modo) {
    if (t === "estudiante") {
      d = s * 0.1;
    } else {
      if (t === "docente") {
        d = s * 0.05;
      }
    }
  }
  // combo
  if (b && c) {
    d = d + 15;
  }
  // cupón
  if (cup === "PCS2027") {
    if (s - d >= 100) {
      d = d + 20;
    }
  }
  return d;
}

export function generarRecibo(p: Pedido): Recibo {
  // renglones
  const r: string[] = [];
  let x = 0;
  let b = false;
  let c = false;
  let n = 0;
  for (const l of p.lineas) {
    if (l.cantidad > 0) {
      let imp = l.precio * l.cantidad;
      if (l.categoria === "copias") {
        b = true;
        // hora de descuento
        if (p.hora >= 16 && p.hora < 18) {
          imp = imp * 0.8;
        } else {
          if (l.cantidad >= 3) {
            imp = imp * 0.9;
          }
        }
      } else {
        if (l.categoria === "engargolado") {
          c = true;
          n = n + l.cantidad;
        }
        if (l.cantidad >= 3) {
          imp = imp * 0.9;
        }
      }
      x = x + imp;
      r.push(`${String(l.cantidad)} x ${l.producto} $${imp.toFixed(2)}`);
    }
  }
  // descuento
  const d = calc(x, p.tipo, b, c, p.cupon ?? "", true);
  // pasta
  let e = 0;
  if (p.conPasta) {
    e = n * 3;
  }
  // total
  let t = x - d + e;
  if (t < 0) {
    t = 0;
  }
  t = Math.round(t * 100) / 100;
  // puntos: 1 por cada 10 pesos, el estudiante lleva el doble
  let pts = Math.floor(t / 10);
  if (p.tipo === "estudiante") {
    pts = pts * 2;
  }
  return {
    folio: p.folio,
    renglones: r,
    subtotal: Math.round(x * 100) / 100,
    descuento: Math.round(d * 100) / 100,
    pasta: e,
    total: t,
    puntos: pts,
  };
}

export function resumenDelDia(ps: Pedido[]): Resumen {
  let v = 0;
  const u = new Map<string, number>();
  for (const p of ps) {
    // total del pedido (igual que en generarRecibo)
    let x = 0;
    let b = false;
    let c = false;
    let n = 0;
    for (const l of p.lineas) {
      if (l.cantidad > 0) {
        let imp = l.precio * l.cantidad;
        if (l.categoria === "copias") {
          b = true;
          if (p.hora >= 16 && p.hora < 18) {
            imp = imp * 0.8;
          } else {
            if (l.cantidad >= 3) {
              imp = imp * 0.9;
            }
          }
        } else {
          if (l.categoria === "engargolado") {
            c = true;
            n = n + l.cantidad;
          }
          if (l.cantidad >= 3) {
            imp = imp * 0.9;
          }
        }
        x = x + imp;
        u.set(l.producto, (u.get(l.producto) ?? 0) + l.cantidad);
      }
    }
    let t = x - calc(x, p.tipo, b, c, p.cupon ?? "", true);
    if (p.conPasta) {
      t = t + n * 3;
    }
    if (t < 0) {
      t = 0;
    }
    v = v + Math.round(t * 100) / 100;
  }
  // el más vendido
  let m = "";
  let max = 0;
  for (const [k, q] of u) {
    if (q > max) {
      max = q;
      m = k;
    }
  }
  return { pedidos: ps.length, ventas: Math.round(v * 100) / 100, masVendido: m };
}

// ya no se usa, lo dejo por si acaso
export function descuentoViejo(s: number, t: string): number {
  if (t === "estudiante") {
    return s * 0.15;
  }
  return calc(s, t, false, false, "", false);
}
