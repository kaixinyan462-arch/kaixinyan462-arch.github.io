function doPost(e) {
  if (!e || !e.postData || e.postData.contents !== 'page-open-v1') {
    return ContentService.createTextOutput('ignored');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const store = PropertiesService.getScriptProperties();
    const raw = store.getProperty('TOTAL_PAGE_OPENS');
    const total = raw === null ? 0 : Number(raw);
    if (!Number.isSafeInteger(total) || total < 0) throw new Error('Invalid total');
    store.setProperty('TOTAL_PAGE_OPENS', String(total + 1));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

function doGet() {
  return ContentService.createTextOutput('Page-open counter.');
}
