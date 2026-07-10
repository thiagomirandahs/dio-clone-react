import { createContext, useContext, useState } from "react";

// Context da busca: compartilha o termo digitado no Header com o feed (Home),
// evitando "prop drilling". Demonstra Context API + custom hook.
const BuscaContext = createContext(undefined);

export function BuscaProvider({ children }) {
  const [termo, setTermo] = useState("");
  return (
    <BuscaContext.Provider value={{ termo, setTermo }}>
      {children}
    </BuscaContext.Provider>
  );
}

// Hook para consumir o contexto com segurança.
export function useBusca() {
  const contexto = useContext(BuscaContext);
  if (contexto === undefined) {
    throw new Error("useBusca deve ser usado dentro de <BuscaProvider>.");
  }
  return contexto;
}
