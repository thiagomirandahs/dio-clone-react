import styled from "styled-components";

export const Page = styled.div`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 32px 24px 48px;
`;

export const Hero = styled.section`
  margin-bottom: 32px;
`;

export const HeroTitle = styled.h1`
  font-size: 32px;
  margin-bottom: 8px;
`;

export const HeroText = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 560px;
  line-height: 1.5;
`;

export const SectionTitle = styled.h2`
  font-size: 20px;
  margin-bottom: 16px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
`;

export const Vazio = styled.p`
  padding: 48px 0;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 16px;
`;
