
# 🟦TypeScript User API

API RESTful para gerenciamento de usuários, com autenticação JWT, escrita em TypeScript e seguindo boas práticas de código limpo e modular.


## ⚙️Tecnologias

**Linguagem/Framework:** TypeScript + Express

**Banco de Dados:** PostgreSQL

**ORM:** TypeORM

**Validação:** Zod

**Autenticação/Criptografia:** JWT, bcryptjs

**Documentação de API:** Swagger (swagger-jsdoc + swagger-ui-express)

**Outras:** dotenv, reflect-metadata

## 📝Requisitos
**Node.js >= 18**

**PostgreSQL rodando localmente**
## ▶️Rodando localmente

**Clonar repositório e entrar na pasta do projeto**

```bash
  git clone https://github.com/sofialeals typescript-user-api.git

  cd typescript-user-api
```

**Instalar dependências**

```bash
  npm install

```

**Configurar variáveis de ambiente**

* Crie um arquivo do tipo *`.env`* na raiz do projeto;
* Cole o conteúdo abaixo e altere as variáveis de acordo com a conexão do seu banco de dados;

*Importante:* é importante definir o ambiente em NODE_ENV (***development*** ou ***production***) para garantir que o banco será iniciado corretamente.
```bash
  PORT=3000
  NODE_ENV=enviroment
  JWT_SECRET=sua_senha_secreta

  DB_HOST=localhost
  DB_PORT=5432
  DATABASE_USERNAME=seu_usuario
  DATABASE_PASSWORD=sua_senha
  DATABASE_NAME=nome_do_banco
```

**Sincronizar o banco de dados**

```bash
  npm run typeorm:sync
```

**Rodar a aplicação (Modo Desenvolvimento)**

```bash
  npm run dev
```

**Rodar a aplicação (Modo Produção)**

```bash
  npm run build
  npm start
```

A aplicação estará rodando em:

***[http://localhost:3000/](http://localhost:3000/)***

## 📡Endpoints da API

#### 🔒Autenticação

| Método   | Rota       | Descrição                           |
| :---------- | :--------- | :---------------------------------- |
| `POST` | `/auth/login` | Login e retorno de JWT |

#### 👤Usuários

| Método   | Rota       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `POST`      | `/users` | Criação de usuario |
| `GET`      | `/users` | Listagem de usuários |
| `GET`      | `/users/:id` | Busca de usuário por ID |
| `PUT`      | `/users/:id` | Atualização de nome e/ou email |
| `DELETE`      | `/users/:id` | Remoção de usuário |
| `PATCH`      | `/users/:id/password` | Alteração de senha |




## 📖Documentação Swagger

[http://localhost:3000/docs](http://localhost:3000/docs)