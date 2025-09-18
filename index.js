class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        if (this.tipo === "mago") {
            ataque = "usou magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "usou espada";
        } else if (this.tipo === "monge") {
            ataque = "usou artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "usou shuriken";
        } else {
            ataque = "não tem ataque definido";
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

let mago = new Heroi("Merlin", 150, "mago");
mago.atacar();
let guerreiro = new Heroi("Arthur", 30, "guerreiro");
guerreiro.atacar();

let monge = new Heroi("Lao", 40, "monge");
monge.atacar();

let ninja = new Heroi("Hanzo", 25, "ninja");
ninja.atacar(); 
