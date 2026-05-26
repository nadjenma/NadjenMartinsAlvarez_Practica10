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
const letrasMap = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5, G: 6, H: 7, a: 0, b: 1, c: 2, d: 3, e: 4, f: 5, g: 6, h: 7 };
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

function rellenarTableroAleatorio() {
    const fichas = ["X", "O"];
    for (let i = 0; i <= 7; i++) {
        for (let j = 0; j <= 7; j++) {
            tablero[i][j] = fichas[Math.floor(Math.random() * fichas.length)];
        }
    }
}

const direcciones = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0]
];

function capturasFichas(fila, col, jugador) {
    const oponente = jugador === "X" ? "O" : "X";
    const capturas = [];

    for (const [df, dc] of direcciones) {
        const camino = [];
        let f = fila + df;
        let c = col + dc;

        while (f >= 0 && f <= 7 && c >= 0 && c <= 7) {
            if (tablero[f][c] === oponente) {
                camino.push([f, c]);
            } else if (tablero[f][c] === jugador) {
                if (camino.length > 0) {
                    capturas.push(...camino);
                }
                break;
            } else {
                break;
            }
            f += df;
            c += dc;
        }
    }

    return capturas;
}

class Jugador {
    constructor(identificador, caracter) {
        this.identificador = identificador;
        this.caracter = caracter;
    };

    get getIdentificador() {
        return this.identificador;
    };

    get getCaracter() {
        return this.caracter;
    };

    poneFicha() {
        return new Promise(resolve => {
            const self = this;

            function ask() {
                console.log("Turno de " + self.identificador + " (" + self.caracter + ")");
                rl.question("En que posición quieres poner la ficha? (B1 por ejemplo)\n", input => {
                    const cleaned = input.split(' ').join('');
                    const letra = cleaned[0];
                    const numero = cleaned.slice(1);
                    const letraPos = letrasMap[letra];
                    const numPos = parseInt(numero, 10) - 1;
                    if (cleaned.length === 2 && !isNaN(numPos) && letraPos !== undefined && numPos >= 0 && numPos <= 7 && tablero[numPos][letraPos] === null) {
                        const capturas = capturasFichas(numPos, letraPos, self.caracter);
                        if (capturas.length > 0) {
                            tablero[numPos][letraPos] = self.caracter;
                            for (const [f, c] of capturas) {
                                tablero[f][c] = self.caracter;
                            }
                            resolve();
                        } else {
                            console.log("Posición inválida: no captura fichas\n");
                            ask();
                        }
                    } else {
                        console.log("Posición inválida: ya hay una ficha aquí\n");
                        ask();
                    }
                });
            }
            ask();
        });
    };
};

class Partida {
    constructor(j1, j2) {
        this.j1 = j1;
        this.j2 = j2;
    }

    async iniciarPartida() {
        let turno = 1;
        tablero[3][3] = this.j1.caracter;
        tablero[4][4] = this.j1.caracter;
        tablero[3][4] = this.j2.caracter;
        tablero[4][3] = this.j2.caracter;
        while (tablero.flat().includes(null)) {
            imprimirTablero();
            if (turno === 1) {
                await this.j1.poneFicha();
                turno++;
            } else {
                await this.j2.poneFicha();
                turno--;
            }
        }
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
            console.log("Gana " + this.j1.identificador + " con " + j1Cuenta + " puntos.");
        } else if (j2Cuenta > j1Cuenta) {
            console.log("Gana " + this.j2.identificador + " con " + j2Cuenta + " puntos.");
        } else {
            console.log("Empate.");
        };
        rl.close();
    };
};

const jugador1 = new Jugador("Jugador 1", "X");
const jugador2 = new Jugador("Jugador 2", "O");

const partida1 = new Partida(jugador1, jugador2);

partida1.iniciarPartida();