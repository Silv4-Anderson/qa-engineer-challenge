Feature: Autenticacao de Usuario
  Como um usuario do sistema
  Quero realizar login na aplicacao
  Para acessar as funcionalidades protegidas

  Background:
    Given que estou na pagina de login

  Scenario: Login com credenciais validas
    When preencho o campo de usuario com "standard_user"
    And preencho o campo de senha com "secret_sauce"
    And clico no botao de login
    Then devo ser redirecionado para o dashboard

  Scenario: Login e navegacao ao catalogo de produtos
    When preencho o campo de usuario com "standard_user"
    And preencho o campo de senha com "secret_sauce"
    And clico no botao de login
    Then devo ser redirecionado para o dashboard
    And devo ver a listagem de produtos

  Scenario: Login com senha incorreta
    When preencho o campo de usuario com "standard_user"
    And preencho o campo de senha com "senhaerrada"
    And clico no botao de login
    Then devo ver mensagem de erro de autenticacao
    And devo permanecer na pagina de login

  Scenario: Login com usuario inexistente
    When preencho o campo de usuario com "usuario_inexistente"
    And preencho o campo de senha com "qualquersenha"
    And clico no botao de login
    Then devo ver mensagem de erro de autenticacao
    And devo permanecer na pagina de login

  Scenario: Login com campos em branco
    When clico no botao de login
    Then devo ver mensagem de erro de autenticacao
    And devo permanecer na pagina de login
