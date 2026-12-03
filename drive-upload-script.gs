// Google Apps Script - saves photos sent from the wedding website into a Drive folder.
// 1) Make a folder in your Google Drive, open it, and copy the ID from the address bar
//    (the long text after /folders/).  2) Paste it below.  3) Deploy as a Web app (see steps).
const FOLDER_ID = '1PFMRevdEqoj3xBsNYdqDuvTHcKvVbUvG';


function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const blob = Utilities.newBlob(Utilities.base64Decode(d.data), d.type || 'image/jpeg', (d.name || 'photo') + '.jpg');
    DriveApp.getFolderById(FOLDER_ID).createFile(blob);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Open the web-app URL in a browser: if you see this text, the upload service is live.
function doGet() {
  return ContentService.createTextOutput('Wedding photo upload service is running.');
}
