Feature: Login

  Scenario: Login com credenciais válidas
    Given o usuário acessa a página de login
    When ele informa as credenciais válidas
    Then ele deve ser autenticado com sucesso

  Scenario: Login com credenciais inválidas
    Given o usuário acessa a página de login
    When ele informa as credenciais inválidas
    Then ele deve visualizar uma mensagem de erro
