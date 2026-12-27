export type DeviceCategory = 'MacBook' | 'iPad' | 'iPhone' | 'Khác';

export type IPhoneProductLine =
  // iPhone 18 Series
  | 'iPhone Duo'
  | 'iPhone 18 Pro Max'
  | 'iPhone 18 Pro'
  // iPhone 17 Series
  | 'iPhone 17 Pro Max'
  | 'iPhone 17 Pro'
  | 'iPhone Air'
  | 'iPhone 17'
  | 'iPhone 17e'
  // iPhone 16 Series
  | 'iPhone 16 Pro Max'
  | 'iPhone 16 Pro'
  | 'iPhone 16 Plus'
  | 'iPhone 16'
  | 'iPhone 16e'
  // iPhone 15 Series
  | 'iPhone 15 Pro Max'
  | 'iPhone 15 Pro'
  | 'iPhone 15 Plus'
  | 'iPhone 15'
  // iPhone 14 Series
  | 'iPhone 14 Pro Max'
  | 'iPhone 14 Pro'
  | 'iPhone 14 Plus'
  | 'iPhone 14'
  // iPhone 13 Series
  | 'iPhone 13 Pro Max'
  | 'iPhone 13 Pro'
  | 'iPhone 13'
  | 'iPhone 13 mini'
  // iPhone 12 Series
  | 'iPhone 12 Pro Max'
  | 'iPhone 12 Pro'
  | 'iPhone 12'
  | 'iPhone 12 mini'
  // iPhone 11 Series
  | 'iPhone 11 Pro Max'
  | 'iPhone 11 Pro'
  | 'iPhone 11'
  // iPhone SE Series
  | 'iPhone SE (3rd gen)'
  | 'iPhone SE (2nd gen)';

export type ProductLine =
  | 'MacBook Air'
  | 'MacBook Pro'
  | 'MacBook Neo'
  | 'iPad Pro'
  | 'iPad Air'
  | 'iPad Gen'
  | 'iPad Mini'
  | IPhoneProductLine
  | 'Magic Keyboard'
  | 'Apple Pencil'
  | 'Magic Mouse'
  | 'Magic Trackpad'
  | 'AirPods'
  | 'Sạc & Cáp'
  | 'Phụ kiện khác';

export const ACCESSORY_LINES: ProductLine[] = [
  'Magic Keyboard',
  'Apple Pencil',
  'Magic Mouse',
  'Magic Trackpad',
  'AirPods',
  'Sạc & Cáp',
  'Phụ kiện khác',
];

export type IPhoneChipFamily =
  | 'A13 Bionic'
  | 'A14 Bionic'
  | 'A15 Bionic'
  | 'A16 Bionic'
  | 'A17 Pro'
  | 'A18'
  | 'A18 Pro'
  | 'A19'
  | 'A19 Pro'
  | 'A20 Pro';

export type ChipFamily =
  | 'M1'
  | 'M1 Pro'
  | 'M1 Max'
  | 'M2'
  | 'M2 Pro'
  | 'M2 Max'
  | 'M3'
  | 'M3 Pro'
  | 'M3 Max'
  | 'M4'
  | 'M4 Pro'
  | 'M4 Max'
  | 'M5'
  | 'M5 Pro'
  | 'M5 Max'
  | 'A13 Bionic'
  | 'A14 Bionic'
  | 'A15 Bionic'
  | 'A16'
  | 'A16 Bionic'
  | 'A17 Pro'
  | 'A18'
  | 'A18 Pro'
  | 'A19'
  | 'A19 Pro'
  | 'A20 Pro'
  | 'Intel'
  | 'A-Series';

export type DeviceStatus = 'available' | 'deposited' | 'sold';

export const MACBOOK_NEO_COLORS = [
  'Silver (Bạc - Neo)',
  'Indigo (Xanh Indigo - Neo)',
  'Blush (Hồng Blush - Neo)',
  'Citrus (Vàng Chanh Citrus - Neo)',
] as const;

