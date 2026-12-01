import { createServer } from 'node:http';
import { crearRegistroDeCobros, ErrorDeCobro } from './cobros.js';

const HTTP_POR_CODIGO = {
  VALIDACION: 400,
  NO_ENCONTRADO: 404,
  ESTADO_INVALIDO: 409,
};

async function leerJson(peticion) {
  let texto = '';
  for await (const fragmento of peticion) {
    texto += fragmento;
  }
  if (texto === '') {
    return {};
  }
  try {
    return JSON.parse(texto);
  } catch {
    throw new ErrorDeCobro('VALIDACION', 'El cuerpo de la petición no es un JSON válido.');
  }
}

function responder(respuesta, estadoHttp, cuerpo) {
  respuesta.writeHead(estadoHttp, { 'Content-Type': 'application/json; charset=utf-8' });
  respuesta.end(JSON.stringify(cuerpo));
}

export function crearServidor(registro = crearRegistroDeCobros()) {
  async function atender(peticion) {
    const [, recurso, id, accion] = new URL(peticion.url, 'http://localhost').pathname.split('/');
    const ruta = `${peticion.method} /${[recurso, id && ':id', accion].filter(Boolean).join('/')}`;

    switch (ruta) {
      case 'POST /cobros':
        return [201, registro.crear(await leerJson(peticion))];
      case 'GET /cobros/:id':
        return [200, registro.obtener(id)];
      case 'POST /cobros/:id/pagar':
        return [200, registro.pagar(id)];
      case 'POST /cobros/:id/anular':
        return [200, registro.anular(id, (await leerJson(peticion)).motivo)];
      default:
        throw new ErrorDeCobro('NO_ENCONTRADO', 'La ruta no existe.');
    }
  }

  return createServer(async (peticion, respuesta) => {
    try {
      const [estadoHttp, cuerpo] = await atender(peticion);
      responder(respuesta, estadoHttp, cuerpo);
    } catch (error) {
      if (error instanceof ErrorDeCobro) {
        responder(respuesta, HTTP_POR_CODIGO[error.codigo], { codigo: error.codigo, mensaje: error.message });
      } else {
        console.error(error);
        responder(respuesta, 500, { codigo: 'ERROR_INTERNO', mensaje: 'Ocurrió un error inesperado.' });
      }
    }
  });
}
