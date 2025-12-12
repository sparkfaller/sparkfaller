import { app, BrowserWindow, ipcMain, dialog } from "electron";
import * as path from "path";
import { execFile } from "child_process";
import * as fs from "fs";

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "../preload/preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, "../renderer/index.html"));
}

app.whenReady().then(createWindow);

ipcMain.handle("run-script", async (event, scriptName: string) => {
  // 화이트리스트 검증 — 안전하게
  const allowed = ["hello"];
  if (!allowed.includes(scriptName)) {
    return { ok: false, out: `Not allowed: ${scriptName}` };
  }

  const scriptPath = path.join(__dirname, "../../..", "scripts", `${scriptName}.sh`);
  if (!fs.existsSync(scriptPath)) {
    return { ok: false, out: `Script not found: ${scriptPath}` };
  }

  return new Promise((resolve) => {
    const child = execFile(scriptPath, { shell: true }, (err, stdout, stderr) => {
      if (err) {
        resolve({ ok: false, out: stderr || err.message });
      } else {
        resolve({ ok: true, out: stdout });
      }
    });
  });
});
