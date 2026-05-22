const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const tablero = [];
for (let i = 0; i <= 7; i++) {
    tablero[i] = [];
    for (let j = 0; j <= 7; j++) {
        tablero[i][j] = null;
    }
}
let letras = ["A", "B", "C", "D", "E", "F", "G", "H"]
function imprimirTablero() {
    let salida = "  A B C D E F G H" + "\n"
    for (let i = 0; i <= 7; i++) {
        salida += (i + 1) + "|";
        for (let j = 0; j <= 7; j++) {
            salida += (tablero[i][j] || " ") + "|";
        }
        salida += "\n";
    }
    console.log(salida);
}

class Jugador {
    constructor(identificador, caracter) {
        this.identificador = identificador;
        this.caracter = caracter;
    };

    get getIdentificador() {
        return this.identificador;
    };

    poneFicha() {
        let fichaPuesta = false;
        while (fichaPuesta == false) {
            rl.question("En que posición quieres poner la ficha? (B1 por ejemplo)", input => {
                let letra = input[0]
                let numero = input[1]
                let letraPos = letras.indexOf(letra);
                let numPos = numero - 1;
                if (input.length === 2 && !isNaN(parseInt(numero)) && letras.includes(letra) && numero >= 1 && numero <= 8 && tablero[numPos][letraPos] === null) {
                    tablero[numPos][letraPos] = this.caracter;
                    fichaPuesta = true;
                } else {
                    console.log("Posición inválida");
                };
            });
        };
    };
};

class Partida {
    constructor(j1, j2) {
        this.j1 = j1;
        this.j2 = j2;
    }

    iniciarPartida() {
        let turno = 1;
        while (tablero.includes(null)) {
            imprimirTablero();
            if (turno === 1) {
                this.j1.poneFicha();
                turno++;
            } else {
                this.j2.poneFicha();
                turno--;
            };
        };
        let j1Cuenta = 0;
        let j2Cuenta = 0;
        for (let i = 0; i <= 7; i++) {
            for (let j = 0; j <= 7; j++) {
                if (tablero[i][j] == this.j1.caracter) {
                    j1Cuenta++;
                } else if (tablero[i][j] == this.j2.caracter) {
                    j2Cuenta++;
                };
            };
        };
        if (j1Cuenta > j2Cuenta) {
            console.log("Gana " + this.j1.identificador);
        } else if (j2Cuenta > j1Cuenta) {
            console.log("Gana " + this.j2.identificador);
        };
    };
};

jugador1 = new Jugador("Jugador 1", "X");
jugador2 = new Jugador("Jugador 2", "O")

partida1 = new Partida(jugador1, jugador2);

imprimirTablero();
partida1.iniciarPartida();