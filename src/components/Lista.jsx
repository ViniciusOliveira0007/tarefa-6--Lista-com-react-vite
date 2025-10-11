import { useState } from "react";

function Lista ({itens}){
    const [cor, setcor] = useState('');
    

    
    function TrocaCor(){
         const tom = 'red'
         setcor(tom);
         cor(setcor);
         
      
    }

    

    return (
        <>
            <h3>Lista de Coisas: </h3>
          
                {itens.length > 0 ?(
                itens.map((item, index)=> (
                    <p style={
                        {
                            color: `${cor}`
                        }

                    }  key={index}>{item} <button onClick={TrocaCor}>excluir</button></p>
                    ))) : (
                    <p>Não existe</p>
                )}

                


            
            
        </>

    )
}


export default Lista



