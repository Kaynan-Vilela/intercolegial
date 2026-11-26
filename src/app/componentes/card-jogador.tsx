import "./cards.css";

export function CardJogador({ children, nome_jogador}:{ children: React.ReactNode, nome_jogador:string}){

    return(
        <div className="card_jogador">
            <div className="card_cabecalho">
                <span className="nome_jogador">{nome_jogador}</span>
            </div>
            {children}
        </div>
    );
}