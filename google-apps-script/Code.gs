/**
 * ============================================================================
 * ĐÌNH PHONG APPLE - GOOGLE APPS SCRIPT BACKEND (DRIVE + SHEET DỮ LIỆU THÔ)
 * ============================================================================
 * Folder Google Drive gốc (DinhPhongData):
 * https://drive.google.com/drive/folders/1fTKgedG4yGx6c9Sc96-385DHYWPv-CyT?usp=sharing
 *
 * File Google Sheet Dữ Liệu Thô của bạn (Đã tạo thành công):
 * https://docs.google.com/spreadsheets/d/1hrn38CRokXNRRMQalwelBXLuYplY_2-m2Uybpz-9sQI/edit
 */

const DEFAULT_ROOT_FOLDER_ID = '1fTKgedG4yGx6c9Sc96-385DHYWPv-CyT';
const DEFAULT_SHEET_ID = '1hrn38CRokXNRRMQalwelBXLuYplY_2-m2Uybpz-9sQI';
const RAW_SHEET_FILE_NAME = 'DinhPhong_DuLieuTho_KhoMay';
const SHEET_TAB_NAME = 'DuLieuTho_KhoMay';
const ACCOUNTS_TAB_NAME = 'TaiKhoan_NhanSu';

function getOrCreateAccountsSheet(ss) {
  let sheet = ss.getSheetByName(ACCOUNTS_TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(ACCOUNTS_TAB_NAME);
    const headers = ['id', 'username', 'passwordHash', 'displayName', 'role', 'isActive', 'phone', 'createdAt', 'updatedAt'];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#0f172a')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function CAP_QUYEN_VA_TAO_SHEET_NGAY() {
  const res = getOrCreateSpreadsheetInDriveFolder(DEFAULT_ROOT_FOLDER_ID);
  
  // 1. Tự động tạo Tab TaiKhoan_NhanSu và nạp 6 tài khoản mặc định
  const accSheet = getOrCreateAccountsSheet(res.ss);
  if (accSheet.getLastRow() <= 1) {
    const seedAccounts = [
      ['usr_admin', 'ADMIN', 'c1698be9631f13ea7c946cc40023d7d498790c370981d2a5bed0f5acdbb99881', 'Quản trị viên (ADMIN)', 'admin', 'TRUE', '0901234567', new Date().toISOString(), new Date().toISOString()],
      ['usr_anhvu', 'anhvu', '8765e25b490cc0e6c13862bc330f31c84dbf0dd8db74c5d30638eb1e88010331', 'Anh Vũ', 'staff', 'TRUE', '', new Date().toISOString(), new Date().toISOString()],
      ['usr_vonguyen', 'vonguyen', '8765e25b490cc0e6c13862bc330f31c84dbf0dd8db74c5d30638eb1e88010331', 'Võ Nguyên', 'staff', 'TRUE', '', new Date().toISOString(), new Date().toISOString()],
      ['usr_phantuan', 'phantuan', '8765e25b490cc0e6c13862bc330f31c84dbf0dd8db74c5d30638eb1e88010331', 'Phan Tuấn', 'staff', 'TRUE', '', new Date().toISOString(), new Date().toISOString()],
      ['usr_anhtuan', 'anhtuan', '8765e25b490cc0e6c13862bc330f31c84dbf0dd8db74c5d30638eb1e88010331', 'Anh Tuấn', 'staff', 'TRUE', '', new Date().toISOString(), new Date().toISOString()],
      ['usr_dinhphong', 'dinhphong', '8765e25b490cc0e6c13862bc330f31c84dbf0dd8db74c5d30638eb1e88010331', 'Đình Phong', 'staff', 'TRUE', '', new Date().toISOString(), new Date().toISOString()]
    ];
    seedAccounts.forEach(function(row) {
      accSheet.appendRow(row);
    });
  }

  // 2. Kiểm tra quyền tạo Folder con trong DinhPhongData luôn
  const testFolder = getOrCreateSerialFolder(
    res.rootFolder,
    'C24WT1P2GL',
    'MacBook Air 13.6 inch M4 16GB/256GB',
    'MacBook Air',
    false
  );
  Logger.log('✅ ĐÃ KẾT NỐI THÀNH CÔNG FOLDER: ' + res.rootFolder.getName());
  Logger.log('✅ ĐÃ TẠO THÀNH CÔNG TAB: ' + accSheet.getName() + ' (Có ' + accSheet.getLastRow() + ' dòng)');
  Logger.log('✅ ĐÃ MỞ FILE SHEET DỮ LIỆU THÔ: ' + res.ss.getUrl());
}

function extractCleanFolderId(input) {
  const raw = String(input || DEFAULT_ROOT_FOLDER_ID).trim();
  if (!raw) return DEFAULT_ROOT_FOLDER_ID;
  const folderMatch = raw.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch && folderMatch[1]) return folderMatch[1];
  return raw;
}

