function readTotal_(store) {
  const total = Number(store.getProperty('TOTAL_PAGE_OPENS') || '0');
  if (!Number.isSafeInteger(total) || total < 0) throw new Error('Invalid total');
  return total;
}

function totalResponse_(total) {
  return ContentService.createTextOutput(JSON.stringify({ total: total }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  if (!e || !e.postData || e.postData.contents !== 'page-open-v1') {
    return ContentService.createTextOutput('ignored');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const store = PropertiesService.getScriptProperties();
    const next = readTotal_(store) + 1;
    store.setProperty('TOTAL_PAGE_OPENS', String(next));
    return totalResponse_(next);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return totalResponse_(readTotal_(PropertiesService.getScriptProperties()));
}
