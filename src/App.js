import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";

import AppRoutes from "./routes";
import { BuscaProvider } from "./contexts/BuscaContext";
import { GlobalStyle } from "./styles/global";
import theme from "./styles/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BuscaProvider>
        <BrowserRouter>
          <GlobalStyle />
          <AppRoutes />
        </BrowserRouter>
      </BuscaProvider>
    </ThemeProvider>
  );
}

export default App;
