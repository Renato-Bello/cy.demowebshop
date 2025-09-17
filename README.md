# cy.demowebshop (Cypress E2E)

Automação E2E do site **[Demo Web Shop](https://demowebshop.tricentis.com/)** usando **Cypress**, com **Page Objects**, **Fixtures** e **Custom Commands**.  
Projeto didático para treinar testes end‑to‑end modernos.

---

## ✅ Escopo dos testes

### Login (`cypress/e2e/login.cy.js`)
- Login **com sucesso** (valida e‑mail logado no header)
- E‑mail **em branco**
- **Formato de e‑mail inválido**
- **Senha em branco**
- **Senha inválida**
- Mensagens validadas com seletores da página de login (summary e itens de erro)

### Catálogo & Produtos
- Navegação por **categoria** e **subcategoria** (COMPUTERS → Desktops, JEWELRY, etc)
- Escolha e abertura de **produtos** pelo grid

### Carrinho (`cypress/e2e/cart.cy.js`)
- **Adicionar produtos** ao carrinho (ex.: *Simple Computer*, *Create Your Own Jewelry*)
- **Validar** nomes dos produtos adicionados
- **Remover todos os produtos** (seleciona todos os checkboxes e clica *Update shopping cart*)
- **Carrinho vazio**: valida mensagem “Your Shopping Cart is empty!”
- **Obrigatórios** de produto: valida que não adiciona quando falta preencher campos

### Sessão
- **Logout** (valida URL da home)
- **Troca de senha** (`cypress/e2e/trocaSenha.cy.js`): altera senha → sai → entra com nova senha → volta à senha original

---

## 🗂️ Estrutura do projeto

```
cypress/
  e2e/
    cart.cy.js
    login.cy.js
    logout.cy.js
    trocaSenha.cy.js
  fixtures/
    login.json               # { email, password }
  support/
    commands/
      cart.commands.js
      catalog.commands.js
      common.commands.js
      login.commands.js
      menu.commands.js
      product.commands.js
    pages/
      cart.page.js
      catalog.page.js
      home.page.js
      login.page.js
      menu.page.js
      product.page.js
    e2e.js                   # importa todos os commands
cypress.config.js
package.json
yarn.lock
.yarn/                       # Yarn Berry (PnP)
.pnp.cjs / .pnp.loader.mjs
```

## 🧩 Principais **Custom Commands**

> Os comandos ficam em `cypress/support/commands/*.js` e são carregados por `cypress/support/e2e.js`.

### Comuns (`common.commands.js`)
- `acessarHome()` – `cy.visit('/')`
- `validarUrl(urlEsperada)` – URL **igual**
- `validarUrlContem(pedaco)` – URL **contém**
- `contaLogadaDeveSer(email)` – valida o e‑mail no header
- `acessarMenu()` – abre a página de conta

### Login (`login.commands.js`)
- `preencherDadosLogin(email, password)` – acessa login e envia formulário
- `validarLogin(emailEsperado)` – usa `contaLogadaDeveSer`
- `validarMsgLoginInvalido(msg)` – summary de erro
- `validarMsgLoginUsuarioInvalido(msg)` – item de erro (lista)
- `validarObrigatoriedadeEmail(msg)` – mensagem de campo obrigatório

### Catálogo (`catalog.commands.js`)
- `selecionarCategoria(nome)` – menu superior
- `selecionarSubcategoria(nome)` – links dentro da página
- `selecionarProduto(nome)` – pelo **grid** de produtos

### Produto/Configuração (`product.commands.js`)
- `adicionarProdutoAoCarrinho(prefs = {})` – preenche opções (ex.: `processor`, `ram`, `hdd`, `software`, campos de texto como comprimento da joia etc.) e adiciona ao carrinho.  
  Helpers internos tratam seleção por **rótulo** (`dt > label`) e campos de texto.

### Carrinho (`cart.commands.js`)
- `selecionarTodosProdutosDoCarrinho()` – marca todos checkboxes de *remove-from-cart*
- `removerTodosOsProdutosDoCarrinho()` – seleciona todos e clica *Update shopping cart*
- `validarCarrinhoVazio(msg = 'Your Shopping Cart is empty!')`
- `validarProdutosAdicionadosCarrinho(...nomes)` – verifica nomes na página

### Menu / Conta (`menu.commands.js`)
- `alterarSenha(senhaAtual, novaSenha, confirmaNovaSenha)` – preenche formulário de **Change password** e envia

---

## 🧱 Page Objects (principais seletores)

### `home.page.js`
- `topMenu()` – `.top-menu`
- `headerAccount()` – `.header-links > ul > :nth-child(1) > .account`
- `logout()` – `.ico-logout`
- `menu()` – link para página de conta

### `login.page.js`
- `linkLogin()` – `.ico-login`
- `email()` – `[name="Email"]`
- `password()` – `[name="Password"]`
- `submit()` – `form .buttons > .button-1`
- `errorSpan()` – `.validation-summary-errors > span`
- `errorItem()` – `.validation-summary-errors > ul > li`
- `emailReq()` – `.field-validation-error > span`

### `catalog.page.js`
- `page()` – `.page`
- `productGrid()` – `.product-grid`

### `product.page.js`
- `root()` – `.product-essential`
- `addToCartBtn()` – `input[value="Add to cart"], .add-to-cart-button`
- `attributesBox()` – `.attributes, .overview`
- `errorBox()` – `.bar-notification.error .content, .validation-summary-errors, .message-error`

### `cart.page.js`
- `table()` – `table.cart`
- `removeCheckboxes()` – checkboxes de remover (ex.: `input[name^="removefromcart"]`)
- `updateButton()` – botão **Update shopping cart**
- `summary()` – `.order-summary-content`

### `menu.page.js`
- `mudarSenha()` – link *Change password* (ex.: `:nth-child(7) > .inactive`)
- `clicarMudarSenha()` – `.buttons > .button-1`

---

## 🔧 Requisitos

- **Node.js** 18+  
- **Yarn** (Berry) – o projeto usa **PnP** (`.yarn/`, `.pnp.cjs`)  
- **Cypress** 13+

> Dica: mantenha **apenas** `yarn.lock` (não use `package-lock.json`).

---

## ⚙️ Configuração (já no projeto)

`cypress.config.js` (dos prints):
```js
module.exports = {
  e2e: {
    setupNodeEvents(on, config) { },
    baseUrl: 'https://demowebshop.tricentis.com',
    viewportWidth: 1920,
    viewportHeight: 1080,
  },
}
```

Fixture (`cypress/fixtures/login.json`):
```json
{
  "dadosLogin": {
    "name": "Demo Web Shop",
    "email": "seu-email@exemplo.com",
    "password": "sua-senha"
  }
}
```
> Não suba credenciais reais para repositórios públicos.

---

## 🚀 Instalação

Com **Yarn** (recomendado):
```bash
yarn
```

Com **npm** (se preferir):
```bash
npm install
```

---

## ▶️ Execução

**UI interativa:**
```bash
yarn cypress open
# ou
npx cypress open
```

**Headless (terminal/CI):**
```bash
yarn cypress run
# ou
npx cypress run
```

**Rodar um spec específico:**
```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
```

Sugestão de scripts no `package.json`:
```json
{
  "scripts": {
    "test:ui": "cypress open",
    "test:run": "cypress run"
  }
}
```

---

## 🧪 Exemplos de uso

**Login ok**
```js
beforeEach(() => {
  cy.acessarHome()
})
it('login realizado com sucesso', () => {
  const usuario = loginData.dadosLogin
  cy.preencherDadosLogin(usuario.email, usuario.password)
  cy.validarLogin(usuario.email)
})
```

**Adicionar e validar no carrinho**
```js
cy.selecionarCategoria('COMPUTERS')
cy.selecionarSubcategoria('Desktops')
cy.selecionarProduto('Simple Computer')
cy.adicionarProdutoAoCarrinho({ processor: 'Slow' })

cy.selecionarCategoria('JEWELRY')
cy.selecionarProduto('Create Your Own Jewelry')
cy.adicionarProdutoAoCarrinho({ lengthCm: '17' })

cy.visit('/cart')
cy.validarProdutosAdicionadosCarrinho('Simple Computer', 'Create Your Own Jewelry')
```

**Remover tudo do carrinho**
```js
cy.visit('/cart')
cy.selecionarTodosProdutosDoCarrinho()
cy.contains('input[type="submit"], button', 'Update shopping cart').click()
cy.validarCarrinhoVazio()
```

**Trocar senha e voltar**
```js
cy.acessarMenu()
cy.alterarSenha('SenhaAtual', 'NovaSenha', 'NovaSenha')
cy.get('.ico-logout').click()
// login novamente com a nova senha...
// depois repita para voltar à senha original
```

---

## 🧰 CI (opcional – GitHub Actions)

```yaml
name: e2e
on: [push, pull_request]
jobs:
  cypress:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - uses: oven-sh/setup-bun@v1 # opcional, se preferir npm/yarn, remova
        if: ${{ false }}
      - run: yarn --frozen-lockfile
      - run: yarn cypress run
        env:
          CYPRESS_BASE_URL: https://demowebshop.tricentis.com
```

---

## 📄 Licença

Uso educacional/demonstração para automação E2E com Cypress.
