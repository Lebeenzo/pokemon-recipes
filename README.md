# 🎮 Pokémon Receitas

Aplicativo React Native com Expo para descobrir e criar receitas do mundo Pokémon!

---

## 📦 Versões dos Pacotes

| Pacote | Versão |
|---|---|
| Node.js | **20.x** (compatível com 18+) |
| expo | ~51.0.0 |
| expo-router | ~3.5.0 |
| react | 18.2.0 |
| react-native | 0.74.5 |
| react-native-web | ~0.19.10 |
| expo-linear-gradient | ~13.0.2 |
| @expo/vector-icons | ^14.0.0 |
| react-native-safe-area-context | 4.10.5 |
| react-native-screens | ~3.31.1 |

---

## 🚀 Como Rodar

### 1. Pré-requisitos

```bash
# Verifique se tem Node.js instalado (versão 20 recomendada)
node --version   # deve mostrar v20.x.x

# Verifique npm
npm --version
```

### 2. Instalar dependências

```bash
# Entre na pasta do projeto
cd pokemon-recipes

# Instale todas as dependências
npm install
```

### 3. Rodar o projeto

#### 🌐 Web (mais fácil para testar)
```bash
npm run web
# ou
npx expo start --web
```
Abrirá no navegador em: **http://localhost:8081**

#### 📱 Android (precisa do Android Studio ou dispositivo físico)
```bash
npm run android
# ou
npx expo start --android
```

#### 🍎 iOS (apenas macOS com Xcode)
```bash
npm run ios
# ou
npx expo start --ios
```

#### 📲 Expo Go (teste no celular sem cabo)
```bash
npx expo start
```
Escaneie o QR code com o app **Expo Go** (disponível na App Store / Google Play).

---

## 📁 Estrutura de Arquivos

```
pokemon-recipes/
├── app/
│   ├── _layout.jsx         ← Layout raiz (configuração de navegação)
│   ├── index.jsx           ← Tela inicial (lista de receitas)
│   └── details.jsx         ← Tela de detalhes da receita
│
├── components/
│   ├── Navbar.jsx          ← Barra de navegação superior
│   ├── Footer.jsx          ← Rodapé simples
│   ├── RecipeCard.jsx      ← Cartão de receita (na tela inicial)
│   ├── RarityBadge.jsx     ← Badge de raridade colorido
│   └── CreateRecipeModal.jsx ← Modal para criar nova receita
│
├── constants/
│   ├── recipes.js          ← Dados das receitas iniciais + raridades
│   ├── theme.js            ← Cores, espaçamentos, bordas
│   └── storage.js          ← Utilitário de persistência (localStorage web)
│
├── app.json                ← Configuração do Expo
├── babel.config.js         ← Configuração do Babel
├── metro.config.js         ← Configuração do Metro bundler
├── package.json            ← Dependências e scripts
└── README.md               ← Este arquivo!
```

---

## ✨ Funcionalidades

### Tela Inicial
- **Cards de receitas** com imagem do Pokémon, nome, descrição e raridade
- **Sistema de raridade** (Comum → Incomum → Raro → Épico → Lendário) com cores únicas
- **Filtro por raridade** via chips horizontais
- **Stats bar** mostrando total de receitas, lendárias e Pokémons
- **Botão "Ver Receita"** em cada card
- **FAB (+)** para criar nova receita
- **Grid responsivo**: 1 coluna (mobile), 2 colunas (tablet), 3 colunas (desktop)

### Tela de Detalhes
- **Imagem grande** do Pokémon
- **Tabs** separando Ingredientes e Modo de Preparo
- **Metadados** (tempo, porções, quantidade de ingredientes)
- **Passo a passo** numerado e colorido pela raridade

### Criar Nova Receita
- **Modal deslizante** de baixo
- Seleção de **Pokémon** (12 opções)
- Seleção de **Raridade** (5 níveis)
- Seleção de **Tipo** (8 tipos)
- Campos de **ingredientes e preparo** em texto livre
- **Persistência** no localStorage (web) ou memória (mobile)

---

## 🧩 Componentes React Native Utilizados

| Componente | Onde é usado |
|---|---|
| `View` | Em todos os arquivos (estrutura) |
| `Text` | Em todos os arquivos (textos) |
| `Image` | RecipeCard, details.jsx (foto do Pokémon) |
| `ScrollView` | index.jsx, details.jsx, modal |
| `TouchableOpacity` | Todos os botões e chips |
| `TextInput` | CreateRecipeModal (campos do formulário) |
| `Modal` | CreateRecipeModal |
| `FlatList` | Alternativa ao grid na home |
| `useWindowDimensions` | Layout responsivo web/mobile |
| `Platform` | Estilos específicos por plataforma |

---

## 🎨 Design

- **Tema**: Dark mode com palette roxo escuro + vermelho vibrante
- **Tipografia**: Serif para títulos, Sans-serif para corpo
- **Cores de raridade**: Cinza → Verde → Azul → Roxo → Laranja (como cards TCG!)
- **Layout adaptativo**: Funciona em qualquer tamanho de tela