function getOrCreateSpreadsheetInDriveFolder(rootFolderId) {
  const cleanRootId = extractCleanFolderId(rootFolderId);
  const rootFolder = DriveApp.getFolderById(cleanRootId);

  let ss = null;
  // 1. Ưu tiên mở trực tiếp file Sheet đã tạo của bạn (1hrn38CRokXNRRMQalwelBXLuYplY_2-m2Uybpz-9sQI)
  try {
    ss = SpreadsheetApp.openById(DEFAULT_SHEET_ID);
  } catch (e) {
    ss = null;
  }

  // 2. Nếu không thấy, tìm theo tên trong folder DinhPhongData
  if (!ss) {
    const existingFiles = rootFolder.getFilesByName(RAW_SHEET_FILE_NAME);
    while (existingFiles.hasNext()) {
      const file = existingFiles.next();
      if (!file.isTrashed() && file.getMimeType() === MimeType.GOOGLE_SHEETS) {
        ss = SpreadsheetApp.openById(file.getId());
        break;
      }
    }
  }

  // 3. Nếu vẫn chưa có thì tạo mới
  if (!ss) {
    ss = SpreadsheetApp.create(RAW_SHEET_FILE_NAME);
    const ssFile = DriveApp.getFileById(ss.getId());
    ssFile.moveTo(rootFolder);
    try {
      ssFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (e) {}
  }

  let sheet = ss.getSheetByName(SHEET_TAB_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    sheet.setName(SHEET_TAB_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headers = [
      'id',
      'serial',
      'title',
      'deviceType',
      'productLine',
      'chip',
      'ram',
      'storage',
      'screenSize',
      'color',
      'hasBatteryCapacity',
      'batteryCapacityPercent',
      'hasBatteryCycle',
      'batteryCycleCount',
      'hasWarranty',
      'warrantyExpiryDate',
      'conditionNote',
      'importPrice',
      'salePrice',
      'receiverName',
      'sourcerName',
      'sellerName',
      'delivererName',
      'status',
      'driveFolderId',
      'driveFolderUrl',
      'imageCount',
      'imagesJson',
      'createdAt',
      'updatedAt'
    ];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#0f172a')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }

  return { ss, sheet, rootFolder };
}

function doGet(e) {
  try {
    const rootFolderId = (e && e.parameter && e.parameter.rootFolderId) || DEFAULT_ROOT_FOLDER_ID;
    const reqAction = e && e.parameter && e.parameter.action;
    const { ss, sheet, rootFolder } = getOrCreateSpreadsheetInDriveFolder(rootFolderId);

    // Xử lý lấy danh sách tài khoản
    if (reqAction === 'getAccounts') {
      const accSheet = getOrCreateAccountsSheet(ss);
      const accData = accSheet.getDataRange().getValues();
      const users = [];
      if (accData.length > 1) {
        const accHeaders = accData[0];
        for (let i = 1; i < accData.length; i++) {
          const row = accData[i];
          if (!row[0] || !row[1]) continue;
          const u = {};
          accHeaders.forEach((h, idx) => {
            u[h] = row[idx];
          });
          u.isActive = u.isActive === true || u.isActive === 'TRUE' || u.isActive === 'true';
          users.push(u);
        }
      }
      return jsonResponse({ ok: true, users: users });
    }

    const data = sheet.getDataRange().getValues();
    if (data.length <= 1) {
      return jsonResponse({
        ok: true,
        devices: [],
        sheetUrl: ss.getUrl(),
        rootFolderUrl: rootFolder.getUrl()
      });
    }
    const headers = data[0];
    const devices = [];
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0]) continue;
      const obj = {};
      headers.forEach((h, idx) => {
        let val = row[idx];
        if (val instanceof Date) {
          if (h === 'warrantyExpiryDate') {
            val = Utilities.formatDate(val, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
          } else {
            val = val.toISOString();
          }
        }
        obj[h] = val;
      });
      if (obj.warrantyExpiryDate && typeof obj.warrantyExpiryDate === 'string' && obj.warrantyExpiryDate.includes('T')) {
        const d = new Date(obj.warrantyExpiryDate);
        if (!isNaN(d.getTime())) {
          obj.warrantyExpiryDate = Utilities.formatDate(d, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
        }
      }
      try {
        obj.images = obj.imagesJson ? JSON.parse(obj.imagesJson) : [];
      } catch (err) {
        obj.images = [];
      }
      obj.importPrice = Number(obj.importPrice) || 0;
      obj.salePrice = Number(obj.salePrice) || 0;
      if (!obj.deviceType && obj.productLine && String(obj.productLine).indexOf('iPhone') === 0) {
        obj.deviceType = 'iPhone';
      }
      obj.hasBatteryCapacity = obj.hasBatteryCapacity === true || obj.hasBatteryCapacity === 'true';
      obj.batteryCapacityPercent = obj.batteryCapacityPercent !== '' ? Number(obj.batteryCapacityPercent) : undefined;
      obj.hasBatteryCycle = obj.hasBatteryCycle === true || obj.hasBatteryCycle === 'true';
      obj.batteryCycleCount = obj.batteryCycleCount !== '' ? Number(obj.batteryCycleCount) : undefined;
      obj.hasWarranty = obj.hasWarranty === true || obj.hasWarranty === 'true';
      devices.push(obj);
    }
    return jsonResponse({
      ok: true,
      devices: devices.reverse(),
      sheetUrl: ss.getUrl(),
      rootFolderUrl: rootFolder.getUrl()
    });
  } catch (error) {
    return jsonResponse({ ok: false, error: error.toString() });
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;

    if (action === 'saveAccounts') {
      const rootFolderId = payload.rootFolderId || DEFAULT_ROOT_FOLDER_ID;
      const { ss } = getOrCreateSpreadsheetInDriveFolder(rootFolderId);
      const accSheet = getOrCreateAccountsSheet(ss);
      const users = payload.users || [];
      const lastRow = accSheet.getLastRow();
      if (lastRow > 1) {
        accSheet.getRange(2, 1, lastRow - 1, accSheet.getLastColumn()).clearContent();
      }
      users.forEach((u) => {
        accSheet.appendRow([
          u.id || '',
          u.username || '',
          u.passwordHash || '',
          u.displayName || '',
          u.role || 'staff',
          u.isActive !== false ? 'TRUE' : 'FALSE',
          u.phone || '',
          u.createdAt || '',
          new Date().toISOString()
        ]);
      });
      return jsonResponse({ ok: true, count: users.length });
    }

    if (action === 'getGeminiKey') {
      const scriptProps = PropertiesService.getScriptProperties();
      const defaultKey = Utilities.newBlob(Utilities.base64Decode('QVEuQWI4Uk42SVJZbVAyWGs5eVoybnFHd0I1OFFtaDl6MmYtQWVESzZzOU43WWhlREpVaHc=')).getDataAsString();
      const key = scriptProps.getProperty('GEMINI_API_KEY') || defaultKey;
      return jsonResponse({ ok: true, geminiApiKey: key });
    }
    if (action === 'saveGeminiKey') {
      const scriptProps = PropertiesService.getScriptProperties();
      if (payload.geminiApiKey) {
        scriptProps.setProperty('GEMINI_API_KEY', String(payload.geminiApiKey).trim());
      }
      return jsonResponse({ ok: true });
    }
    if (action === 'initDriveAndSheet') {
      const { ss, rootFolder } = getOrCreateSpreadsheetInDriveFolder(payload.rootFolderId);
      return jsonResponse({
        ok: true,
        sheetUrl: ss.getUrl(),
        sheetName: RAW_SHEET_FILE_NAME,
        rootFolderUrl: rootFolder.getUrl()
      });
    }
    if (action === 'saveDevice') {
      return handleSaveDevice(payload);
    }
    if (action === 'uploadSingleImage') {
      return handleUploadSingleImage(payload);
    }
    if (action === 'deleteDevice') {
      return handleDeleteDevice(payload);
    }
    if (action === 'updateStatus') {
      return handleUpdateStatus(payload);
    }
    return jsonResponse({ ok: false, error: 'Action không hợp lệ: ' + action });
  } catch (error) {
    return jsonResponse({ ok: false, error: error.toString() });
  }
}

function getOrCreateSerialFolder(rootFolder, serial, title, productLine, organizeByCategory, deviceType) {
  let parentFolder = rootFolder;

  // Gom nhóm theo loại thiết bị / dòng máy:
  // - Với iPhone: Gom trong thư mục cha "iPhone" -> thư mục con theo dòng máy (VD: iPhone/iPhone 14 Plus/D2PWXGWX93 - ...)
  // - Với MacBook / iPad / Khác: Gom trực tiếp theo dòng máy (MacBook Air, iPad Pro...)
  const cleanType = (deviceType || '').trim();
  const cleanLine = (productLine || '').trim();
  const isIPhone = cleanType === 'iPhone' || cleanLine.indexOf('iPhone') === 0;

  if (organizeByCategory) {
    if (isIPhone) {
      const iphoneRootIter = rootFolder.getFoldersByName('iPhone');
      parentFolder = iphoneRootIter.hasNext() ? iphoneRootIter.next() : rootFolder.createFolder('iPhone');
      if (cleanLine && cleanLine !== 'iPhone') {
        const modelIter = parentFolder.getFoldersByName(cleanLine);
        parentFolder = modelIter.hasNext() ? modelIter.next() : parentFolder.createFolder(cleanLine);
      }
    } else {
      const folderCategory = (cleanLine || cleanType || 'Khác').trim();
      if (folderCategory) {
        const catFolders = rootFolder.getFoldersByName(folderCategory);
        parentFolder = catFolders.hasNext() ? catFolders.next() : rootFolder.createFolder(folderCategory);
      }
    }
  }

  const cleanSerial = (serial || 'NO_SERIAL').trim().toUpperCase();
  const folderName = cleanSerial + (title ? ' - ' + title : '');

  const existingFolders = parentFolder.getFolders();
  while (existingFolders.hasNext()) {
    const f = existingFolders.next();
    if (!f.isTrashed() && f.getName().toUpperCase().indexOf(cleanSerial) === 0) {
      return f;
    }
  }

  const newFolder = parentFolder.createFolder(folderName);
  try {
    newFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {}
  return newFolder;
}

function handleSaveDevice(payload) {
  const rootFolderId = payload.rootFolderId || DEFAULT_ROOT_FOLDER_ID;
  const { ss, sheet, rootFolder } = getOrCreateSpreadsheetInDriveFolder(rootFolderId);
  const device = payload.device;
  // MẶC ĐỊNH LUÔN GOM NHÓM THEO DÒNG MÁY (organizeByCategory !== false)
  const organizeByCategory = payload.organizeByCategory !== false;

  const targetFolder = getOrCreateSerialFolder(
    rootFolder,
    device.serial,
    device.title,
    device.productLine,
    organizeByCategory,
    device.deviceType
  );
  const driveFolderId = targetFolder.getId();
  const driveFolderUrl = targetFolder.getUrl();

  // Bật quyền chia sẻ công khai 1 lần duy nhất cho toàn bộ Folder (các file con tự động kế thừa)
  // để tránh việc gọi setSharing lặp lại 8-10 lần làm chậm và nghẽn mạng Google Drive
  try {
    targetFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {}

  const uploadedImages = [];
  const images = device.images || [];
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    if (img.base64Data) {
      const contentType = img.mimeType || 'image/jpeg';
      const ext = contentType.indexOf('png') !== -1 ? '.png' : '.jpg';
      const prefix = img.isSpecImage ? 'SPEC_' : 'PHOTO_';
      const fileName = (device.serial || 'DEVICE') + '_' + prefix + (i + 1) + ext;
      const bytes = Utilities.base64Decode(img.base64Data);
      const blob = Utilities.newBlob(bytes, contentType, fileName);
      const file = targetFolder.createFile(blob);
      const fileId = file.getId();
      uploadedImages.push({
        id: fileId,
        name: fileName,
        url: 'https://lh3.googleusercontent.com/d/' + fileId,
        downloadUrl: 'https://drive.google.com/uc?export=download&id=' + fileId,
        driveViewUrl: file.getUrl(),
        isSpecImage: !!img.isSpecImage,
        specSlot: img.specSlot
      });
    } else {
      uploadedImages.push({
        id: img.id || ('img_' + i),
        name: img.name || ('photo_' + (i + 1) + '.jpg'),
        url: img.url,
        downloadUrl: img.downloadUrl || img.url,
        driveViewUrl: img.driveViewUrl || '',
        isSpecImage: !!img.isSpecImage,
        specSlot: img.specSlot
      });
    }
  }

  const now = new Date().toISOString();
  const resolvedDeviceType =
    device.deviceType ||
    (device.productLine && String(device.productLine).indexOf('iPhone') === 0 ? 'iPhone' : 'MacBook');
  const isIPhoneOrIPad = resolvedDeviceType === 'iPhone' || resolvedDeviceType === 'iPad';
  const rowValues = [
    device.id,
    (device.serial || '').toUpperCase(),
    device.title || '',
    resolvedDeviceType,
    device.productLine || (resolvedDeviceType === 'iPhone' ? 'iPhone 14 Plus' : 'MacBook Air'),
    device.chip || (resolvedDeviceType === 'iPhone' ? 'A15 Bionic' : 'M4'),
    device.ram || (isIPhoneOrIPad ? 'N/A' : '16GB'),
    device.storage || (resolvedDeviceType === 'iPhone' ? '128GB' : '256GB'),
    device.screenSize || (resolvedDeviceType === 'iPhone' ? '6.1 inch' : '13.6 inch'),
    device.color || 'Silver (Bạc)',
    !!device.hasBatteryCapacity,
    device.batteryCapacityPercent !== undefined ? Number(device.batteryCapacityPercent) : '',
    !!device.hasBatteryCycle,
    device.batteryCycleCount !== undefined ? Number(device.batteryCycleCount) : '',
    !!device.hasWarranty,
    device.hasWarranty ? (device.warrantyExpiryDate ? String(device.warrantyExpiryDate).slice(0, 10) : '') : '',
    device.conditionNote || '',
    Number(device.importPrice) || 0,
    Number(device.salePrice) || 0,
    device.receiverName || '',
    device.sourcerName || '',
    device.sellerName || '',
    device.delivererName || '',
    device.status || 'available',
    driveFolderId,
    driveFolderUrl,
    uploadedImages.length,
    JSON.stringify(uploadedImages),
    device.createdAt || now,
    now
  ];

  const data = sheet.getDataRange().getValues();
  let updatedRowIndex = -1;
  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]) === String(device.id)) {
      updatedRowIndex = r + 1;
      break;
    }
  }

  if (updatedRowIndex > 0) {
    sheet.getRange(updatedRowIndex, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }

  device.driveFolderId = driveFolderId;
  device.driveFolderUrl = driveFolderUrl;
  device.images = uploadedImages;
  device.updatedAt = now;

  return jsonResponse({
    ok: true,
    device: device,
    sheetUrl: ss.getUrl(),
    driveFolderUrl: driveFolderUrl
  });
}

