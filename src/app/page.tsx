import { Rodape } from "./componentes/rodape";
import { Tabela } from "./tabela/page";

export default function Home() {
  const fase = "SPLIT 1";

  return (
    <>
    <main>
          <Tabela titulo={`${fase}`}>
            Carrega os dados do servidor
          </Tabela>
          

          <Rodape />
          <div className="bg-overlay"></div>
            <video src="https://www.pexels.com/pt-br/download/video/7849757/" className="video-bg" autoPlay muted loop></video>
      </main>
    </>
  );
}
