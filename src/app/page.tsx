import Image from "next/image";
import styles from "./page.module.css";
import Head from "next/head";
import { Menu } from "./componentes/menu";
import { Corpo } from "./componentes/corpo";
import { CardTime } from "./componentes/card-time";
import { CardJogador } from "./componentes/card-jogador";

export default function Home() {
  let time = "putufos";
  return (
    <>
    <main>
          <div className="cabecalho">
            <Menu>CHOOSE YOUR WEAPON</Menu>
          </div>
          
          <Corpo titulo="TABELA">
            Aqui vai a tabela de jogos
            <CardTime nome_time={time}>
              AQUI VAI A INFO DO TIME
            </CardTime>
            <CardJogador nome_jogador="Kaynan">
              AQUI VAI A INFO DE 1 JOGADOR
            </CardJogador>
          </Corpo>
          
          <div className="bg-overlay"></div>
            <video src="https://www.pexels.com/pt-br/download/video/7849757/" className="video-bg" autoPlay muted loop></video>
      </main>
    </>
  );
}
