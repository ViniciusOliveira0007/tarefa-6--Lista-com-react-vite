import { useState } from 'react';

// Componente Lista
function Lista({ itens, onExcluir }) {
  return (
    <>
      <h3>Lista de Coisas:</h3>
      {itens.length > 0 ? (
        itens.map((item, index) => (
          <p key={index}>
            {item}{' '}
            <button
              onClick={() => onExcluir(index)}
            >
              Excluir
            </button>
          </p>
        ))
      ) : (
        <p>Não existe</p>
      )}
    </>
  );
}


function App() {
  const [itens, setItens] = useState(['React', 'Angular', 'Typescript']);
  const [novoItem, setNovoItem] = useState('');

  function adicionarItem() {
    if (novoItem.trim() !== '') {
      setItens([...itens, novoItem]);
      setNovoItem(''); 
    }
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      adicionarItem();
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Lista</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Digite um novo item"
          value={novoItem}
          onChange={(e) => setNovoItem(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            padding: '8px',
            marginRight: '10px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        />
        <button
          onClick={adicionarItem}
          style={{
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Adicionar
        </button>
      </div>

      <Lista itens={itens} />
    </div>
  );
}

export default App;