const express = require ("express");
const app = express();
const port = 3127;


app.use(express.json());


app.get("/convert/celsius-to-fahrenheit/:value", (req, res) => {
    const celsius = parseFloat(req.params.value);
    const fahrenheit = (celsius * 9/5) + 32;
    return res.json({ fahrenheit: fahrenheit });
});

app.get("/convert/fahrenheit-to-celsius/:value", (req, res) => {
    const fahrenheit = parseFloat(req.params.value);
    const celsius = (fahrenheit - 32) * 5/9;
    return res.json({ celsius: celsius });
});

app.get("/convert/km-to-miles/:value", (req, res) => {
    const km = parseFloat(req.params.value);
    const miles = km * 0.621371;
    return res.json({ miles: miles });
});
app.get("/convert/miles-to-km/:value", (req, res) => {
    const miles = parseFloat(req.params.value);
    const km = miles / 0.621371;
    return res.json({ km: km });
});

app.get("/convert/kg-to-lbs/:value", (req, res) => {
    const kg = parseFloat(req.params.value);
    const lbs = kg * 2.20462;
    return res.json({ lbs: lbs });
});
app.get("/convert/lbs-to-kg/:value", (req, res) => {
    const lbs = parseFloat(req.params.value);
    const kg = lbs / 2.20462;
    return res.json({ kg: kg });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
