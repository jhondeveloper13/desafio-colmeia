# language: pt

@login
Funcionalidade: Login
  Como candidato
  Quero acessar o sistema com minhas credenciais
  Para utilizar as funcionalidades autenticadas

  Contexto:
    Dado que acesso a página de login

  @smoke @login @bug
  Cenário: Login com credenciais válidas exibe mensagem incorreta antes de acessar o sistema
    Quando informo o email "qa@test.com"
    E informo a senha "123456"
    E clico em entrar
    Então devo visualizar a mensagem "Seu login está incorreto, quer continuar?"
    Quando clico em continuar
    Então devo ser redirecionado para o dashboard

  @login @bug
  Cenário: Esqueci minha senha não inicia fluxo de recuperação
    Quando clico na opção de esqueci minha senha
    Então o sistema deveria exibir o fluxo de recuperação de senha
    Mas o fluxo de recuperação de senha não é apresentado
