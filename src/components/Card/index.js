import { Container, Banner, Tag, Body, Titulo, Descricao, Meta } from "./styles";

// Card reutilizável de conteúdo do feed. Recebe os dados via props (um item
// de services/conteudos.js) e é renderizado em lista na Home.
const Card = ({ emoji, categoria, cor, titulo, descricao, aulas, horas }) => {
  return (
    <Container>
      <Banner $cor={cor} aria-hidden="true">
        <span>{emoji}</span>
      </Banner>
      <Body>
        <Tag>{categoria}</Tag>
        <Titulo>{titulo}</Titulo>
        <Descricao>{descricao}</Descricao>
        <Meta>
          {aulas} aulas · {horas}
        </Meta>
      </Body>
    </Container>
  );
};

export default Card;
