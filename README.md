# 🦇 Bat Pass Generator

Um aplicativo mobile elegante para geração de senhas seguras, inspirado no universo do Batman. Desenvolvido com React Native e Expo.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/expo-1C1E24?style=for-the-badge&logo=expo&logoColor=#D04A37)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

## 📱 Funcionalidades

- ✅ **Geração de Senhas Seguras**: Cria senhas com letras maiúsculas, minúsculas, números e símbolos especiais
- ✅ **Configuração Personalizada**: Defina o tamanho da senha entre 4 e 128 caracteres
- ✅ **Validação Inteligente**: Alertas para entradas inválidas
- ✅ **Cópia Rápida**: Copie a senha gerada para a área de transferência com um toque
- ✅ **Interface Elegante**: Design minimalista em preto e branco inspirado no Batman
- ✅ **Experiência Nativa**: Otimizado para iOS e Android

## 🎨 Design

O aplicativo segue um tema minimalista em **preto e branco**, proporcionando:
- Interface limpa e moderna
- Excelente contraste para legibilidade
- Experiência visual elegante
- Foco na funcionalidade

## 🚀 Como Usar

1. **Digite o tamanho desejado** da senha (entre 4 e 128 caracteres)
2. **Toque em "GERAR SENHA"** para criar uma nova senha
3. **Visualize a senha** na área destacada
4. **Toque em "COPIAR"** para copiar a senha para a área de transferência
5. **Cole onde precisar** - a senha estará disponível no clipboard

## 🛠️ Tecnologias Utilizadas

- **React Native** `0.79.6` - Framework para desenvolvimento mobile
- **Expo** `~53.0.22` - Plataforma de desenvolvimento
- **TypeScript** `~5.8.3` - Tipagem estática
- **expo-clipboard** `~7.1.5` - Funcionalidade de clipboard nativa
- **expo-status-bar** `~2.2.3` - Personalização da barra de status

## 📦 Instalação e Configuração

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Expo CLI
- Expo Go (para teste em dispositivo físico)

### Passos para Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd bat-pass-app
```

2. **Instale as dependências**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento**
```bash
npm start
```

4. **Execute no dispositivo**
   - **Android**: `npm run android`
   - **iOS**: `npm run ios`
   - **Web**: `npm run web`
   - **Expo Go**: Escaneie o QR code com o aplicativo Expo Go

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── BatLogo/                    # Logo e título do app
│   │   ├── BatLogo.tsx
│   │   └── StyleBatLogo.tsx
│   ├── BatPasswordGenerator/       # Componente principal
│   │   ├── BatPasswordGenerator.tsx
│   │   └── styles.ts
│   └── BatTextInput/              # Input customizado
│       ├── BatTextInput.tsx
│       └── StyleBatTextInput.tsx
├── screens/
│   └── Home/                      # Tela principal
│       ├── Home.tsx
│       └── Style.tsx
└── assets/                        # Recursos estáticos
    └── bat-logo.png
```

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run android` - Executa no Android
- `npm run ios` - Executa no iOS
- `npm run web` - Executa no navegador

## 🔐 Segurança das Senhas

O gerador utiliza um conjunto robusto de caracteres:
- **Letras maiúsculas**: A-Z
- **Letras minúsculas**: a-z
- **Números**: 0-9
- **Símbolos especiais**: !@#$%^&*()_+-=[]{}|;:,.<>?

### Exemplo de Senhas Geradas
- **8 caracteres**: `K7@mP9$x`
- **16 caracteres**: `Zx4!mK8@pL9#nQ2$`
- **32 caracteres**: `A7@kM9$xP2#qL8!nR5%tY1&uI6*oE3^`

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ durante o bootcamp de desenvolvimento mobile.

---

**⚡ Proteja suas contas com senhas seguras geradas pelo Bat Pass Generator! ⚡**
