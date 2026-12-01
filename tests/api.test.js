import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { crearServidor } from '../src/servidor.js';

let servidor;
let base;

before(async () => {
  servidor = crearServidor();
  await new Promise((listo) => servidor.listen(0, listo));
  base = `http://localhost:${servidor.address().port}`;
});

after(() => servidor.close());

async function llamar(metodo, ruta, cuerpo) {
  const respuesta = await fetch(base + ruta, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
  });
  return { estadoHttp: respuesta.status, cuerpo: await respuesta.json() };
}

const crearCobro = () => llamar('POST', '/cobros', { monto: 150.5, glosa: 'Pedido 1024' });

test('POST /cobros responde 201 con el cobro creado', async () => {
  const { estadoHttp, cuerpo } = await crearCobro();

  assert.equal(estadoHttp, 201);
  assert.equal(cuerpo.estado, 'PENDIENTE');
});

test('POST /cobros responde 400 si los datos son inválidos', async () => {
  const { estadoHttp, cuerpo } = await llamar('POST', '/cobros', { monto: -1, glosa: 'Pedido' });

  assert.equal(estadoHttp, 400);
  assert.equal(cuerpo.codigo, 'VALIDACION');
});

test('GET /cobros/:id responde 200 con el cobro', async () => {
  const { cuerpo: creado } = await crearCobro();

  const { estadoHttp, cuerpo } = await llamar('GET', `/cobros/${creado.id}`);

  assert.equal(estadoHttp, 200);
  assert.deepEqual(cuerpo, creado);
});

test('GET /cobros/:id responde 404 si el cobro no existe', async () => {
  const { estadoHttp, cuerpo } = await llamar('GET', '/cobros/no-existe');

  assert.equal(estadoHttp, 404);
  assert.equal(cuerpo.codigo, 'NO_ENCONTRADO');
});

test('POST /cobros/:id/pagar responde 200 y luego 409 si se repite', async () => {
  const { cuerpo: creado } = await crearCobro();

  const primerPago = await llamar('POST', `/cobros/${creado.id}/pagar`);
  const segundoPago = await llamar('POST', `/cobros/${creado.id}/pagar`);

  assert.equal(primerPago.estadoHttp, 200);
  assert.equal(primerPago.cuerpo.estado, 'PAGADO');
  assert.equal(segundoPago.estadoHttp, 409);
  assert.equal(segundoPago.cuerpo.codigo, 'ESTADO_INVALIDO');
});
