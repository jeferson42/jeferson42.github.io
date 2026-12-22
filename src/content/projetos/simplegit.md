---
titulo: SimpleGit
resumo: Interface de Git para quem não conhece Git, em C# e Windows Forms.
tecnologias: [C#, .NET Framework 3.5, Windows Forms, Git]
repositorio: https://github.com/jeferson42/SimpleGit
ordem: 1
---

## Problema

Os comandos e termos do Git são uma barreira para quem nunca usou a ferramenta. A ideia do SimpleGit é o "git sem falar git".

## Solução

Uma janela principal e um menu no clique direito das pastas, com ações em linguagem comum: baixar projeto, sincronizar e encaminhar. Ao passar o mouse, cada botão mostra o comando do Git que executa.

## O que faz

- Alterações e commits, histórico, stash e tags.
- Branches: criar, trocar, comparar, merge, rebase e abrir pull request no Gitea.
- Preparação do computador (identidade, login e filtros) sem exigir administrador.
- Filtros para projetos Visual Basic 6, que evitam diferenças falsas nos arquivos.

## Decisões técnicas

- C# 3.0 sobre .NET Framework 3.5, para rodar até no Windows 7 SP1.
- Lógica de Git separada das telas (`src/Core` e `src/App`).
- Testes que usam somente repositórios e configuração temporários.
- Compilação por `build.bat`, sem precisar do Visual Studio.
