# Genealis

Rede genealógica local. Programa de computador (Windows, macOS e Linux) com atualizações automáticas pelo GitHub.

## Experimentar no seu computador
Precisa do Node.js (nodejs.org). Na pasta do projeto: `npm install` e depois `npm start`.

## Publicar pela primeira vez
1. Crie uma conta em github.com e um repositório **público** chamado `genealis` (sem README).
2. Abra o `package.json` e troque `SEU_UTILIZADOR_GITHUB` pelo seu nome de utilizador do GitHub.
3. Na pasta do projeto, num terminal:
   `git init && git add . && git commit -m "Genealis 1.0.0" && git branch -M main`
   `git remote add origin https://github.com/SEU_UTILIZADOR_GITHUB/genealis.git`
   `git push -u origin main`
4. Crie a versão: `git tag v1.0.0 && git push origin v1.0.0`
5. No GitHub, separador **Actions**, espere uns 10 minutos. Em **Releases** aparecem os instaladores (.exe, .dmg, .AppImage). Partilhe essa página com os utilizadores.

## Lançar uma atualização
1. Faça as alterações e aumente o `"version"` no `package.json` (por exemplo, 1.0.1).
2. `git add . && git commit -m "Versão 1.0.1" && git push`
3. `git tag v1.0.1 && git push origin v1.0.1`

Quem já tem a Genealis instalada recebe a atualização ao abrir o programa, e é perguntado se quer reiniciar para instalar.

## Avisos
- Windows: sem certificado pago, o Windows mostra um aviso ("Windows protegeu o seu PC") na primeira instalação. Escolha "Mais informações" e depois "Executar mesmo assim".
- macOS: a atualização automática só funciona com programa assinado (conta Apple Developer paga). Sem isso, os utilizadores de Mac instalam as novas versões manualmente a partir das Releases.
- O repositório tem de ser público para as atualizações funcionarem sem configuração extra.
