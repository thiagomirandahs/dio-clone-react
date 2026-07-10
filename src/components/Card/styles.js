import styled from "styled-components";

export const Container = styled.article`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.15s, border-color 0.15s;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Banner = styled.div`
  height: 120px;
  background: ${({ $cor, theme }) => $cor || theme.colors.gradient};
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    font-size: 44px;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.3));
  }
`;

export const Body = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

export const Tag = styled.span`
  align-self: flex-start;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Titulo = styled.h3`
  font-size: 17px;
  line-height: 1.3;
`;

export const Descricao = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.4;
  flex: 1;
`;

export const Meta = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: 10px;
`;
