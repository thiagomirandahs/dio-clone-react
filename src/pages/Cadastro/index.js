import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { MdPerson, MdEmail, MdLock } from "react-icons/md";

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

const Cadastro = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched" });

  const onSubmit = (data) => {
    // Mock: em um app real, enviaríamos estes dados para a API de cadastro.
    console.log("Cadastro enviado:", data);
    navigate("/home", { state: { nome: data.nome } });
  };

  return (
    <Page>
      <Header />
      <Content>
        <Banner>
          <BannerTitle>Crie sua conta e comece a evoluir na DIO.</BannerTitle>
          <BannerText>
            Em poucos segundos você terá acesso a bootcamps, cursos e desafios de
            projeto para impulsionar sua carreira em tecnologia.
          </BannerText>
        </Banner>

        <FormArea>
          <Card>
            <CardTitle>Comece agora grátis</CardTitle>
            <CardSubtitle>Crie sua conta e make the change._</CardSubtitle>

            <Form onSubmit={handleSubmit(onSubmit)} noValidate>
              <Input
                type="text"
                placeholder="Nome completo"
                leftIcon={<MdPerson />}
                hasError={!!errors.nome}
                aria-label="Nome completo"
                {...register("nome", {
                  required: "Informe o seu nome",
                  minLength: { value: 2, message: "O nome deve ter ao menos 2 caracteres" },
                })}
              />
              {errors.nome && <ErrorMsg>{errors.nome.message}</ErrorMsg>}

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
                  required: "Crie uma senha",
                  minLength: { value: 6, message: "A senha deve ter ao menos 6 caracteres" },
                })}
              />
              {errors.senha && <ErrorMsg>{errors.senha.message}</ErrorMsg>}

              <Button type="submit" title="Criar minha conta" disabled={isSubmitting} />
            </Form>

            <Footer>
              Já tem uma conta? <Link to="/login">Fazer login</Link>
            </Footer>
          </Card>
        </FormArea>
      </Content>
    </Page>
  );
};

export default Cadastro;
