Feature: Navegacao Estruturada
  Como um usuario autenticado
  Quero navegar entre as secoes da aplicacao
  Para acessar o conteudo desejado

  Background:
    Given que estou autenticado como "standard_user" com a senha "secret_sauce"
    And estou na pagina da loja

  Scenario: Navegar do dashboard para o carrinho
    When acesso o carrinho de compras
    Then a URL deve conter "/cart.html"

  Scenario: Navegar para detalhes de um produto
    When clico no produto "Sauce Labs Backpack"
    Then a URL deve conter "/inventory-item.html"
    And devo ver o nome do produto na pagina

  Scenario: Retornar para a loja a partir do carrinho
    When acesso o carrinho de compras
    And clico em continuar comprando
    Then a URL deve conter "/inventory.html"
