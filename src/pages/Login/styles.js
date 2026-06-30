import styled from "styled-components";

export const Page = styled.div`
  min-height: 100%;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 900px) {
    justify-content: center;
  }
`;

export const Banner = styled.section`
  flex: 1;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const BannerTitle = styled.h1`
  font-size: 40px;
  line-height: 1.2;
  margin-bottom: 16px;
  max-width: 520px;
  background: ${({ theme }) => theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const BannerText = styled.p`
  font-size: 18px;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 460px;
`;

export const FormArea = styled.section`
  width: 100%;
  max-width: 420px;
`;

export const Card = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 32px;
`;

export const CardTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 4px;
`;

export const CardSubtitle = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 24px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ErrorMsg = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.error};
  margin-top: -8px;
`;

export const Footer = styled.p`
  margin-top: 20px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;
