import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { MdEmail, MdLock } from "react-icons/md";

import Header from "../../components/Header";
import Input from "../../components/Input";
import Button from "../../components/Button";
import {
  Page,
  Content,
  Banner,
  BannerTitle,
  BannerText,
  FormArea,
  Card,
  CardTitle,
  CardSubtitle,
  Form,
  ErrorMsg,
  Footer,
} from "./styles";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched" });

  const onSubmit = (data) => {
    // Mock: em um app real, aqui chamaríamos a API de autenticação.
    console.log("Login enviado:", data);
    navigate("/home", { state: { nome: data.email } });
  };

  return (
    <Page>
      <Header />
      <Content>
        <Banner>
          <BannerTitle>A plataforma para você evoluir na sua jornada Tech.</BannerTitle>
          <BannerText>
            Faça login para acessar bootcamps, cursos e desafios de projeto e
            transformar sua carreira.
          </BannerText>
        </Banner>

        <FormArea>
          <Card>
            <CardTitle>Comece agora grátis</CardTitle>
            <CardSubtitle>Faça seu login e make the change._</CardSubtitle>

            <Form onSubmit={handleSubmit(onSubmit)} noValidate>
              <Input
                type="email"
                placeholder="E-mail"
                leftIcon={<MdEmail />}
                hasError={!!errors.email}
                aria-label="E-mail"
                {...register("email", {
                  required: "Informe o seu e-mail",
                  pattern: { value: EMAIL_REGEX, message: "E-mail inválido" },
                })}
              />
              {errors.email && <ErrorMsg>{errors.email.message}</ErrorMsg>}

              <Input
                type="password"
                placeholder="Senha"
                leftIcon={<MdLock />}
                hasError={!!errors.senha}
                aria-label="Senha"
                {...register("senha", {
                  required: "Informe a sua senha",
                  minLength: { value: 6, message: "A senha deve ter ao menos 6 caracteres" },
                })}
              />
              {errors.senha && <ErrorMsg>{errors.senha.message}</ErrorMsg>}

              <Button type="submit" title="Entrar" disabled={isSubmitting} />
            </Form>

            <Footer>
              Ainda não tem conta? <Link to="/cadastro">Criar conta</Link>
            </Footer>
          </Card>
        </FormArea>
      </Content>
    </Page>
  );
};

export default Login;
