# NilasLab — catálogo de impressão 3D

Aplicativo mobile desenvolvido como **trabalho da faculdade**, inspirado na NilasLab, minha marca de impressão 3D de brinquedos sensoriais, peças adaptadas e acessórios.

## Funcionalidades

- Tela inicial, cadastro e login
- Preenchimento de endereço pelo CEP (API [ViaCEP](https://viacep.com.br))
- Validação de campos e de e-mail já cadastrado
- Usuários salvos em SQLite no aparelho, com alternativa em memória se o SQLite não estiver disponível
- Catálogo com 10 produtos e tela de detalhes com preço e composição

## Stack

React Native · Expo · Expo Router · TypeScript · SQLite

## Como rodar

```bash
npm install
npx expo start        # abra no Expo Go ou tecle "w" para a web
```

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `app/` | Telas e rotas |
| `components/` | Cartão de produto |
| `data/` | Lista de produtos |
| `database/` | Cadastro e login |
| `types/` | Tipos TypeScript |

## Limitações

Projeto acadêmico: o login é local e as senhas são gravadas sem criptografia. Não use senhas reais. Em um app de produção, a autenticação ficaria em um servidor, com senhas protegidas por hash.

As imagens dos produtos são ilustrativas.
