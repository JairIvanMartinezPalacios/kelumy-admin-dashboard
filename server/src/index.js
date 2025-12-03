import aplicacion from "./aplicacion.js";

const PUERTO = process.env.PUERTO || 3000;

aplicacion.listen(PUERTO, () => {
    console.log(`>>> Servidor conectado en el puerto ${PUERTO}`);
});

