import styled from "styled-components";

export const Page = styled.div`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

export const Box = styled.div`
  width: 100%;
  max-width: 460px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 40px;
  text-align: center;
`;

export const Title = styled.h1`
  font-size: 28px;
  margin-bottom: 12px;
`;

export const Text = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 28px;
  line-height: 1.5;
`;

export const Acoes = styled.div`
  max-width: 200px;
  margin: 0 auto;
`;
