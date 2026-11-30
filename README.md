# Dev Burguer Interface

Interface web do sistema Dev Burguer, construída com React e Vite. O projeto oferece área pública para cadastro, login, catálogo, carrinho e checkout, além de uma área administrativa para acompanhar pedidos e gerenciar produtos.

## Funcionalidades

- Cadastro e login de usuários
- Navegação por categorias e produtos
- Produtos em destaque e ofertas
- Carrinho de compras persistido no contexto da aplicação
- Finalização de compra com Stripe
- Área administrativa para pedidos
- Área administrativa para cadastro e edição de produtos
- Layout responsivo

## Tecnologias Utilizadas

- React 19
- Vite
- React Router DOM
- styled-components e Emotion
- Material UI
- React Hook Form
- Yup
- Axios
- Stripe.js e React Stripe.js
- Swiper
- React Toastify
- Biome

## Pré-requisitos

- Node.js 20.19+ ou 22.12+
- pnpm
- API Dev Burguer em execução
- Conta Stripe com chave publicável de teste para o checkout

## Instalação e Configuração

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/EduardoMatos08/dev-burguer-interface.git
cd dev-burguer-interface
pnpm install
```

### Conexão com a API

A base da API está configurada em `src/services/api.js`:

```js
baseURL: "http://localhost:3001";
```

Altere esse endereço quando a API estiver hospedada em outro domínio.

### Configuração do Stripe

A chave publicável do Stripe está configurada em `src/config/stripeConfig.js`. Substitua o valor pelo seu próprio identificador público de ambiente de teste:

```js
loadStripe("pk_test_sua_chave_publica");
```

Não utilize uma chave secreta no frontend. A chave secreta deve permanecer na API.

## Como Usar

Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

Por padrão, a aplicação estará disponível em `http://localhost:5173`.

Com o frontend e a API em execução, acesse:

- `/cadastro` - criação de conta
- `/login` - autenticação
- `/` - página inicial
- `/menu` - catálogo
- `/carrinho` - itens selecionados
- `/checkout` - pagamento
- `/admin/pedidos` - gerenciamento de pedidos
- `/admin/produtos` - listagem de produtos
- `/admin/novo-produto` - cadastro de produto
- `/admin/editar-produto` - edição de produto

O token recebido pela API é armazenado no `localStorage` e enviado automaticamente no header `Authorization` das requisições autenticadas.

## Scripts Disponíveis

- `pnpm dev` - inicia o servidor de desenvolvimento
- `pnpm build` - gera a versão de produção em `dist/`
- `pnpm preview` - serve localmente o build de produção
- `pnpm lint` - executa o Biome sobre o projeto

## Estrutura do Projeto

```text
src/
├── assets/
├── components/       # Componentes reutilizáveis
├── config/           # Configuração do Stripe
├── containers/       # Telas públicas e administrativas
├── hooks/            # Contextos de usuário e carrinho
├── layout/           # Estruturas das áreas pública e administrativa
├── routes/           # Configuração de rotas
├── services/         # Cliente Axios da API
├── styles/           # Estilos globais e tema
├── utils/            # Utilidades compartilhadas
└── main.jsx          # Ponto de entrada da aplicação
```

## Projetos Relacionados

- [Dev Burguer API](https://github.com/EduardoMatos08/dev-burguer-api)

## Autor

Eduardo Camargo de Matos