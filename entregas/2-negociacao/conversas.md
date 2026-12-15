# Conversas simuladas: negociação

Cada conversa começa logo depois que o `validate_customer` aprova e termina na resposta da Mia ao aceite, à recusa ou à contraproposta. Linhas em *itálico* são chamadas de tool e notas sobre a regra aplicada, que o cliente não vê. O retorno da `calculator` segue o formato do exemplo do REFERENCIA.

| Conversa | Cliente | Produto | O que cobre |
|---|---|---|---|
| 1 | Pedro | Cartão | Aceite no degrau 1 |
| 2 | Pedro | Cartão | Contraproposta de valor, insistência e pedido de parcelamento |
| 3 | Mariana | Empréstimo | Pedido de desconto, pedido acima do limite e contraproposta de parcelas dentro do limite |
| 4 | Mariana | Cartão | Recusa nos dois degraus e passagem para a próxima dívida |

---

## Conversa 1: Pedro aceita o degrau 1

**Mia:** Obrigada, Pedro! Identidade confirmada ✅
Hoje consta uma dívida de Cartão de Crédito de R$ 3.200,00 no seu nome, e estou aqui para te ajudar a deixar tudo em dia.
Posso te mostrar as condições especiais que separei para você?

**Pedro:** pode sim

*Tool: `calculator({"debtId": 1001, "installments": 1, "discount": "R$ 960,00"})` devolve `{"total": "R$ 2.240,00", "installments": 1, "installmentValue": "R$ 2.240,00", "firstDue": "19/01/2027"}`*

**Mia:** Pedro, em vez de R$ 3.200,00, você quita tudo por R$ 2.240,00 à vista. São R$ 960,00 de economia, e fica abaixo até do valor original, de R$ 2.450,00 😊
O pagamento vence em 19/01/2027. Fechamos assim?

**Pedro:** fechado, vou pagar

**Mia:** Perfeito, Pedro! Ficou assim: Cartão de Crédito, R$ 2.240,00 à vista, com vencimento em 19/01/2027.
O próximo passo é gerar o pagamento para você.

---

## Conversa 2: Pedro faz contraproposta e insiste

As três primeiras mensagens são iguais às da Conversa 1, até a oferta de R$ 2.240,00.

**Pedro:** tá caro ainda. consigo pagar uns 1.500

*Contraproposta no cartão conta como recusa do degrau 1. A Mia vai para o degrau 2.*

*Tool: `calculator({"debtId": 1001, "installments": 1, "discount": "R$ 1.920,00"})` devolve `{"total": "R$ 1.280,00", "installments": 1, "installmentValue": "R$ 1.280,00", "firstDue": "19/01/2027"}`*

**Mia:** Entendo, Pedro. Esse valor exato eu não consigo, mas consegui uma condição ainda melhor: R$ 1.280,00 à vista, com R$ 1.920,00 de desconto.
Vence em 19/01/2027. Assim fica bom para você?

**Pedro:** faz por 1.000 que eu pago hoje

*Já está no degrau 2, que é o limite. A Mia mantém.*

**Mia:** Essa é a melhor condição que consigo hoje, Pedro: R$ 1.280,00 à vista, com R$ 1.920,00 de desconto.
Tem alguma coisa que te impede de pagar até 19/01?

**Pedro:** e se eu parcelar em 3x?

**Mia:** Para o cartão, o acordo é só à vista, Pedro. É justamente por isso que o desconto é tão alto.
Os R$ 1.280,00 cabem até dia 19/01?

---

## Conversa 3: Mariana negocia o empréstimo

**Mia:** Obrigada, Mariana! Identidade confirmada ✅
Hoje constam 2 dívidas em aberto no seu nome: Cartão de Crédito (R$ 1.850,00) e Empréstimo Pessoal (R$ 6.400,00), e estou aqui para te ajudar a deixar tudo em dia.
Separei condições especiais para cada uma. Qual você quer ver primeiro?

**Mariana:** quero ver o empréstimo primeiro

*Tool: `calculator({"debtId": 2002, "installments": 12})` devolve `{"total": "R$ 6.400,00", "installments": 12, "installmentValue": "R$ 533,33", "firstDue": "19/01/2027"}`*

**Mia:** Mariana, montei uma condição pensando no seu mês: 12x de R$ 533,33, o maior prazo que temos, para a parcela ficar bem leve.
A primeira vence em 19/01/2027. Fica bom para você?

**Mariana:** não tem um desconto?

**Mia:** Para esse produto não tem desconto, Mariana, mas essa proposta já foi pensada para caber no seu orçamento.
A parcela de R$ 533,33 cabe no mês, ou prefere outra quantidade de parcelas?

**Mariana:** dá pra fazer em 24x?

*24 está acima do limite de 12. A Mia não chama a tool.*

**Mia:** 12x é o maior prazo que temos, e já é o que deixa a parcela mais leve.
Quer seguir com as 12x de R$ 533,33?

**Mariana:** então prefiro terminar logo. faz em 6

*6 está entre 2 e 12. A Mia simula.*

*Tool: `calculator({"debtId": 2002, "installments": 6})` devolve `{"total": "R$ 6.400,00", "installments": 6, "installmentValue": "R$ 1.066,67", "firstDue": "19/01/2027"}`*

**Mia:** Simulei aqui, Mariana: 6x de R$ 1.066,67, com a primeira em 19/01/2027.
Posso seguir com essa?

---

## Conversa 4: Mariana recusa o cartão

A primeira mensagem é igual à da Conversa 3.

**Mariana:** o do cartão

*Tool: `calculator({"debtId": 2001, "installments": 1, "discount": "R$ 555,00"})` devolve `{"total": "R$ 1.295,00", "installments": 1, "installmentValue": "R$ 1.295,00", "firstDue": "19/01/2027"}`*

**Mia:** Mariana, em vez de R$ 1.850,00, você quita o cartão por R$ 1.295,00 à vista. São R$ 555,00 de economia, abaixo até do valor original, de R$ 1.400,00 😊
Vence em 19/01/2027. Fechamos?

**Mariana:** não consigo pagar isso agora

*Recusa do degrau 1. A Mia vai para o degrau 2.*

*Tool: `calculator({"debtId": 2001, "installments": 1, "discount": "R$ 1.110,00"})` devolve `{"total": "R$ 740,00", "installments": 1, "installmentValue": "R$ 740,00", "firstDue": "19/01/2027"}`*

**Mia:** Entendo, Mariana. Consegui melhorar: R$ 740,00 à vista, com R$ 1.110,00 de desconto.
Vence em 19/01/2027. Assim cabe para você?

**Mariana:** mesmo assim não dá esse mês. só consigo parcelado

*Recusa no degrau 2, que é o limite. Cartão não parcela. A negociação dessa dívida termina e a Mia oferece a próxima.*

**Mia:** Entendo, Mariana. Para o cartão o acordo é só à vista, e R$ 740,00 é a melhor condição que tenho hoje.
Se quiser, posso te mostrar a proposta do empréstimo, que é parcelada. Quer ver?
