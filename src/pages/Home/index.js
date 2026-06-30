import { useLocation, useNavigate } from "react-router-dom";

import Header from "../../components/Header";
import Button from "../../components/Button";
import { Page, Content, Box, Title, Text, Acoes } from "./styles";

// Tela simples exibida após um login/cadastro bem-sucedido.
const Home = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const nome = state?.nome ?? "Dev";

  return (
    <Page>
      <Header />
      <Content>
        <Box>
          <Title>Bem-vindo(a)! 🎉</Title>
          <Text>
            Olá, <strong>{nome}</strong>. Seu acesso foi um sucesso — agora é só
            evoluir na sua jornada Tech.
          </Text>
          <Acoes>
            <Button title="Sair" onClick={() => navigate("/login")} />
          </Acoes>
        </Box>
      </Content>
    </Page>
  );
};

export default Home;
