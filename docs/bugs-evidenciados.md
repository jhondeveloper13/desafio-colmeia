# Bugs Evidenciados

| ID | Área | Cenário | Comportamento esperado | Comportamento obtido | Severidade | Status |
|---|---|---|---|---|---|---|
| BUG-001 | Login | Login com credenciais válidas | Usuário com credenciais válidas deveria acessar o dashboard sem mensagem de erro. | O sistema exibe a mensagem "Seu login está incorreto, quer continuar?" mesmo com credenciais válidas. | Alta | Aberto |
| BUG-002 | Login | Esqueci minha senha | Ao clicar em "Esqueceu sua senha?", o sistema deveria abrir fluxo de recuperação de senha. | Nenhum fluxo de recuperação é apresentado. | Média | Aberto |
| BUG-003 | Dashboard / Perfil | Perfil do usuário | Ao clicar no perfil "Candidato", o sistema deveria abrir opções do perfil. | O menu de perfil não abre opções visíveis. | Média | Aberto |
| BUG-004 | Dashboard / Logout | Logout | Usuário deveria conseguir encerrar a sessão por uma opção acessível de logout. | Não há opção de logout acessível porque o perfil não abre menu funcional. | Alta | Aberto |
| BUG-005 | Campanha / Colmeia Forms | Colmeia Forms | A página deveria apresentar conteúdo funcional para criação ou gestão de formulários. | A página é exibida sem conteúdo funcional aparente. | Média | Aberto |
