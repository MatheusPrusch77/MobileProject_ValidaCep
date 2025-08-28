# 📍 Consulta de CEP - App Mobile

Um aplicativo React Native moderno para consulta de CEPs utilizando a API ViaCEP dos Correios.

## ✨ Funcionalidades

- 🔍 Consulta de CEP em tempo real
- 📱 Interface moderna e responsiva
- 🎨 Design com gradientes e animações suaves
- 📍 Exibição completa do endereço (logradouro, bairro, cidade, estado)
- ⚡ Validação automática de entrada
- 🎯 Animações de feedback visual
- 🌙 Status bar personalizada

## 🚀 Tecnologias Utilizadas

- **React Native** - Framework mobile
- **Expo** - Plataforma de desenvolvimento
- **React Native Paper** - Componentes Material Design
- **React Native Paper** - Componentes Material Design
- **ViaCEP API** - API oficial dos Correios

## 🎨 Melhorias de Estilização Implementadas

### Design System Moderno
- **Paleta de Cores**: Cores roxas modernas (#667eea)
- **Tipografia**: Hierarquia clara com diferentes pesos e tamanhos
- **Espaçamento**: Sistema de padding e margin consistente
- **Bordas**: Border radius moderno (16px) para cards

### Componentes Visuais
- **Header Moderno**: Fundo translúcido com ícone destacado
- **Cards Elevados**: Sombras suaves e elevação para profundidade
- **Botões Estilizados**: Botão principal com cores modernas
- **Input Estilizado**: Ícones coloridos e bordas personalizadas

### Animações e Interações
- **Animação de Clique**: Efeito de escala nos botões
- **Animação de Entrada**: Fade-in e slide-up para resultados
- **Feedback Visual**: Estados de loading e disabled
- **Transições Suaves**: Animações paralelas para melhor UX

### Layout Responsivo
- **Flexbox**: Layout adaptável para diferentes tamanhos de tela
- **Gap System**: Espaçamento consistente entre elementos
- **Safe Area**: Compatibilidade com diferentes dispositivos
- **Scroll View**: Navegação suave em telas menores

## 📱 Como Usar

1. **Digite o CEP**: Insira apenas números (8 dígitos)
2. **Clique em Buscar**: O botão fica ativo quando o CEP está completo
3. **Visualize o Resultado**: Endereço completo com animação de entrada
4. **Limpe os Dados**: Use o botão "Limpar" para nova consulta

## 🛠️ Instalação e Execução

```bash
# Instalar dependências
npm install

# Executar o projeto
npm start

# Para Android
npm run android

# Para iOS
npm run ios
```

## 📋 Dependências

- `expo`: ~53.0.20

- `react-native-paper`: ^5.14.5
- `react-native-safe-area-context`: ^5.6.1
- `react-native-vector-icons`: ^10.3.0

## 🎯 Características Técnicas

- **Validação**: CEP deve ter exatamente 8 dígitos
- **API**: Integração com ViaCEP (API oficial)
- **Performance**: Animações otimizadas com useNativeDriver
- **Acessibilidade**: Cores contrastantes e tamanhos adequados
- **Responsividade**: Adaptável a diferentes resoluções

## 🔧 Estrutura do Projeto

```
ProjetoMob_ConsultaCEP-master/
├── App.js                 # Componente principal
├── package.json           # Dependências do projeto
├── app.json              # Configuração Expo
├── assets/               # Ícones e imagens
└── componentes/          # Componentes reutilizáveis
```

## 📞 API Utilizada

- **Endpoint**: `https://viacep.com.br/ws/{cep}/json/`
- **Método**: GET
- **Resposta**: JSON com dados do endereço
- **Documentação**: [ViaCEP](https://viacep.com.br/)

## 🎨 Paleta de Cores

- **Primária**: #667eea (Azul/Roxo)
- **Secundária**: #764ba2 (Roxo)
- **Sucesso**: #4caf50 (Verde)
- **Aviso**: #ff9800 (Laranja)
- **Info**: #1976d2 (Azul)
- **Texto**: #2c3e50 (Cinza escuro)

---

Desenvolvido com ❤️ usando React Native e Expo
