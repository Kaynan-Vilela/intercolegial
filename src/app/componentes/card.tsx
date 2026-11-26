import "./cards.css";

export function Card({ children, titulo}:{ children: React.ReactNode, titulo:string}){

    return(
        <div className="card">
            <div className="card_cabecalho">
                <span className="titulo_card">{titulo}</span>
            </div>
            {children}
        </div>
    );
}