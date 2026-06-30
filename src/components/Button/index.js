import { StyledButton } from "./styles";

// Botão reutilizável com o gradiente da marca.
// Aceita `title` (texto) ou children, e repassa props nativas (type, onClick, disabled...).
const Button = ({ title, children, ...rest }) => {
  return <StyledButton {...rest}>{title ?? children}</StyledButton>;
};

export default Button;
