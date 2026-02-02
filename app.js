const express = require('express');
const Sentry = require('@sentry/node');

const app = express();


Sentry.init({

  dsn: "https://2c1f0bf528b9975bdfe63dfa5f8ad1eb@o4510814059036672.ingest.us.sentry.io/4510814062772224", 
});


Sentry.setupExpressErrorHandler(app);

// --- TUS RUTAS ---

app.get("/debug-sentry", function mainHandler(req, res) {

  throw new Error("¡Error de prueba Sentry v8 - Tarea CUCEI!");
});

app.get("/", function rootHandler(req, res) {
  res.send("Servidor v8 funcionando. Ve a /debug-sentry para probar.");
});


app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000...");
});