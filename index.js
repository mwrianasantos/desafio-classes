class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
  }

  atacar() {
    let ataque

    if (this.tipo === "mago") {
      ataque = "magia"
    } else if (this.tipo === "guerreiro") {
      ataque = "espada"
    } else if (this.tipo === "monge") {
      ataque = "artes marciais"
    } else if (this.tipo === "ninja") {
      ataque = "shuriken"
    } else {
      ataque = "um ataque desconhecido"
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`)
  }
}

// Exemplo de uso
const heroi1 = new Heroi("Arthas", 30, "guerreiro")
heroi1.atacar()

const heroi2 = new Heroi("Merlin", 150, "mago")
heroi2.atacar()