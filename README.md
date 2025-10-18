# 🎮 Secret Word Game

Um jogo envolvente de adivinhação de palavras construído com React + Vite, com múltiplos níveis de dificuldade, teclado virtual e integração com API.

## 🌟 Funcionalidades Principais

### 🎯 Mecânicas Básicas
- Sistema de adivinhação de palavras por categoria
- Pontuação progressiva (100 pontos por palavra)
- High Score salvo automaticamente (localStorage)
- Interface responsiva e amigável
- Feedback visual instantâneo

### 🆕 Funcionalidades Especiais

#### 🎚️ Níveis de Dificuldade
- 😊 **Fácil**: 5 vidas para errar
- 😐 **Normal**: 3 vidas para errar
- 😈 **Difícil**: 2 vidas para errar

#### ⌨️ Teclado Virtual
- Layout QWERTY intuitivo
- Perfeito para dispositivos móveis
- Desabilita automaticamente letras já utilizadas
- Design responsivo e adaptativo

#### 🔤 Sistema de Palavras Híbrido
- Banco de palavras local por categoria
- Integração com API do Dicionário Aberto
- 50% de chance de palavras online
- Sistema de fallback automático

## 🚀 Como Começar

1. Clone e instale as dependências:
```bash
git clone [url-do-repositório]
cd secretword-vite
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abra o jogo:
- Acesse http://localhost:5173 (ou a URL mostrada no terminal)
- Para melhor experiência mobile, use o IP local na sua rede

## � Como Jogar

1. **Iniciando**
   - Escolha seu nível de dificuldade na tela inicial
   - Observe o número de vidas disponível

2. **Durante o Jogo**
   - Use o teclado físico ou virtual para chutar letras
   - Acompanhe as letras já utilizadas
   - Fique de olho nas vidas restantes
   - Tente adivinhar baseado na categoria fornecida

3. **Pontuação**
   - Ganhe 100 pontos por palavra completa
   - Tente superar seu high score
   - Scores são salvos automaticamente

## 🛠️ Tecnologias Utilizadas

- ⚛️ **React 18**
  - Hooks (useState, useEffect, useCallback)
  - Gerenciamento de Estado
  - Componentização

- ⚡ **Vite**
  - Build rápido
  - Hot Module Replacement
  - Otimizações de produção

- 🎨 **CSS Moderno**
  - Flexbox/Grid
  - Animações
  - Design Responsivo

- 🔄 **Integração Externa**
  - Fetch API
  - LocalStorage
  - Dicionário Aberto API

## 🤝 Contribuindo

Sinta-se à vontade para:
- 🐛 Reportar bugs
- 💡 Sugerir novas funcionalidades
- 🔧 Enviar pull requests

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

---
Desenvolvido com 💙 e React