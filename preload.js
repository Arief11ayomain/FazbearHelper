const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  closeApp: () => ipcRenderer.send('close-app'),
  getVideoPath: () => ipcRenderer.invoke('get-video-path') // Fungsi baru
})