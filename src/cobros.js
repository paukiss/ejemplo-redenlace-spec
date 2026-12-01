import { randomUUID } from 'node:crypto';

export const GLOSA_MAXIMA = 60;
export const MOTIVO_MAXIMO = 100;

export class ErrorDeCobro extends Error {
  constructor(codigo, mensaje) {
    super(mensaje);
    this.codigo = codigo;
  }
}

function validarMonto(monto) {
  const centavos = monto * 100;
  const esValido =
    typeof monto === 'number' &&
    Number.isFinite(monto) &&
    monto > 0 &&
    Math.abs(centavos - Math.round(centavos)) < 1e-6;
  if (!esValido) {
    throw new ErrorDeCobro('VALIDACION', 'El monto debe ser un número mayor a 0 con hasta 2 decimales.');
  }
}

function validarGlosa(glosa) {
  const esValida = typeof glosa === 'string' && glosa.trim() !== '' && glosa.length <= GLOSA_MAXIMA;
  if (!esValida) {
    throw new ErrorDeCobro('VALIDACION', `La glosa es obligatoria y admite hasta ${GLOSA_MAXIMA} caracteres.`);
  }
}

function validarMotivo(motivo) {
  const esValido = typeof motivo === 'string' && motivo.trim() !== '' && motivo.length <= MOTIVO_MAXIMO;
  if (!esValido) {
    throw new ErrorDeCobro('VALIDACION', `El motivo es obligatorio y admite hasta ${MOTIVO_MAXIMO} caracteres.`);
  }
}

export function crearRegistroDeCobros() {
  const cobros = new Map();

  function obtener(id) {
    const cobro = cobros.get(id);
    if (!cobro) {
      throw new ErrorDeCobro('NO_ENCONTRADO', 'El cobro no existe.');
    }
    return cobro;
  }

  function crear({ monto, glosa } = {}) {
    validarMonto(monto);
    validarGlosa(glosa);
    const cobro = {
      id: randomUUID(),
      monto,
      glosa: glosa.trim(),
      estado: 'PENDIENTE',
      creadoEn: new Date().toISOString(),
    };
    cobros.set(cobro.id, cobro);
    return cobro;
  }

  function obtenerPendiente(id, accion) {
    const cobro = obtener(id);
    if (cobro.estado !== 'PENDIENTE') {
      throw new ErrorDeCobro('ESTADO_INVALIDO', `No se puede ${accion} un cobro en estado ${cobro.estado}.`);
    }
    return cobro;
  }

  function pagar(id) {
    const cobro = obtenerPendiente(id, 'pagar');
    cobro.estado = 'PAGADO';
    cobro.pagadoEn = new Date().toISOString();
    return cobro;
  }

  function anular(id, motivo) {
    const cobro = obtenerPendiente(id, 'anular');
    validarMotivo(motivo);
    cobro.estado = 'ANULADO';
    cobro.motivoAnulacion = motivo.trim();
    cobro.anuladoEn = new Date().toISOString();
    return cobro;
  }

  return { crear, obtener, pagar, anular };
}
