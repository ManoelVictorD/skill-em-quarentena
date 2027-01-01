import { app, BrowserWindow, session, shell } from "electron";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
function criarJanela() {
  const janela = new BrowserWindow({ width: 1180, height: 820, webPreferences: {
    preload: join(raiz, "electron", "preload.mjs"), contextIsolation: true,
    nodeIntegration: false, sandbox: true } });
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://github.com/ManoelVictorD/")) shell.openExternal(url);
    return { action: "deny" }; });
  janela.loadFile(join(raiz, "index.html"));
}
// Quarentena nao pede camera, microfone, localizacao nem notificacao:
// toda permissao do renderer e negada por padrao, sem excecao nomeada.
app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, _permissao, callback) => callback(false));
  session.defaultSession.setPermissionCheckHandler(() => false);
  criarJanela();
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
