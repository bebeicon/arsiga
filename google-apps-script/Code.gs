/**
 * Arsip Keluarga — Google Apps Script Web App
 * ============================================
 * File ini adalah "server" untuk index.html.
 * Data arsip disimpan sebagai satu file JSON di Google Drive pemilik
 * (folder "Arsip Keluarga — Apps Script Data"), sehingga web app yang sama
 * bisa dibuka dari browser/perangkat mana pun dengan data yang sama.
 *
 * Cara deploy: lihat README-GAS.md di folder yang sama.
 */

var STATE_FOLDER_NAME = 'Arsip Keluarga — Apps Script Data';
var STATE_FILE_NAME = 'arsip-state-v2.json'; /* v2 = fresh, tanpa data contoh */
var MAX_STATE_CHARS = 10 * 1024 * 1024; // 10 MB — foto profil ikut tersimpan di JSON

/**
 * Endpoint web app. Halaman index.html di folder proyek yang sama
 * akan ditampilkan. ALLOWALL = boleh ditanam/dibuka lintas origin.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Arsip Keluarga')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ================= Penyimpanan state di Drive ================= */

function getStateFolder_(create) {
  var folders = DriveApp.getFoldersByName(STATE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return create ? DriveApp.createFolder(STATE_FOLDER_NAME) : null;
}

function getStateFile_(create) {
  var folder = getStateFolder_(create);
  if (!folder) return null;
  var files = folder.getFilesByName(STATE_FILE_NAME);
  if (files.hasNext()) return files.next();
  return create ? folder.createFile(STATE_FILE_NAME, '{}', MimeType.JSON) : null;
}

/** Dipanggil dari klien: google.script.run.getState() */
function getState() {
  var file = getStateFile_(false);
  if (!file) return '';
  return file.getFileAs(MimeType.JSON).getContent();
}

/** Dipanggil dari klien: google.script.run.saveState(jsonString) */
function saveState(json) {
  if (typeof json !== 'string' || !json) {
    throw new Error('Data kosong — tidak disimpan.');
  }
  if (json.length > MAX_STATE_CHARS) {
    throw new Error('Data terlalu besar (' + json.length + ' karakter). Perkecil foto profil/dokumen, lalu coba lagi.');
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var file = getStateFile_(true);
    file.setContent(json);
  } finally {
    lock.releaseLock();
  }
  return true;
}

/** Opsional: jalankan sekali dari editor untuk membuat folder+file data. */
function setup() {
  var file = getStateFile_(true);
  Logger.log('File data: ' + file.getUrl());
  return file.getUrl();
}
