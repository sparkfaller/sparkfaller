"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld("sfller", {
    runScript: async (name) => {
        return await electron_1.ipcRenderer.invoke("run-script", name);
    }
});
