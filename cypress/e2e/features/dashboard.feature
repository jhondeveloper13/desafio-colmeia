# language: pt

@dashboard
Funcionalidade: Dashboard e perfil do usuário
  Como usuário autenticado
  Quero acessar opções do meu perfil
  Para gerenciar minha sessão

  Contexto:
    Dado que estou autenticado no sistema

  @dashboard @perfil @bug
  Cenário: Menu de perfil do usuário não abre opções
    Quando clico no botão de perfil "Candidato"
    Então o sistema deveria exibir as opções do perfil
    E deveria exibir a opção de logout
    Mas nenhuma opção é exibida

  @dashboard @logout @bug
  Cenário: Usuário não consegue realizar logout pelo perfil
    Quando tento acessar as opções do perfil
    Então deveria existir uma opção para sair do sistema
    Mas a opção de logout não está disponível
