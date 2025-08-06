// src/App.tsx
import './App.css';
import { useState } from 'react';
import { Gato } from './models/Gato';
import { Papagaio } from './models/Papagaio';
import { Animal } from './models/Animal';

function App() {
  const animais: Animal[] = [
    new Gato('🐱 Mimi'),
    new Papagaio('🦜 Loro')
  ];

  const [sons, setSons] = useState<string[]>(new Array(animais.length).fill(""));
  const [respostas, setRespostas] = useState<string[]>(new Array(animais.length).fill(""));

  function handleInputChange(index: number, valor: string) {
    const novosSons = [...sons];
    novosSons[index] = valor;
    setSons(novosSons);
  }

  function emitirSom(index: number) {
    const frase = sons[index];
    const somEmitido = animais[index].emitirSom(frase);
    const novasRespostas = [...respostas];
    novasRespostas[index] = somEmitido;
    setRespostas(novasRespostas);
  }

  return (
    <div>
      <h1>🔊  Sons dos Animais</h1>
      {animais.map((animal, i) => (
        <div key={i} style={{ marginBottom: '20px' }}>
          <h2>{animal.getNome()}</h2>
          <input
            type="text"
            placeholder="Digite o som do animal"
            value={sons[i]}
            onChange={(e) => handleInputChange(i, e.target.value)}
          />
          <button onClick={() => emitirSom(i)}>Emitir Som</button>
          <p><strong>Resultado:</strong> {respostas[i]}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
