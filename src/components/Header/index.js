import { useNavigate, useLocation } from "react-router-dom";

import { Wrapper, Container, Logo, Action } from "./styles";

// Cabeçalho com o logo da DIO e uma ação que alterna entre Login e Cadastro
// conforme a rota atual.
const Header = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isLogin = pathname.includes("login");

  return (
    <Wrapper>
      <Container>
        <Logo onClick={() => navigate("/login")}>DIO</Logo>
        <Action onClick={() => navigate(isLogin ? "/cadastro" : "/login")}>
          {isLogin ? "Criar conta" : "Entrar"}
        </Action>
      </Container>
    </Wrapper>
  );
};

export default Header;
