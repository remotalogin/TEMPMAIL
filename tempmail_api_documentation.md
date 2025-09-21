# Documentação da API TempMail

## Começando

Bem-vindo à API para Desenvolvedores do TempMail. Temos alguns ótimos recursos, como...

* Nenhuma chave de API necessária (para o nível gratuito)
* Domínios personalizados para usuários Plus Ultra
* E muito mais! Confira nossa [página de preços](https://tempmail.lol/pt/pricing) para mais informações.

Se não estiver usando uma biblioteca, todas as solicitações POST devem ter o cabeçalho Content-Type definido como application/json!

## Tipos de API

### Email

Um objeto de email, que é retornado quando você verifica sua caixa de entrada.

| Nome | Tipo | Descrição |
| --- | --- | --- |
| from | string | O remetente do email |
| to | string | O destinatário (seu email temporário) |
| subject | string | Assunto do email |

# Criar Caixa de Entrada

O método Criar Caixa de Entrada pode ser usado com GET ou POST. O método POST permite que você personalize opções, como o prefixo e domínio da caixa de entrada.

O método GET atualmente existe apenas por motivos de legado.

POST /v2/inbox/create

```python
from TempMail import TempMail
tmp = TempMail("optional-api-key")

inb = tmp.createInbox()

# Or... use a prefix
inb = tmp.createInbox(prefix = "joe")

# You can use a setup custom domain here
inb = tmp.createInbox(domain = "mycustomdomain.com", prefix = "optional")
```

## Corpo

| Parâmetro | Tipo | Descrição | Padrão |
| --- | --- | --- | --- |
| domain | ?string | O domínio da caixa de entrada, ou aleatório. Pode ser um domínio personalizado. | null |
| prefix | ?string | O prefixo da caixa de entrada, ou aleatório. | null |

## Resposta (201)

| Nome | Tipo | Descrição |
| --- | --- | --- |
| address | string | O endereço de email da caixa de entrada. |
| token | string | O token da caixa de entrada. |

## Buscar Emails

Busque emails usando o token recebido quando o email foi criado. Se você perder seu token, não poderá mais acessar o email, a menos que seja um domínio personalizado.

GET /v2/inbox

### Consulta

| Parâmetro | Tipo | Descrição | Padrão |
| --- | --- | --- | --- |
| token | string | O token usado para acessar a caixa de entrada | null |

### Resposta (200)

| Nome | Tipo | Descrição |
| --- | --- | --- |
| emails | Email[] | O array de emails recebidos do servidor |
| expired | boolean | Verdadeiro se a caixa de entrada estiver expirada (veja vida útil da caixa de entrada) |

### Exemplo de uso em Python:
```python
from TempMail import TempMail
tmp = TempMail("optional-api-key")

inb = tmp.createInbox()

emails = tmp.getEmails(inb.token)

print("Emails:")

for email in emails:
    print("\tSender: " + email.sender)
    print("\tRecipient: " + email.recipient)
    print("\tSubject: " + email.subject)
    print("\tBody: " + email.body)
    print("\tHTML: " + str(email.html)) # may be None
    print("\tDate: " + str(email.date)) # Unix timestamp in milliseconds
```
