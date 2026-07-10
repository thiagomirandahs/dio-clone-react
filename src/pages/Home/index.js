import { useLocation } from "react-router-dom";

import Header from "../../components/Header";
import Card from "../../components/Card";
import conteudos from "../../services/conteudos";
import {
  Page,
  Content,
  Hero,
  HeroTitle,
  HeroText,
  SectionTitle,
  Grid,
} from "./styles";

// Feed/Home do DIO Clone: saúda a pessoa usuária e lista os conteúdos em cards.
const Home = () => {
  const { state } = useLocation();
  const nome = state?.nome ?? "Dev";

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

        <SectionTitle>Destaques para você</SectionTitle>
        <Grid>
          {conteudos.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </Grid>
      </Content>
    </Page>
  );
};

export default Home;
