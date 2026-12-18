import { contextBridge, ipcRenderer } from 'electron'

const api = {
  getAppInfo: (): Promise<{ version: string; platform: string }> => ipcRenderer.invoke('app:info'),
}

contextBridge.exposeInMainWorld('api', api)

export type PreloadApi = typeof api
