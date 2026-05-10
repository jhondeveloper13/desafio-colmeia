# language: pt

@campanha
Funcionalidade: Menu Campanha
  Como usuário autenticado
  Quero navegar nas opções de campanha
  Para acessar banco de dados e formulários

  Contexto:
    Dado que estou autenticado no sistema
    E acesso o menu Campanha

  @campanha @smoke
  Esquema do Cenário: Validar navegação das opções do menu Campanha
    Quando clico na opção "<opcao>"
    Então devo visualizar o título "<titulo_esperado>"

    Exemplos:
      | opcao          | titulo_esperado |
      | Banco de dados | Banco de dados  |
      | Colmeia Forms  | Colmeia Forms   |

  @campanha @bug
  Cenário: Página Colmeia Forms é exibida sem conteúdo funcional
    Quando clico na opção "Colmeia Forms"
    Então devo visualizar o título "Colmeia Forms"
    E a página deveria apresentar conteúdo funcional
    Mas a página é exibida vazia
