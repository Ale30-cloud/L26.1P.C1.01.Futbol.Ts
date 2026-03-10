import CL_juego from "./Cl_juego.js";

export default class CL_equipo {

    private acResultado: number;
    private cntJuegos: number;

    constructor() {
        this.acResultado = 0;
        this.cntJuegos = 0;
    }

    procesarJuego(j: CL_juego): void {
        this.cntJuegos++;
        this.acResultado += j.resultado;
    }

    porcentajeJuegosGanados(): number {
        if (this.cntJuegos === 0) return 0;
        return (this.acResultado * 100) / this.cntJuegos;
    }

    juegosGanados(): number {
        return this.acResultado;
    }

    juegosPerdidos(): number {
        return this.cntJuegos - this.acResultado;
    }
}