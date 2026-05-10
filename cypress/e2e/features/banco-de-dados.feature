# language: pt

@banco-de-dados
Funcionalidade: Banco de dados da campanha
  Como usuário autenticado
  Quero gerenciar bancos de dados de campanha
  Para manter as bases utilizadas nas ações

  Contexto:
    Dado que estou autenticado no sistema
    E acesso o menu Campanha
    E acesso a opção Banco de dados

  @campanha @banco-de-dados @regression
  Cenário: Adicionar banco de dados
    Quando adiciono um novo banco de dados com nome "Banco QA Automatizado"
    Então o banco de dados "Banco QA Automatizado" deve ser exibido na listagem

  @campanha @banco-de-dados @regression
  Cenário: Remover banco de dados
    Dado que existe um banco de dados chamado "Banco QA Automatizado"
    Quando removo o banco de dados "Banco QA Automatizado"
    Então o banco de dados "Banco QA Automatizado" não deve ser exibido na listagem
