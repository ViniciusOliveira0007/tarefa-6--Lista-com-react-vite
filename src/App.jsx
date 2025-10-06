
import Lista from './components/Lista'
import './App.css'

function App() {

  const meusItens = [ 'React','Angular','Typescript']
  
  return (
    <div className='App'>
    <h1>Lista</h1>
    <Lista itens = {meusItens}/>
    <Lista itens= {[]}/>
  
    
          
    </div>
  )
}

export default App
