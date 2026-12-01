import { crearServidor } from './servidor.js';

const puerto = Number(process.env.PORT ?? 3000);

crearServidor().listen(puerto, () => {
  console.log(`API de cobros QR escuchando en http://localhost:${puerto}`);
});
