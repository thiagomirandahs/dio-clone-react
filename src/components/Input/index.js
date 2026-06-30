import { forwardRef } from "react";

import { Container, IconWrapper, StyledInput } from "./styles";

// Input reutilizável com ícone opcional à esquerda.
// Usa forwardRef para funcionar diretamente com o register() do react-hook-form:
//   <Input leftIcon={<MdEmail />} {...register("email")} hasError={!!errors.email} />
const Input = forwardRef(({ leftIcon, hasError = false, ...rest }, ref) => {
  return (
    <Container $hasError={hasError}>
      {leftIcon && <IconWrapper>{leftIcon}</IconWrapper>}
      <StyledInput ref={ref} {...rest} />
    </Container>
  );
});

Input.displayName = "Input";

export default Input;
