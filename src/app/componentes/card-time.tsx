import "./cards.css";

export function CardTime({ children, nome_time}:{ children: React.ReactNode, nome_time:string}){

    return(
        <div className="card_time">
            <div className="card_cabecalho">
                <span className="nome_time">{nome_time}</span>
            </div>
            {children}
        </div>
    );
}