import { Container, Banner, Tag, Body, Titulo, Descricao, Meta } from "./styles";

// Card reutilizável de conteúdo do feed. Recebe os dados via props (um item
// de services/conteudos.js) e um `onClick` para navegar ao detalhe.
// Clicável por mouse e teclado (Enter/Espaço) para acessibilidade.
const Card = ({ emoji, categoria, cor, titulo, descricao, aulas, horas, onClick }) => {
  return (
    <Container
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          onClick?.();
        }
      }}
    >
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
