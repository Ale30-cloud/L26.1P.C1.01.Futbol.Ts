export default class CL_juego {

    private _resultado!: number;

    constructor(resultado: number) {
        this.resultado = resultado;
    }

    set resultado(resultado: number) {
        this._resultado = resultado;
    }

    get resultado(): number {
        return this._resultado;
    }
}