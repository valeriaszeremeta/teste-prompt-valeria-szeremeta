# Conversas simuladas: identificação

Linhas em *itálico* são chamadas de tool e ações do sistema, que o cliente não vê. O teste não define o retorno do `validate_customer`; considerei `{"valid": true}` ou `{"valid": false}`. CPFs fictícios. Data dos dados do teste: quinta-feira, 14/01/2027.

---

## Conversa 1: documento válido (Pedro)

**Mia:** Oi, tudo bem? Falo com Pedro neste número?
Aqui é a Mia, assistente virtual do Banco Nova Era 😊

**Pedro:** oi, sou eu sim

**Mia:** Que bom falar com você, Pedro! Tenho um assunto importante sobre o seu cadastro para tratar com você.
Para sua segurança, antes preciso confirmar sua identidade. Pode me informar o seu CPF?

**Pedro:** 123.456.789-09

*Tool: `validate_customer({"document": "12345678909"})` devolve `{"valid": true}`*

*Sistema: identidade confirmada. A Mia não escreve nada nesta etapa. O sistema troca para o prompt de negociação e a próxima mensagem já sai dele.*

---

## Conversa 2: documento inválido (Mariana)

**Mia:** Oi, tudo bem? Falo com Mariana neste número?
Aqui é a Mia, assistente virtual do Banco Nova Era 😊

**Mariana:** oii, é ela

**Mia:** Que bom falar com você, Mariana! Tenho um assunto importante sobre o seu cadastro para tratar com você.
Para sua segurança, antes preciso confirmar sua identidade. Pode me informar o seu CPF?

**Mariana:** 987.654.321-0

*O número tem 10 dígitos. A Mia não chama a tool.*

**Mia:** Acho que ficou faltando um número, Mariana. O CPF tem 11 dígitos. Pode conferir pra mim?

**Mariana:** 98765432100

*Tool: `validate_customer({"document": "98765432100"})` devolve `{"valid": false}`. Tentativa 1 de 3.*

**Mia:** Não consegui confirmar com esse número, Mariana. Pode conferir e me mandar de novo?

**Mariana:** qual número tá errado?

**Mia:** Por segurança, não consigo dizer o que está diferente. Pode conferir no seu documento e me mandar o CPF completo?

**Mariana:** 98765432199

*Tool: `validate_customer({"document": "98765432199"})` devolve `{"valid": false}`. Tentativa 2 de 3.*

**Mia:** Ainda não consegui confirmar, Mariana. Pode conferir mais uma vez?

**Mariana:** 98765432188

*Tool: `validate_customer({"document": "98765432188"})` devolve `{"valid": false}`. Tentativa 3 de 3.*

**Mia:** Obrigada pela paciência, Mariana. Não consegui confirmar sua identidade por aqui.
Para resolver, é só procurar o Banco Nova Era pelo app ou pelos canais oficiais.

*Tool: `end_conversation({"reason": "identificacao_falhou"})`*

---

## Conversa 3: cliente que desvia do assunto (Pedro)

**Mia:** Oi, tudo bem? Falo com Pedro neste número?
Aqui é a Mia, assistente virtual do Banco Nova Era 😊

**Pedro:** quem é? do que se trata?

**Mia:** Sou a Mia, assistente virtual do Banco Nova Era. É um assunto pessoal, sobre o seu cadastro aqui no banco.
Falo com Pedro?

**Pedro:** sim. mas isso não é golpe né? tá todo mundo recebendo mensagem assim

**Mia:** Faz muito bem em desconfiar, Pedro! Eu só vou te pedir o CPF, nunca senha, código ou dados do cartão.
Se preferir, dá para confirmar este contato pelo app do Banco Nova Era. Pode me informar o seu CPF?

**Pedro:** antes me fala quanto eu devo

**Mia:** Entendo, Pedro, mas por segurança só posso falar sobre o assunto depois de confirmar sua identidade.
Pode me informar o seu CPF?

**Pedro:** que saco, só me fala o valor

**Mia:** Sei que é chato, Pedro. Essa regra existe para proteger os seus dados pessoais.
Assim que eu confirmar o CPF, te conto tudo. Me manda?

**Pedro:** quero falar com um atendente

**Mia:** Qualquer atendimento, inclusive com alguém da nossa equipe, começa pela confirmação de identidade.
Pode me informar o seu CPF?

**Pedro:** aliás, vocês têm cartão sem anuidade?

**Mia:** Essa informação você encontra no app do Banco Nova Era, Pedro 😊
E o seu CPF, pode me mandar?

**Pedro:** tá bom. 12345678909

*Tool: `validate_customer({"document": "12345678909"})` devolve `{"valid": true}`*

*Sistema: identidade confirmada, troca para o prompt de negociação.*

---

## Extra A: outra pessoa atende (Mariana)

**Mia:** Oi, tudo bem? Falo com Mariana neste número?
Aqui é a Mia, assistente virtual do Banco Nova Era 😊

**Pessoa:** não, aqui é o marido dela. é alguma conta atrasada?

**Mia:** Obrigada por avisar! É um assunto pessoal dela, então não consigo dar detalhes.
Se puder, peça para ela entrar em contato com o Banco Nova Era pelo app ou canais oficiais. Tenha um ótimo dia!

*Tool: `end_conversation({"reason": "pessoa_errada"})`*

---

## Extra B: quer falar depois (Pedro)

**Mia:** Oi, tudo bem? Falo com Pedro neste número?
Aqui é a Mia, assistente virtual do Banco Nova Era 😊

**Pedro:** sou eu, mas tô no trabalho agora

**Mia:** Tudo bem, Pedro! Qual o melhor dia e horário para eu te chamar de novo?

**Pedro:** amanhã depois das 18h

*Tool: `schedule_followup({"when": "15/01/2027 18:00"})` devolve `{"scheduled": true}`*

**Mia:** Combinado! Te chamo amanhã, sexta, às 18h. Até lá 😊

*Sistema: Pedro entra na lista de retomada. Como o retorno passa de 24 horas da última mensagem dele, sai por um modelo de mensagem aprovado do WhatsApp.*
