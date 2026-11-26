import { Menu } from "../componentes/menu";
import { Cabecalho } from "../componentes/cabecalho";
import { Corpo } from "../componentes/corpo";
import { Card } from "../componentes/card";
import { Noto_Sans } from "next/font/google";

const notoSansBold = Noto_Sans({
  weight: "700"
});

const notoSansRegular = Noto_Sans({
  weight: "500"
});

export default function Cadastro() {
  return (
    <main>

      <Cabecalho>
        <Menu>CHOOSE YOUR WEAPON</Menu>
      </Cabecalho>
      

      <Corpo titulo="LOGIN">
        <form action="" className="lado_a_lado">

          <Card titulo="INFORMAÇÕES SOCIAIS">
            <label htmlFor="" className={notoSansBold.className}>SEU NOME COMPLETO</label>
            <input type="text" placeholder="Digite aqui" className={notoSansRegular.className}/>
            <label htmlFor=""className={notoSansBold.className}>SEU NOME DE GUERRA</label>
            <input type="text" placeholder="Digite aqui"className={notoSansRegular.className}/>
            <label htmlFor="" className={notoSansBold.className}>SEU RIOT ID</label>
            <input type="text" placeholder="Digite aqui"className={notoSansRegular.className}/>
            <label htmlFor="" className={notoSansBold.className}>SEU NICK DA STEAM</label>
            <input type="text" placeholder="Digite aqui"className={notoSansRegular.className}/>
            <label htmlFor=""className={notoSansBold.className}>SEU NICK DA EPIC</label>
            <input type="text" placeholder="Digite aqui" className={notoSansRegular.className}/>
            <br />
            <input type="submit" value="CONTINUAR" placeholder="Digite aqui" className={`${notoSansBold.className} botao_foco`}/>
          </Card>


          <Card titulo="INFORMAÇÕES DE LOGIN">
            <label htmlFor="" className={notoSansBold.className}>CRIE UM LOGIN</label>
            <input type="text" placeholder="Digite aqui" className={notoSansRegular.className}/>
            <label htmlFor="" className={notoSansBold.className}>INFORME UM E-MAIL</label>
            <input type="text" placeholder="Digite aqui" className={notoSansRegular.className}/>
            <label htmlFor="" className={notoSansBold.className}>CRIE UMA SENHA</label>
            <input type="text" placeholder="Digite aqui" className={notoSansRegular.className}/>
            <label htmlFor="" className={notoSansBold.className}>REPITA A SENHA</label>
            <input type="text" placeholder="Digite aqui" className={notoSansRegular.className}/>
            <br />
            <input type="submit" value="CONTINUAR" placeholder="Digite aqui" className={`${notoSansBold.className} botao_foco`}/>
          </Card>

        <Card titulo="INFORMAÇÕES LEGAIS">
          <label htmlFor="" className={notoSansBold.className}>VOCÊ É ALUNO DE ALGUMA ESCOLA DE CAMPINAS-SP OU CIDADES PRÓXIMAS?</label>
          <input type="text" placeholder="Digite aqui o nome completo da escola" className={notoSansRegular.className}/>
          <label htmlFor="" className={notoSansBold.className}>SUA DATA DE NASCIMENTO</label>
          <input type="text" placeholder="DD / MM / AAAA" className={notoSansRegular.className}/>
          <label htmlFor="" className={notoSansBold.className}>INFORME O CPF</label>
          <input type="text" placeholder="Sem pontuação ou dígitos" className={notoSansRegular.className}/>
          <label htmlFor="" className={notoSansBold.className}>INFORME O RA NA ESCOLA</label>
          <input type="text" placeholder="Sem pontuação ou dígitos" className={notoSansRegular.className}/>
          <br />
          <input type="submit" value="FINALIZAR" placeholder="Digite aqui" className={`${notoSansBold.className} botao_foco`}/>
        </Card>

      </form>
      </Corpo>
    </main>
  );
}
