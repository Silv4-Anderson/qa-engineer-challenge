Feature: Fluxo de Checkout
  Como um usuario autenticado
  Quero adicionar produtos ao carrinho e finalizar a compra
  Para receber os itens escolhidos

  Background:
    Given que estou autenticado como "standard_user" com a senha "secret_sauce"
    And estou na pagina da loja

  Scenario: Compra completa com dados validos
    Given adiciono o produto "Sauce Labs Backpack" ao carrinho
    And adiciono o produto "Sauce Labs Bike Light" ao carrinho
    When acesso o carrinho de compras
    And clico em "Checkout"
    And preencho o formulario de entrega com nome "Joao" sobrenome "Silva" e cep "01310100"
    And clico em "Continue"
    Then devo ver o resumo do pedido com os produtos adicionados
    When clico em "Finish"
    Then devo ver a mensagem de confirmacao "Thank you for your order!"

  Scenario: Checkout sem primeiro nome
    Given adiciono o produto "Sauce Labs Backpack" ao carrinho
    When acesso o carrinho de compras
    And clico em "Checkout"
    And clico em "Continue" sem preencher nada
    Then devo ver erro de campo obrigatorio

  Scenario: Checkout sem sobrenome
    Given adiciono o produto "Sauce Labs Backpack" ao carrinho
    When acesso o carrinho de compras
    And clico em "Checkout"
    And preencho apenas o primeiro nome "Joao" e o cep "01310100"
    And clico em "Continue"
    Then devo ver erro de campo obrigatorio

  Scenario: Checkout com cep vazio
    Given adiciono o produto "Sauce Labs Backpack" ao carrinho
    When acesso o carrinho de compras
    And clico em "Checkout"
    And preencho nome "Joao" e sobrenome "Silva" sem cep
    And clico em "Continue"
    Then devo ver erro de campo obrigatorio