export const APPLE_COLORS = [
  'Silver (Bạc)',
  'Space Gray (Xám Không Gian)',
  'Starlight (Vàng Ánh Sao)',
  'Midnight (Xanh Đêm)',
  'Space Black (Đen Không Gian)',
  'Sky Blue (Xanh Da Trời)',
  'Indigo (Xanh Indigo - Neo)',
  'Blush (Hồng Blush - Neo)',
  'Citrus (Vàng Chanh Citrus - Neo)',
  'Silver (Bạc - Neo)',
  'Gold (Vàng)',
  'Rose Gold (Vàng Hồng)',
  'Blue (Xanh Dương)',
  'Purple (Tím)',
  'Pink (Hồng)',
  'Yellow (Vàng Chanh)',
] as const;

export interface DeviceImage {
  id: string;
  name: string;
  url: string;
  downloadUrl?: string;
  driveViewUrl?: string;
  base64Data?: string;
  mimeType?: string;
  isSpecImage?: boolean; // Ảnh chụp màn hình thông tin máy (Bước 1)
  specSlot?: 1 | 2;      // Ảnh thông tin 1 (Giới thiệu) hoặc Ảnh thông tin 2 (Pin & Ổ đĩa)
}

export interface AppleDevice {
  id: string;
  serial: string;
  title: string;
  deviceType: DeviceCategory;
  productLine: ProductLine;
  chip: ChipFamily;
  ram: string;
  storage: string;
  screenSize: string;
  color: string;

  // Tách riêng dung lượng pin (%) và số lần sạc (chu kỳ) dạng tickbox + số
  hasBatteryCapacity: boolean;
  batteryCapacityPercent?: number; // VD: 100
  hasBatteryCycle: boolean;
  batteryCycleCount?: number;      // VD: 14
  batteryHealth?: string;          // Chuỗi tổng hợp để hiển thị nhanh (VD: "Pin 100% • 14 lần sạc")

  // Bảo hành: Có thì bổ sung ngày tháng, Không thì không có lựa chọn gì hết
  hasWarranty: boolean;
  warrantyExpiryDate?: string;     // YYYY-MM-DD hoặc chuỗi ngày tháng khi hasWarranty = true

  conditionNote: string;  // Mô tả ngắn tình trạng ngoại hình (cấn nhẹ góc, đẹp keng 99%,...)
  importPrice: number;    // Giá nhập / Giá vốn (VNĐ)
  salePrice: number;      // Giá bán (VNĐ)
  receiverName: string;   // Người lấy
  sourcerName: string;    // Người kiếm
  sellerName: string;     // Người bán
  delivererName: string;  // Người giao
  status: DeviceStatus;
  driveFolderId?: string;
  driveFolderUrl?: string;
  images: DeviceImage[];
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  gasWebAppUrl: string;
  driveRootFolderId: string;
  geminiApiKey: string;
  organizeByCategory: boolean; // Tạo folder Loại máy -> Serial hay Serial trực tiếp trong Folder Tổng
  showImportPrice: boolean;    // Ẩn/hiện giá nhập trên thẻ ngoài
  shopName: string;
}

export interface ExtractedSpecResult {
  serial?: string;
  deviceType?: DeviceCategory;
  productLine?: ProductLine;
  chip?: ChipFamily;
  ram?: string;
  storage?: string;
  rawDiskText?: string; // Ví dụ: "Khả dụng 219,66 GB / 245,11 GB -> Dự đoán 256GB"
  screenSize?: string;
  color?: string;
  hasBatteryCapacity?: boolean;
  batteryCapacityPercent?: number;
  hasBatteryCycle?: boolean;
  batteryCycleCount?: number;
  hasWarranty?: boolean;
  warrantyExpiryDate?: string;
  conditionNote?: string;
  title?: string;
  confidenceNote?: string;
}
