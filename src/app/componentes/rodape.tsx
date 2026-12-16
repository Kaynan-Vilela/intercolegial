import { texto } from "../fonts/fonts";
import { Menu } from "./menu";

export function Rodape(){
    return(
        <footer>
            <button className={texto.className}> Seta Esq </button>
            <Menu />
            <button className={texto.className}> Seta Dir </button>
        </footer>
    );
}