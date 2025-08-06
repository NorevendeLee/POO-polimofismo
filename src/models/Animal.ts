// src/models/Animal.ts
export class Animal {
  #nome: string;

  constructor(nome: string) {
    this.#nome = nome;
  }

  getNome(): string {
    return this.#nome;
  }

  emitirSom(frase: string): string {
    if (frase.trim() === "") {
      return "Nada foi digitado";
    }
    return frase;
  }
}
