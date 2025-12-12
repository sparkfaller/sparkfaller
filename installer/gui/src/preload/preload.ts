import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("sfller", {
  runScript: async (name: string) => {
    return await ipcRenderer.invoke("run-script", name);
  }
});
