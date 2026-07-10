import { useLocation, useNavigate } from "react-router-dom";

import Header from "../../components/Header";
import Card from "../../components/Card";
import conteudos from "../../services/conteudos";
import { useBusca } from "../../contexts/BuscaContext";
import {
  Page,
  Content,
  Hero,
  HeroTitle,
  HeroText,
  SectionTitle,
  Grid,
  Vazio,
} from "./styles";

// Feed/Home: saúda a pessoa usuária e lista os conteúdos em cards, filtrando
// pelo termo de busca do Header (via BuscaContext).
const Home = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { termo } = useBusca();
  const nome = state?.nome ?? "Dev";

  const busca = termo.trim().toLowerCase();
  const filtrados = conteudos.filter((item) => {
    if (!busca) return true;
    return (
      item.titulo.toLowerCase().includes(busca) ||
      item.categoria.toLowerCase().includes(busca) ||
      item.descricao.toLowerCase().includes(busca)
    );
  });

  return (
    <Page>
      <Header />
      <Content>
        <Hero>
          <HeroTitle>Olá, {nome}! 👋</HeroTitle>
          <HeroText>
            Continue evoluindo na sua jornada Tech. Escolha um conteúdo abaixo e
            bora fazer acontecer.
          </HeroText>
        </Hero>

        <SectionTitle>
          {busca ? `Resultados para "${termo}"` : "Destaques para você"}
        </SectionTitle>

        {filtrados.length > 0 ? (
          <Grid>
            {filtrados.map((item) => (
              <Card
                key={item.id}
                {...item}
                onClick={() => navigate(`/conteudo/${item.id}`)}
              />
            ))}
          </Grid>
        ) : (
          <Vazio>Nenhum conteúdo encontrado. Tente outra busca. 🔍</Vazio>
        )}
      </Content>
    </Page>
  );
};

export default Home;
