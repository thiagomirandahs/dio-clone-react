import { useNavigate, useLocation } from "react-router-dom";
import { MdSearch } from "react-icons/md";

import {
  Wrapper,
  Container,
  Left,
  Logo,
  Search,
  Action,
  Avatar,
} from "./styles";

// Cabeçalho adaptável à rota:
// - Login/Cadastro: logo + botão que alterna entre "Entrar" e "Criar conta".
// - Home (feed): logo + campo de busca + avatar (clicar no avatar volta ao login).
const Header = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isAuth = pathname.includes("login") || pathname.includes("cadastro");
  const isLogin = pathname.includes("login");

  return (
    <Wrapper>
      <Container>
        <Left>
          <Logo onClick={() => navigate(isAuth ? "/login" : "/home")}>DIO</Logo>
          {!isAuth && (
            <Search>
              <MdSearch />
              <input placeholder="Buscar conteúdos..." aria-label="Buscar" />
            </Search>
          )}
        </Left>

        {isAuth ? (
          <Action onClick={() => navigate(isLogin ? "/cadastro" : "/login")}>
            {isLogin ? "Criar conta" : "Entrar"}
          </Action>
        ) : (
          <Avatar onClick={() => navigate("/login")} title="Sair" aria-label="Sair">
            T
          </Avatar>
        )}
      </Container>
    </Wrapper>
  );
};

export default Header;
