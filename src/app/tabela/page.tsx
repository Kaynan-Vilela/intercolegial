import { titulos } from "../fonts/fonts";

export function Tabela({ children, titulo }:{ children: React.ReactNode; titulo: string }) {
    return(
        <main>
            <section className="tabela">
                <span className={`${titulos.className} titulo`}>{titulo}</span>
                {children}
            </section>

            <video src="https://www.pexels.com/pt-br/download/video/7849757/" className="video-bg" autoPlay muted loop></video>
        </main>
    );
}

export default function TabelaPage() {
    return (
        <Tabela titulo="SPLIT 1">
            Carrega os dados do servidor
        </Tabela>
    );
}