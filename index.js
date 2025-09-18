// backend/src/index.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// --- Lógica de las Conversiones ---

// Conversor de Tiempo
app.post('/api/tiempo', (req, res) => {
    const { valor, unidadOrigen, unidadDestino } = req.body;
    let resultado = 0;
    const val = parseFloat(valor);

    if (unidadOrigen === 'horas' && unidadDestino === 'minutos') resultado = val * 60;
    else if (unidadOrigen === 'horas' && unidadDestino === 'segundos') resultado = val * 3600;
    else if (unidadOrigen === 'minutos' && unidadDestino === 'horas') resultado = val / 60;
    else if (unidadOrigen === 'minutos' && unidadDestino === 'segundos') resultado = val * 60;
    else if (unidadOrigen === 'segundos' && unidadDestino === 'horas') resultado = val / 3600;
    else if (unidadOrigen === 'segundos' && unidadDestino === 'minutos') resultado = val / 60;
    else resultado = val; 

    res.json({ resultado });
});

// Conversor de Peso
app.post('/api/peso', (req, res) => {
    const { valor, unidadOrigen, unidadDestino } = req.body;
    let resultado = 0;
    const val = parseFloat(valor);

    if (unidadOrigen === 'gramos' && unidadDestino === 'kilogramos') resultado = val / 1000;
    else if (unidadOrigen === 'gramos' && unidadDestino === 'libras') resultado = val / 453.592;
    else if (unidadOrigen === 'kilogramos' && unidadDestino === 'gramos') resultado = val * 1000;
    else if (unidadOrigen === 'kilogramos' && unidadDestino === 'libras') resultado = val * 2.20462;
    else if (unidadOrigen === 'libras' && unidadDestino === 'gramos') resultado = val * 453.592;
    else if (unidadOrigen === 'libras' && unidadDestino === 'kilogramos') resultado = val / 2.20462;
    else resultado = val;

    res.json({ resultado });
});

// Conversor de Temperatura
app.post('/api/temperatura', (req, res) => {
    const { valor, unidadOrigen, unidadDestino } = req.body;
    let resultado = 0;
    const val = parseFloat(valor);

    if (unidadOrigen === 'celsius' && unidadDestino === 'fahrenheit') resultado = (val * 9/5) + 32;
    else if (unidadOrigen === 'celsius' && unidadDestino === 'kelvin') resultado = val + 273.15;
    else if (unidadOrigen === 'fahrenheit' && unidadDestino === 'celsius') resultado = (val - 32) * 5/9;
    else if (unidadOrigen === 'fahrenheit' && unidadDestino === 'kelvin') resultado = (val - 32) * 5/9 + 273.15;
    else if (unidadOrigen === 'kelvin' && unidadDestino === 'celsius') resultado = val - 273.15;
    else if (unidadOrigen === 'kelvin' && unidadDestino === 'fahrenheit') resultado = (val - 273.15) * 9/5 + 32;
    else resultado = val;

    res.json({ resultado });
});

// Conversor de Dinero
app.post('/api/dinero', (req, res) => {
    const { valor, unidadOrigen, unidadDestino } = req.body;
    let resultado = 0;
    const val = parseFloat(valor);
    
    // Tasas de cambio fijas
    const tasas = {
        dolar: { peso_colombiano: 4000, franco_suizo: 0.9 },
        peso_colombiano: { dolar: 1/4000, franco_suizo: 0.9/4000 },
        franco_suizo: { dolar: 1/0.9, peso_colombiano: 4000/0.9 }
    };

    if (tasas[unidadOrigen] && tasas[unidadOrigen][unidadDestino]) {
        resultado = val * tasas[unidadOrigen][unidadDestino];
    } else {
        resultado = val;
    }

    res.json({ resultado });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});