import { useState } from "react";

function Lista({ itens, onExcluir }) {
    
    return (
        <>
            <h3>Lista de Coisas: </h3>
          


            {itens.length > 0 ? (
                itens.map((item, index) => (
                    <p key={index}>
                        {item}{' '}


                        <button onClick={() => onExcluir(index)}>
                            Excluir
                        </button>


                    </p>
                ))
            ) : (
                <p>Não existe</p>
            )}

            
        </>
    )
}

export default Lista