# Frontend — Portal de Portabilidade de Convênio

[Repositório backend — port-conv](https://github.com/jackelinepaula/port-conv)

## Tecnologias utilizadas

- **React:** construção da interface e organização em componentes.
- **TypeScript:** tipagem estática para reduzir erros e tornar o código mais previsível.
- **Vite:** ferramenta de desenvolvimento e build da aplicação.
- **Bootstrap:** estilização da interface, utilização de componentes visuais e organização do layout.

## Como executar

### Pré-requisitos

- Node.js
- npm

### Instalação

Clone o repositório:

```bash
git clone https://github.com/jackelinepaula/port-conv-portal.git
```

Acesse a pasta do projeto:

```bash
cd port-conv-portal
```

Na raiz do repositório frontend, execute:

```bash
npm install
```

### Execução

O simulador da API Central está localizado no próprio repositório frontend.

**1. Inicie o simulador**

Na raiz do repositório frontend, abra um terminal e execute:

```bash
node mock-central.js
```

O simulador ficará disponível em:

```text
http://localhost:4000
```

**2. Inicie o frontend**

Em outro terminal, também na raiz do repositório frontend, execute:

```bash
npm run dev
```

Por padrão, o Vite disponibiliza a aplicação em:

```text
http://localhost:5173
```

**3. Inicie o backend**

O backend deve estar em execução e disponível em:

```text
http://localhost:8080
```

Para que todas as funcionalidades estejam disponíveis, os três processos (simulador, frontend e backend) precisam estar em execução.

## Organização do projeto

```text
src/
├── components/
│   ├── Agenda/
│   ├── DestinationAccount/
│   ├── Portability/
│   └── common/
├── hooks/
├── services/
├── types/
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

- **components:** componentes visuais da aplicação.
- **hooks:** gerenciamento dos estados e comportamentos das funcionalidades.
- **services:** comunicação com a API backend.
- **types:** definições de tipos utilizados pela aplicação.

## Decisões de implementação

- Organização da interface em componentes reutilizáveis, separando responsabilidades.
- Utilização de hooks próprios para organizar o estado e as operações relacionadas ao beneficiário e à portabilidade.
- Separação das chamadas HTTP em uma camada de serviços.
- Utilização de TypeScript para tipagem das requisições e respostas da API.
- Implementação de chave de idempotência (`Idempotency-Key`) na solicitação de portabilidade, permitindo que novas tentativas da mesma solicitação reutilizem a chave.
- Consulta automática do status da portabilidade a cada dois segundos enquanto a operação estiver pendente.
- Exibição dos estados da operação: pendente, confirmada ou rejeitada.
- Bloqueio dos campos durante o processamento da solicitação, evitando alterações nos dados enviados.

## Bibliotecas externas

| Biblioteca | Finalidade                           |
| ---------- | ------------------------------------ |
| React      | Construção da interface.             |
| TypeScript | Tipagem estática.                    |
| Vite       | Servidor de desenvolvimento e build. |
| Bootstrap  | Estilização e componentes visuais.   |

Não foram adicionadas bibliotecas específicas de gerenciamento de estado ou de requisições HTTP. A comunicação com a API é realizada utilizando a API nativa `fetch` do navegador.

## Utilização de IA

A IA foi utilizada como ferramenta de apoio durante o desenvolvimento, principalmente para:

- Apoiar a compreensão detalhada dos requisitos da demanda, esclarecendo dúvidas sobre regras e comportamentos esperados.
- Revisar o código e identificar possíveis melhorias.
- Auxiliar na implementação e correção de funcionalidades.

A IA foi utilizada como ferramenta de análise e sugestão de soluções. O direcionamento do desenvolvimento, a avaliação das sugestões e a validação das implementações ficaram sob minha responsabilidade.

Todas as decisões técnicas e de implementação foram tomadas por mim.

## Testes e validação

A validação do frontend foi realizada manualmente, utilizando os cenários disponibilizados pelo simulador da API Central:

- `BEN001`
- `BEN002`
- `BEN_ERRO`

Não foram adicionadas ferramentas de testes automatizados ao frontend.

## Melhorias futuras

- Adicionar validações dos campos do formulário, especialmente os relacionados aos dados da instituição bancária, garantindo o preenchimento correto e evitando informações inválidas.
- Adicionar testes automatizados de interface para validar os principais fluxos da aplicação.
- Evoluir a interface para torná-la mais intuitiva, com feedbacks mais claros durante as interações do usuário.
- Aprimorar a apresentação e o detalhamento das mensagens de erro, facilitando a compreensão dos problemas pelo usuário.
