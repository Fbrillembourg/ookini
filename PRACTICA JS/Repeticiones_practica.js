//const metodos = ["V60", "Prensa Francesa", "Kyoto Drip", "Sinphon"]

const tazas = [1, 2, 1, 2]
let TotalTazas = 0

for (reserva of tazas) {
    TotalTazas = TotalTazas + reserva;
}

  console.log (TotalTazas)