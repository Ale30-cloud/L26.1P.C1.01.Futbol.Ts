export default class CL_equipo {
    constructor() {
        this.acResultado = 0;
        this.cntJuegos = 0;
    }
    procesarJuego(j) {
        this.cntJuegos++;
        this.acResultado += j.resultado;
    }
    porcentajeJuegosGanados() {
        if (this.cntJuegos === 0)
            return 0;
        return (this.acResultado * 100) / this.cntJuegos;
    }
    juegosGanados() {
        return this.acResultado;
    }
    juegosPerdidos() {
        return this.cntJuegos - this.acResultado;
    }
}
