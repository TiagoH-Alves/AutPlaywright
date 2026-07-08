# language: pt
@frontend @cadastro
Funcionalidade: Cadastro de Usuário na SaúdeAmiga

  Contexto: Acessar a página de cadastro
    Dado que o usuário acessa a página de cadastro

  @smoke
  Cenário: Realizar um cadastro com sucesso
    Quando o usuário preenche o nome "João"
    E preenche o sobrenome "Silva"
    E preenche o CPF "123.456.789-00"
    E preenche a data de nascimento "15/08/1990"
    E preenche o e-mail "joao.silva@teste.com"
    E preenche o telefone "11987654321"
    E preenche o CEP "01001-000"
    E preenche o endereço "Praça da Sé, s/n"
    E seleciona o estado "São Paulo"
    E seleciona a cidade "São Paulo"
    E seleciona o sexo "Masculino"
    E seleciona o contato preferencial "E-mail"
    E anexa um documento
    E clica no botão Enviar
    Então o sistema exibe a mensagem de sucesso "Cadastro realizado com sucesso."

  @regression
  Cenário: Tentar realizar um cadastro sem preencher os campos obrigatórios
    Quando o usuário clica no botão Enviar
    Então o sistema exibe a mensagem de erro "Valide os campos obrigatórios!"
