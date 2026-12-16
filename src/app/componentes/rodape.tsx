import {texto, titulos} from "../fonts/fonts";
import { Menu } from "./menu";

export function Rodape({ children }:{ children: React.ReactNode}){
    return(
        <footer>
            <button className={texto.className}> Seta Esq </button>
            <Menu />
            <button className={texto.className}> Seta Dir </button>
        </footer>
    );
}