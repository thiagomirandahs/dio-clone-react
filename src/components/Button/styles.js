import styled from "styled-components";

export const StyledButton = styled.button`
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.gradient};
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  transition: filter 0.2s, transform 0.1s;

  &:hover {
    filter: brightness(1.1);
  }

  &:active {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