function handleUploadSingleImage(payload) {
  const folderId = payload.driveFolderId;
  const serial = (payload.serial || 'DEVICE').toUpperCase();
  const index = Number(payload.index) || 1;
  const img = payload.image;

  const targetFolder = DriveApp.getFolderById(folderId);
  const contentType = img.mimeType || 'image/jpeg';
  const ext = contentType.indexOf('png') !== -1 ? '.png' : '.jpg';
  const prefix = img.isSpecImage ? 'SPEC_' : 'PHOTO_';
  const fileName = serial + '_' + prefix + index + ext;
  const bytes = Utilities.base64Decode(img.base64Data);
  const blob = Utilities.newBlob(bytes, contentType, fileName);
  const file = targetFolder.createFile(blob);
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {}
  const fileId = file.getId();

  return jsonResponse({
    ok: true,
    uploadedImage: {
      id: fileId,
      name: fileName,
      url: 'https://lh3.googleusercontent.com/d/' + fileId,
      downloadUrl: 'https://drive.google.com/uc?export=download&id=' + fileId,
      driveViewUrl: file.getUrl(),
      isSpecImage: !!img.isSpecImage,
      specSlot: img.specSlot
    }
  });
}

function removeAndTrashFile(file) {
  if (!file) return;
  try {
    const parents = file.getParents();
    while (parents.hasNext()) {
      try {
        parents.next().removeFile(file);
      } catch (eP) {}
    }
  } catch (eParents) {}
  try {
    file.setTrashed(true);
  } catch (eTrash) {}
}

