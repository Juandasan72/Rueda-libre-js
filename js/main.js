console.log("Rueda Libre JS v0.1 cargado");

// Tarifas de bicicletas urbanas
const tarifaUrbanaHora = 10_000
const tarifaUrbanaMedioDia = 30_000
const tarifaUrbanaDiaCompleto = 50_000

// Tarifas de bicicletas de montaña
const tarifaMontañaHora = 15_000
const tarifaMontañaMedioDia = 45_000
const tarifaMontañaDiaCompleto = 70_000

// Tarifas de bicicletas eléctricas
const tarifaElectricaHora = 25_000
const tarifaElectricaMedioDia = 70_000
const tarifaElectricaDiaCompleto = 110_000

const tipoDeBicicleta = "electrica"
const plan = "medio-dia"
const cantidad = 2

const total = tarifaElectricaMedioDia * cantidad
console.log(`Cotización: ${cantidad} bicicletas de tipo ${tipoDeBicicleta} | Plan: ${plan} | Total: $${total.toLocaleString("es-CO")}`);
console.table({
    Urbana: {
        "1 hora": tarifaUrbanaHora,
        "Medio día": tarifaUrbanaMedioDia,
        "Día completo": tarifaUrbanaDiaCompleto
    },
    Montaña: {
        "1 hora": tarifaMontañaHora,
        "Medio día": tarifaMontañaMedioDia,
        "Día completo": tarifaMontañaDiaCompleto
    },
    Eléctrica: {
        "1 hora": tarifaElectricaHora,
        "Medio día": tarifaElectricaMedioDia,
        "Día completo": tarifaElectricaDiaCompleto
    }
})

