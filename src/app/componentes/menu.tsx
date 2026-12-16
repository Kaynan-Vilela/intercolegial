import {texto} from "../fonts/fonts";


export function Menu(){
    return(
     <nav>
      <button className={texto.className}>Tabela</button>
      <button className={texto.className}>Classificação</button>
      <button className={texto.className}>Regras</button>
      <button className={texto.className}>Suporte</button>
     </nav>
    )
}