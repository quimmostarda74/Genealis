# Genealis

Rede genealógica local. Programa de computador (Windows, macOS e Linux) com atualizações automáticas pelo GitHub.

## Experimentar no seu computador
Precisa do Node.js (nodejs.org). Na pasta do projeto: `npm install` e depois `npm start`.

## Publicar uma versão (tudo no browser)
1. Crie um repositório **público** chamado `genealis` no GitHub e carregue para lá os ficheiros desta pasta (Add file, Upload files). Confirme que existe `.github/workflows/release.yml`.
2. Abra o `package.json` no GitHub (lápis) e troque `SEU_UTILIZADOR_GITHUB` pelo seu utilizador. O `"version"` tem de ser igual ao nome da versão sem o "v" (1.0.0 para v1.0.0).
3. Em **Releases**, clique em **Create a new release**. Em **Choose a tag** escreva `v1.0.0` e escolha **Create new tag**. Dê o título "Genealis 1.0.0" e clique em **Publish release**.
4. No separador **Actions**, espere uns 10 a 15 minutos pela tarefa. Quando acabar, a página do Release passa a ter os instaladores (.exe, .dmg, .AppImage).

## Lançar uma atualização
Altere o `"version"` no `package.json` (por exemplo, 1.0.1) e crie um novo Release com a tag `v1.0.1`. Quem já tem a Genealis instalada recebe a atualização ao abrir o programa, e é perguntado se quer reiniciar para instalar.

## Avisos
- Windows: sem certificado pago, o Windows mostra um aviso ("Windows protegeu o seu PC") na primeira instalação. Escolha "Mais informações" e depois "Executar mesmo assim".
- macOS: a atualização automática só funciona com programa assinado (conta Apple Developer paga). Sem isso, os utilizadores de Mac instalam as novas versões manualmente a partir das Releases.
- O repositório tem de ser público para as atualizações funcionarem sem configuração extra.
