import { useState } from 'react';
import Lista from './components/Lista';
import './App.css';







function App() {
  const [itens, setItens] = useState(['React', 'Angular', 'Typescript']);
  const [novoItem, setNovoItem] = useState('');




  function adicionarItem() {
    if (novoItem.trim() !== '') {
      setItens([...itens, novoItem]);
      setNovoItem('');
    }




  }

  function excluirItem(index) {

    const novosItens = itens.filter((_, i) => i !== index);
    setItens(novosItens);


  }

  return (
    <div className='App'>
      <h1>Lista</h1>

      <input 
        type="text" 
        placeholder='Digite um novo item' 
        className='campo'
        value={novoItem}
        onChange={(e) => setNovoItem(e.target.value)}

      />
      <button className='adicionar' onClick={adicionarItem}>Adicionar</button>


      
      <Lista itens={itens} onExcluir={excluirItem} />
    </div>
  )
}

export default App