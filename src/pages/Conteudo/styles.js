import styled from "styled-components";

export const Page = styled.div`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.main`
  flex: 1;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 28px 24px 48px;
`;

export const Voltar = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 15px;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Banner = styled.div`
  height: 180px;
  border-radius: 12px;
  background: ${({ $cor, theme }) => $cor || theme.colors.gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;

  span {
    font-size: 72px;
    filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.3));
  }
`;

export const Tag = styled.span`
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Titulo = styled.h1`
  font-size: 30px;
  margin: 6px 0 8px;
`;

export const Meta = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 24px;
`;

export const Sobre = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 28px;
`;

export const TopicosTitulo = styled.h2`
  font-size: 18px;
  margin-bottom: 12px;
`;

export const Topicos = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 32px;

  li {
    position: relative;
    padding-left: 26px;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.4;
  }

  li::before {
    content: "✓";
    position: absolute;
    left: 0;
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 700;
  }
`;

export const Acoes = styled.div`
  max-width: 220px;
`;

export const NaoEncontrado = styled.div`
  text-align: center;
  padding: 64px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  h2 {
    font-size: 24px;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  div,
  button {
    max-width: 220px;
  }
`;
