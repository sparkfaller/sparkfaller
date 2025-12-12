"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path = __importStar(require("path"));
const child_process_1 = require("child_process");
const fs = __importStar(require("fs"));
function createWindow() {
    const win = new electron_1.BrowserWindow({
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
electron_1.app.whenReady().then(createWindow);
electron_1.ipcMain.handle("run-script", async (event, scriptName) => {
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
        const child = (0, child_process_1.execFile)(scriptPath, { shell: true }, (err, stdout, stderr) => {
            if (err) {
                resolve({ ok: false, out: stderr || err.message });
            }
            else {
                resolve({ ok: true, out: stdout });
            }
        });
    });
});
