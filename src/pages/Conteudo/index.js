import { useParams, useNavigate } from "react-router-dom";
import { MdArrowBack } from "react-icons/md";

import Header from "../../components/Header";
import Button from "../../components/Button";
import conteudos from "../../services/conteudos";
import {
  Page,
  Content,
  Voltar,
  Banner,
  Tag,
  Titulo,
  Meta,
  Sobre,
  TopicosTitulo,
  Topicos,
  Acoes,
  NaoEncontrado,
} from "./styles";

// Página de detalhe de um conteúdo. Lê o `:id` da URL (route param) e busca
// o item na base. Se não existir, mostra um estado "não encontrado".
const Conteudo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = conteudos.find((conteudo) => String(conteudo.id) === id);

  if (!item) {
    return (
      <Page>
        <Header />
        <Content>
          <NaoEncontrado>
            <h2>Conteúdo não encontrado 😕</h2>
            <p>O conteúdo que você procura não existe ou foi removido.</p>
            <Button title="Voltar ao feed" onClick={() => navigate("/home")} />
          </NaoEncontrado>
        </Content>
      </Page>
    );
  }

  return (
    <Page>
      <Header />
      <Content>
        <Voltar onClick={() => navigate(-1)}>
          <MdArrowBack /> Voltar
        </Voltar>

        <Banner $cor={item.cor} aria-hidden="true">
          <span>{item.emoji}</span>
        </Banner>

        <Tag>{item.categoria}</Tag>
        <Titulo>{item.titulo}</Titulo>
        <Meta>
          {item.aulas} aulas · {item.horas} de conteúdo
        </Meta>

        <Sobre>{item.sobre}</Sobre>

        <TopicosTitulo>O que você vai aprender</TopicosTitulo>
        <Topicos>
          {item.topicos.map((topico) => (
            <li key={topico}>{topico}</li>
          ))}
        </Topicos>

        <Acoes>
          <Button title="Começar agora" onClick={() => navigate("/home")} />
        </Acoes>
      </Content>
    </Page>
  );
};

export default Conteudo;
