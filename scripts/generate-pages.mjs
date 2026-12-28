import fs from "fs";
import path from "path";

const root = process.cwd();

const gamesPath = path.join(root, "src", "data", "games.json");
const projectsDir = path.join(root, "projects");

const games = JSON.parse(fs.readFileSync(gamesPath, "utf-8"));

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, {recursive: true});
    }
}

function createLandingHtml(game) {
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />

    <title>${game.title} / Mava Studio AB</title>
    <meta name="description" content="${game.description}" />

    <meta property="og:title" content="${game.title}" />
    <meta property="og:description" content="${game.description}" />
    <meta property="og:image" content="https://avyshka.github.io/${game.cover}" />
    <meta property="og:type" content="website" />

    <link rel="icon" href="/favicon.ico" />
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/pages/game/main.ts"></script>
  </body>
</html>
`
}

for (const game of games) {
    const gameDir = path.join(projectsDir, game.id);

    ensureDir(gameDir);

    fs.writeFileSync(path.join(gameDir, "index.html"), createLandingHtml(game));

    console.log(`✔ Generated pages for [ ${game.id} ]`);
}

console.log("✅ Pages generated");