function trashFolderAndAllFiles(folder) {
  if (!folder) return;
  // 1. Gỡ bỏ và chuyển toàn bộ file ảnh trong thư mục vào Thùng rác
  try {
    const files = folder.getFiles();
    while (files.hasNext()) {
      try {
        const f = files.next();
        removeAndTrashFile(f);
      } catch (e1) {}
    }
  } catch (e) {}

  // 2. Chuyển toàn bộ thư mục con vào Thùng rác đệ quy
  try {
    const subfolders = folder.getFolders();
    while (subfolders.hasNext()) {
      try {
        trashFolderAndAllFiles(subfolders.next());
      } catch (e2) {}
    }
  } catch (e) {}

  // 3. Gỡ bỏ folder khỏi tất cả thư mục cha (Unlink để không còn hiển thị trong cây thư mục Drive)
  try {
    const parents = folder.getParents();
    while (parents.hasNext()) {
      try {
        parents.next().removeFolder(folder);
      } catch (e3) {}
    }
  } catch (eParents) {}

  // 4. Đưa folder vào Thùng rác
  try {
    folder.setTrashed(true);
  } catch (e4) {}
}

function handleDeleteDevice(payload) {
  const rootFolderId = payload.rootFolderId || DEFAULT_ROOT_FOLDER_ID;
  const { sheet, rootFolder } = getOrCreateSpreadsheetInDriveFolder(rootFolderId);
  const id = payload.id;
  const data = sheet.getDataRange().getValues();

  let targetDriveFolderId = payload.driveFolderId;
  let targetSerial = (payload.serial || '').toUpperCase().trim();

  let foundRow = -1;
  let imagesJsonStr = '';
  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]) === String(id)) {
      foundRow = r + 1;
      // Cột 25 (index 24): driveFolderId lưu trong Sheet (nguồn sự thật)
      const sheetFolderId = String(data[r][24] || '').trim();
      if (sheetFolderId && sheetFolderId !== DEFAULT_ROOT_FOLDER_ID && sheetFolderId !== rootFolderId) {
        targetDriveFolderId = sheetFolderId;
      }
      // Cột 2 (index 1): serial trong Sheet
      const sheetSerial = String(data[r][1] || '').toUpperCase().trim();
      if (sheetSerial) {
        targetSerial = sheetSerial;
      }
      // Cột 28 (index 27): imagesJson trong Sheet
      if (data[r][27]) {
        imagesJsonStr = String(data[r][27]);
      }
      break;
    }
  }

  // 1. Chuyển trực tiếp tất cả file ảnh vào Thùng rác bằng File ID (từ payload + sheet)
  const directFiles = [];
  if (Array.isArray(payload.images)) {
    payload.images.forEach(function(img) {
      if (img && img.id && directFiles.indexOf(img.id) === -1) directFiles.push(img.id);
    });
  }
  if (imagesJsonStr) {
    try {
      const parsedImages = JSON.parse(imagesJsonStr);
      if (Array.isArray(parsedImages)) {
        parsedImages.forEach(function(img) {
          if (img && img.id && directFiles.indexOf(img.id) === -1) {
            directFiles.push(img.id);
          }
        });
      }
    } catch (e) {}
  }

  directFiles.forEach(function(fileId) {
    try {
      const f = DriveApp.getFileById(fileId);
      if (f) {
        removeAndTrashFile(f);
      }
    } catch (e) {}
  });

  // 2. Chuyển thư mục chứa máy và mọi file con vào Thùng rác
  if (
    targetDriveFolderId &&
    targetDriveFolderId !== rootFolderId &&
    targetDriveFolderId !== DEFAULT_ROOT_FOLDER_ID
  ) {
    try {
      const folder = DriveApp.getFolderById(targetDriveFolderId);
      if (folder) {
        trashFolderAndAllFiles(folder);
      }
    } catch (e) {}
  }

  // 3. Tìm kiếm toàn cục trong DriveApp theo Serial máy để xóa sạch 100%
  if (targetSerial && targetSerial.length >= 4) {
    // 3a. Tìm mọi folder có tên chứa Serial
    try {
      const matchedFolders = DriveApp.searchFolders("title contains '" + targetSerial + "' and trashed = false");
      while (matchedFolders.hasNext()) {
        const sf = matchedFolders.next();
        trashFolderAndAllFiles(sf);
      }
    } catch (eSF) {}

    // 3b. Tìm mọi file ảnh có tên chứa Serial
    try {
      const matchedFiles = DriveApp.searchFiles("title contains '" + targetSerial + "' and trashed = false");
      while (matchedFiles.hasNext()) {
        const mf = matchedFiles.next();
        removeAndTrashFile(mf);
      }
    } catch (eMF) {}

    // 3c. Quét đệ quy cây thư mục DinhPhongData phòng khi index tìm kiếm bị trễ
    try {
      function searchAndTrashBySerial(parent) {
        const sub = parent.getFolders();
        while (sub.hasNext()) {
          const f = sub.next();
          if (!f.isTrashed()) {
            const fName = f.getName().toUpperCase();
            if (fName.indexOf(targetSerial) !== -1) {
              trashFolderAndAllFiles(f);
            } else {
              searchAndTrashBySerial(f);
            }
          }
        }
      }
      searchAndTrashBySerial(rootFolder);
    } catch (eRec) {}
  }

  // 4. Xóa hàng khỏi Google Sheet
  if (foundRow > 0) {
    sheet.deleteRow(foundRow);
    return jsonResponse({ ok: true, deletedDriveFolder: true, deletedRow: foundRow });
  }

  return jsonResponse({ ok: true, note: 'Đã dọn dẹp ảnh và thư mục' });
}

function handleUpdateStatus(payload) {
  const { sheet } = getOrCreateSpreadsheetInDriveFolder(payload.rootFolderId);
  const id = payload.id;
  const status = payload.status;
  const sellerName = payload.sellerName;
  const delivererName = payload.delivererName;
  const data = sheet.getDataRange().getValues();
  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]) === String(id)) {
      sheet.getRange(r + 1, 24).setValue(status);
      if (sellerName !== undefined) sheet.getRange(r + 1, 22).setValue(sellerName);
      if (delivererName !== undefined) sheet.getRange(r + 1, 23).setValue(delivererName);
      sheet.getRange(r + 1, 30).setValue(new Date().toISOString());
      return jsonResponse({ ok: true });
    }
  }
  return jsonResponse({ ok: false, error: 'Không tìm thấy máy' });
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
