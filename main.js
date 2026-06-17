const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    fullscreen: true,       
    autoHideMenuBar: true,  
    frame: false,           
    alwaysOnTop: true,      
    webPreferences: {
      nodeIntegration: false,    
      contextIsolation: true,    
      webSecurity: false,        // Tetap false agar bisa putar video luar
      preload: path.join(__dirname, 'preload.js') 
    }
  })

  win.setTitle('Fazbear Helper')
  win.loadFile('index.html')

  win.webContents.insertCSS('*{cursor: none !important;}')

  win.on('close', (e) => {
    // Dikontrol oleh HTML
  })
}

// JEMBATAN BARU: Beritahu HTML di mana lokasi folder video yang benar
ipcMain.handle('get-video-path', () => {
  if (app.isPackaged) {
    // Jika sudah jadi .exe, arahkan ke folder 'resources' di sebelah file .exe
    return path.join(path.dirname(app.getPath('exe')), 'resources')
  } else {
    // Jika masih npm start, pakai folder resources di dalam project
    return path.join(__dirname, 'resources')
  }
})

ipcMain.on('close-app', () => {
  app.quit()
})

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})