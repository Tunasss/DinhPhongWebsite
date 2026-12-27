import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  FileText,
  Copy,
  Check,
  Filter,
  CheckSquare,
  Square,
  Sparkles,
  Download,
  Share2,
  ChevronDown,
  Info,
  CheckCircle2,
  SlidersHorizontal,
  Palette,
  Cpu,
  Laptop,
  Smartphone,
  ArrowRight,
  ArrowLeft,
  Eye,
  ListChecks,
  RotateCcw,
} from 'lucide-react';
import { AppleDevice, DeviceStatus, APPLE_COLORS } from '../types';
import {
  IPHONE_SERIES_GROUPS,
  IPHONE_CHIPS,
  getAllIPhoneColors,
  getIPhoneColorsForModel,
  getIPhoneModelSpec,
  isIPhoneProductLine,
} from '../data/iphoneCatalog';

export type PostTemplateType = 'COMPACT' | 'SHOWCASE' | 'DETAILED';

interface PostGeneratorModalProps {
  isOpen: boolean;
  devices: AppleDevice[];
  onClose: () => void;
  onNotify?: (msg: string) => void;
  initialFilter?: {
    productLine?: string;
    chip?: string;
    color?: string;
  };
}

const CIRCLE_NUMBERS = [
  '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩',
  '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳',
];

/**
 * Format số tiền sang dạng VNĐ chuẩn: 26.000.000đ
 */
function formatVND(amount: number): string {
  if (!amount || isNaN(amount)) return '0đ';
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

/**
 * Nhận diện thiết bị iPhone / iPad an toàn
 */
function isIPhoneDevice(d: AppleDevice): boolean {
  return (
    d.deviceType === 'iPhone' ||
    isIPhoneProductLine(d.productLine) ||
    (typeof d.productLine === 'string' && d.productLine.toLowerCase().includes('iphone'))
  );
}

function isIPadDevice(d: AppleDevice): boolean {
  return (
    d.deviceType === 'iPad' ||
    (typeof d.productLine === 'string' && d.productLine.toLowerCase().includes('ipad'))
  );
}

/**
 * Chuẩn hóa tên màu tiếng Anh từ chuỗi lưu "English (Tiếng Việt)".
 * Giữ nguyên "(PRODUCT)RED" khi gặp "(PRODUCT)RED (Đỏ)".
 */
function extractEnglishColor(rawColor?: string): string {
  const trimmed = (rawColor || '').trim();
  if (!trimmed) return '';
  const withoutTrailingParen = trimmed.replace(/\s*\([^)]*\)\s*$/, '').trim();
  const base = withoutTrailingParen || trimmed;
  if (base.toUpperCase() === '(PRODUCT)RED') return '(PRODUCT)RED';
  return base
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

function normalizeColorBase(color?: string): string {
  const trimmed = (color || '').trim();
  if (!trimmed) return '';
  const withoutTrailingParen = trimmed.replace(/\s*\([^)]*\)\s*$/, '').trim();
  return (withoutTrailingParen || trimmed).toLowerCase();
}

/**
 * Định dạng tiêu đề máy chuẩn xác theo form Facebook Đình Phong Store:
 * - MacBook: MacBook Air M4 13” – 16GB / 256GB – Sky Blue
 * - iPad: iPad Air M3 11” – 128GB – Starlight (Không ghi RAM, không N/A)
 * - iPhone: iPhone 14 Plus – 128GB – Midnight (Không ghi RAM, không N/A)
 */
function formatDeviceTitle(d: AppleDevice): string {
  const isIPhone = isIPhoneDevice(d);
  const isIPad = isIPadDevice(d);
  const colorName = extractEnglishColor(d.color);
  const storage = (d.storage || (isIPhone || isIPad ? '128GB' : '256GB')).trim();

  if (isIPhone) {
    const modelName = (d.productLine || 'iPhone').trim();
    return [modelName, storage, colorName].filter(Boolean).join(' – ');
  }

  let lineName = 'MacBook';

  if (isIPad) {
    const pl = (d.productLine || '').toLowerCase();
    if (pl.includes('pro')) {
      lineName = 'iPad Pro';
    } else if (pl.includes('air')) {
      lineName = 'iPad Air';
    } else if (pl.includes('mini')) {
      lineName = 'iPad Mini';
    } else if (pl.includes('gen')) {
      lineName = 'iPad Gen';
    } else {
      lineName = 'iPad';
    }
  } else {
    // MacBook
    const pl = (d.productLine || '').toLowerCase();
    if (pl.includes('air')) {
      lineName = 'MacBook Air';
    } else if (pl.includes('pro')) {
      lineName = 'MacBook Pro';
    } else if (pl.includes('neo')) {
      lineName = 'MacBook Neo';
    } else {
      lineName = 'MacBook';
    }
  }

  // Chip: M4, M3, M2, M1, A16, etc.
  const chip = (d.chip || '').trim();

  // Screen size: 13.6 inch -> 13”, 14.2 inch -> 14”, 15.3 inch -> 15”, 11 inch -> 11”, 10.9 inch -> 10.9”
  let screen = (d.screenSize || '').replace(/inch/i, '').trim();
  if (screen.includes('13.6') || screen === '13.3' || screen === '13') {
    screen = '13”';
  } else if (screen.includes('14.2') || screen === '14') {
    screen = '14”';
  } else if (screen.includes('15.3') || screen === '15') {
    screen = '15”';
  } else if (screen.includes('16.2') || screen === '16') {
    screen = '16”';
  } else if (screen.includes('11')) {
    screen = '11”';
  } else if (screen.includes('10.9')) {
    screen = '10.9”';
  } else if (screen.includes('12.9')) {
    screen = '12.9”';
  } else if (screen) {
    screen = `${screen}”`;
  }

  const parts: string[] = [];
  const modelAndChip = [lineName, chip, screen].filter(Boolean).join(' ');
  parts.push(modelAndChip);

  // Đối với iPad: Chỉ ghi dung lượng ổ đĩa, KHÔNG ghi RAM (tránh N/A)
  if (isIPad) {
    parts.push(storage);
  } else {
    const rawRam = (d.ram || '').trim();
    const ram =
      rawRam && rawRam.toUpperCase() !== 'N/A' && rawRam !== 'undefined'
        ? rawRam
        : '16GB';
    parts.push(`${ram} / ${storage}`);
  }

  if (colorName) parts.push(colorName);

  return parts.join(' – ');
}

/**
 * Định dạng thông tin pin:
 * 🔋 Pin 99%
 * hoặc 🔋 Pin 99% – 86 lần sạc
 */
function formatBattery(d: AppleDevice): string {
  const hasCap =
    d.hasBatteryCapacity &&
    d.batteryCapacityPercent !== undefined &&
    d.batteryCapacityPercent > 0;
  const hasCycle =
    d.hasBatteryCycle &&
    d.batteryCycleCount !== undefined &&
    d.batteryCycleCount >= 0;

  if (hasCap && hasCycle) {
    return `🔋 Pin ${d.batteryCapacityPercent}% – ${d.batteryCycleCount} lần sạc`;
  }
  if (hasCap) {
    return `🔋 Pin ${d.batteryCapacityPercent}%`;
  }
  if (hasCycle) {
    return `🔋 Pin sạc ${d.batteryCycleCount} lần`;
  }
  return '🔋 Pin tốt';
}

/**
 * Định dạng tình trạng ngoại hình:
 * ✨ Ngoại hình đẹp keng
 * ✨ Ngoại hình 98%, một vệt xước
 */
function formatCondition(d: AppleDevice): string {
  let note = (d.conditionNote || '').trim();
  if (!note) note = 'đẹp keng';
  if (!note.toLowerCase().startsWith('ngoại hình')) {
    note = `Ngoại hình ${note}`;
  }
  return `✨ ${note}`;
}

/**
 * Định dạng bảo hành theo quy định mới:
 * - Nếu còn bảo hành hãng: 🛡️ BH hãng đến 03/2027 (hoặc ngày cụ thể)
 * - Nếu hết bảo hành hãng: 🛡️ BH shop 6 tháng – Bao test 30 ngày
 */
function formatWarranty(d: AppleDevice): string {
  if (d.hasWarranty && d.warrantyExpiryDate) {
    let wDate = d.warrantyExpiryDate.trim();
    if (wDate.includes('-')) {
      const parts = wDate.split('-');
      if (parts.length === 3) {
        wDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
      } else if (parts.length === 2) {
        wDate = `${parts[1]}/${parts[0]}`;
      }
    }
    return `🛡️ BH hãng đến ${wDate}`;
  }
  return '🛡️ BH shop 6 tháng – Bao test 30 ngày';
}

/**
 * Footer cố định theo mẫu quy định của Đình Phong Store:
 */
const DEFAULT_POST_FOOTER = `Máy full zin – Không MDM, không iCloud.
🛡️ BH shop 6 tháng – Bao test 30 ngày.

📍 Thủ Đức – TP.HCM

📲 094 578 6642 (Đình Phong)

    092 215 5156 (Vũ)

    033 8195 855 (Minh Quân)`;

/**
 * Tạo danh sách Hashtags tự động theo model, chip và màu sắc
 */
function generateDynamicHashtags(selectedDevices: AppleDevice[]): string {
  const tags = new Set<string>();

  selectedDevices.forEach((d) => {
    const isIPhone = isIPhoneDevice(d);
    const isIPad = isIPadDevice(d);
    const engColor = extractEnglishColor(d.color);
    const cleanColor =
      engColor.toUpperCase() === '(PRODUCT)RED'
        ? 'Red'
        : engColor.replace(/[^a-zA-Z0-9]/g, '');

    if (isIPhone) {
      const cleanModel = (d.productLine || 'iPhone')
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .split(/\s+/)
        .filter(Boolean)
        .map((w, idx) =>
          idx === 0 && w.toLowerCase() === 'iphone'
            ? 'iPhone'
            : w.charAt(0).toUpperCase() + w.slice(1)
        )
        .join('');
      if (cleanModel) {
        tags.add(`#${cleanModel}`);
      }
      tags.add('#iPhone');
      if (cleanColor) {
        tags.add(`#iPhone${cleanColor}`);
      }
      return;
    }

    const pl = (d.productLine || '').replace(/\s+/g, '');
    const chip = (d.chip || '').replace(/\s+/g, '');

    if (pl && chip) {
      tags.add(`#${pl}${chip}`);
    }
    if (chip) {
      if (isIPad) {
        tags.add(`#iPad${chip}`);
      } else {
        tags.add(`#MacBook${chip}`);
      }
    }

    if (cleanColor) {
      if (isIPad) {
        tags.add(`#iPad${cleanColor}`);
      } else {
        tags.add(`#MacBook${cleanColor}`);
      }
    }
  });

  tags.add('#DinhPhongStore');
  tags.add('#SinhVien');

  return Array.from(tags).join(' ');
}

/**
 * Định dạng tiêu đề cho Mẫu Báo Giá Rút Gọn (Mẫu 1):
 * ✨ **MacBook Air M1 13" 8GB/256GB**
 * ✨ **MacBook Air M4 13" 16GB/256GB Sky Blue**
 * ✨ **iPad Air M3 11" 128GB Starlight**
 * ✨ **iPhone 14 Plus 128GB Midnight**
 */
function formatDeviceTitleCompact(d: AppleDevice): string {
  const isIPhone = isIPhoneDevice(d);
  const isIPad = isIPadDevice(d);
  const colorName = extractEnglishColor(d.color);
  const storage = (d.storage || (isIPhone || isIPad ? '128GB' : '256GB')).trim();

  if (isIPhone) {
    const modelName = (d.productLine || 'iPhone').trim();
    const parts = [modelName, storage, colorName].filter(Boolean);
    return `✨ **${parts.join(' ')}**`;
  }

  let lineName = 'MacBook Air';
  if (isIPad) {
    const pl = (d.productLine || '').toLowerCase();
    if (pl.includes('pro')) lineName = 'iPad Pro';
    else if (pl.includes('air')) lineName = 'iPad Air';
    else if (pl.includes('mini')) lineName = 'iPad Mini';
    else if (pl.includes('gen')) lineName = 'iPad Gen';
    else lineName = 'iPad';
  } else {
    const pl = (d.productLine || '').toLowerCase();
    if (pl.includes('pro')) lineName = 'MacBook Pro';
    else if (pl.includes('air')) lineName = 'MacBook Air';
    else if (pl.includes('neo')) lineName = 'MacBook Neo';
    else lineName = 'MacBook';
  }

  const chip = (d.chip || '').trim();

  // Screen size: 13.6", 14", 15", 16", 11", 10.9"
  let screen = (d.screenSize || '').replace(/inch/i, '').trim();
  if (screen.includes('13.6')) screen = '13.6"';
  else if (screen.includes('13.3') || screen === '13') screen = '13"';
  else if (screen.includes('14.2') || screen === '14') screen = '14"';
  else if (screen.includes('15.3') || screen === '15') screen = '15"';
  else if (screen.includes('16.2') || screen === '16') screen = '16"';
  else if (screen.includes('11')) screen = '11"';
  else if (screen.includes('10.9')) screen = '10.9"';
  else if (screen.includes('12.9')) screen = '12.9"';
  else if (screen) screen = `${screen}"`;

  const titleParts: string[] = [lineName];
  if (chip) titleParts.push(chip);
  if (screen) titleParts.push(screen);

  if (isIPad) {
    titleParts.push(storage);
  } else {
    const rawRam = (d.ram || '').trim();
    const ram =
      rawRam && rawRam.toUpperCase() !== 'N/A' && rawRam !== 'undefined'
        ? rawRam
        : '16GB';
    titleParts.push(`${ram}/${storage}`);
  }

  if (colorName) titleParts.push(colorName);

  // Ghi chú GPU nếu có ví dụ (10GPU)
  const fullText = `${d.title || ''} ${d.conditionNote || ''}`;
  if (
    fullText.includes('10GPU') ||
    fullText.includes('10 GPU') ||
    fullText.includes('10-core GPU')
  ) {
    titleParts.push('(10GPU)');
  }

  return `✨ **${titleParts.join(' ')}**`;
}

/**
 * Định dạng dòng pin & giá cho Mẫu 1 (Báo Giá Rút Gọn):
 * 🔋 Pin 90% • 💰 **10.990.000đ**
 * hoặc
 * 🔋 Pin 100% • 68 lần sạc • 💰 **25.290.000đ**
 * hoặc khi có bảo hành Apple:
 * 🔋 Pin 100% • 🛡️ BH Apple 03/2027
 * 💰 **27.390.000đ**
 */
function formatBatteryAndPriceCompact(d: AppleDevice): string {
  const hasCap =
    d.hasBatteryCapacity &&
    d.batteryCapacityPercent !== undefined &&
    d.batteryCapacityPercent > 0;
  const hasCycle =
    d.hasBatteryCycle &&
    d.batteryCycleCount !== undefined &&
    d.batteryCycleCount > 0;

  let batText = '🔋 Pin tốt';
  if (hasCap && hasCycle) {
    batText = `🔋 Pin ${d.batteryCapacityPercent}% • ${d.batteryCycleCount} lần sạc`;
  } else if (hasCap) {
    batText = `🔋 Pin ${d.batteryCapacityPercent}%`;
  } else if (hasCycle) {
    batText = `🔋 Pin sạc ${d.batteryCycleCount} lần`;
  }

  const hasAppleW =
    d.hasWarranty &&
    d.warrantyExpiryDate &&
    d.warrantyExpiryDate.trim().length > 0;

  if (hasAppleW) {
    let wDate = d.warrantyExpiryDate!.trim();
    if (wDate.includes('-')) {
      const parts = wDate.split('-');
      if (parts.length === 3) {
        wDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
      } else if (parts.length === 2) {
        wDate = `${parts[1]}/${parts[0]}`;
      }
    }
    return `${batText} • 🛡️ BH Apple ${wDate}\n💰 **${formatVND(d.salePrice)}**`;
  }

  return `${batText} • 🛡️ BH Shop 6T • 💰 **${formatVND(d.salePrice)}**`;
}

/**
 * MẪU 1: BÁO GIÁ RÚT GỌN (Theo đúng ảnh mẫu người dùng gửi)
 */
function buildCompactPost(selectedDevices: AppleDevice[]): string {
  if (!selectedDevices || selectedDevices.length === 0) return '';

  const entries = selectedDevices.map((d) => {
    const title = formatDeviceTitleCompact(d);
    const batAndPrice = formatBatteryAndPriceCompact(d);
    return `${title}\n${batAndPrice}`;
  });

  const hashtagString = generateDynamicHashtags(selectedDevices);

  return `${entries.join('\n\n')}\n\n${DEFAULT_POST_FOOTER}\n\n${hashtagString}`;
}

/**
 * MẪU 2: BÀI SALE DÒNG MÁY / SHOWCASE (Theo mẫu text người dùng cung cấp)
 */
function buildShowcasePost(selectedDevices: AppleDevice[]): string {
  if (!selectedDevices || selectedDevices.length === 0) return '';

  const first = selectedDevices[0];
  const isIPhone = isIPhoneDevice(first);
  const isIPad = isIPadDevice(first);

  // Header Title
  let mainTitle = '';
  const plName = (
    first.productLine || (isIPhone ? 'iPhone' : isIPad ? 'iPad' : 'MacBook')
  ).toUpperCase();
  const chipStr = first.chip ? `(${first.chip.toUpperCase()})` : '';
  const storageStr = (first.storage || '128GB').toUpperCase();

  if (isIPhone) {
    mainTitle = `${plName} ${storageStr}`.replace(/\s+/g, ' ').trim();
  } else if (isIPad) {
    mainTitle = `${plName} ${chipStr} ${storageStr} – WIFI`.replace(/\s+/g, ' ');
  } else {
    let screen = (first.screenSize || '').replace(/inch/i, '').trim();
    if (screen.includes('13.6')) screen = '13.6"';
    else if (screen.includes('13.3') || screen === '13') screen = '13"';
    else if (screen.includes('14.2') || screen === '14') screen = '14"';
    else if (screen.includes('15.3') || screen === '15') screen = '15"';
    else if (screen.includes('16.2') || screen === '16') screen = '16"';
    else if (screen) screen = `${screen}"`;

    const ramStr =
      first.ram && first.ram.trim().toUpperCase() !== 'N/A' ? `${first.ram}/` : '';
    mainTitle = `${plName} ${chipStr} ${screen} ${ramStr}${storageStr}`.replace(
      /\s+/g,
      ' '
    );
  }

  // Thông số bullet
  const chipVal = first.chip || (isIPhone || isIPad ? 'A-Series' : 'Apple Silicon');
  let screenText = (
    first.screenSize || (isIPhone ? '6.1 inch' : isIPad ? '11 inch' : '13.6 inch')
  ).trim();
  if (!screenText.toLowerCase().includes('inch')) {
    screenText = `${screenText} inch`;
  }

  let specBullet = '';
  if (isIPhone || isIPad) {
    specBullet = `• Chip Apple ${chipVal} | Dung lượng ${first.storage || '128GB'} | Màn hình ${screenText}`;
  } else {
    const ramText =
      first.ram && first.ram.trim().toUpperCase() !== 'N/A' ? `RAM ${first.ram} | ` : '';
    specBullet = `• Chip Apple ${chipVal} | ${ramText}SSD ${first.storage || '256GB'} | Màn hình ${screenText}`;
  }

  // Pin bullet: Tìm dải pin
  const batteryCaps = selectedDevices
    .map((d) => d.batteryCapacityPercent)
    .filter((p): p is number => typeof p === 'number' && p > 0);

  let pinBullet = '• Pin 9x–100%';
  if (batteryCaps.length > 0) {
    const minBat = Math.min(...batteryCaps);
    const maxBat = Math.max(...batteryCaps);
    if (minBat >= 90 && maxBat === 100) {
      pinBullet = '• Pin 9x–100%';
    } else if (minBat === maxBat) {
      pinBullet = `• Pin ${minBat}%`;
    } else {
      pinBullet = `• Pin ${minBat}%–${maxBat}%`;
    }
  }

  // Ngoại hình bullet
  const hasFullbox = selectedDevices.some(
    (d) =>
      d.conditionNote?.toLowerCase().includes('box') ||
      d.title?.toLowerCase().includes('box')
  );
  const conditionBullet = hasFullbox
    ? '• Ngoại hình đẹp, fullbox'
    : '• Ngoại hình đẹp keng 99%';

  // Giá bán khởi điểm
  const prices = selectedDevices.map((d) => d.salePrice).filter((p) => p > 0);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  let priceLine = '💰 Giá cực tốt';
  if (minPrice > 0) {
    const million = Math.floor(minPrice / 1000000);
    priceLine = `💰 Giá chỉ từ ${million}.x triệu`;
  }

  // Nếu chọn nhiều máy, thêm danh sách chi tiết các bản
  let machinesSublist = '';
  if (selectedDevices.length > 1) {
    const items = selectedDevices.map((d, i) => {
      const col = extractEnglishColor(d.color);
      const pin =
        d.hasBatteryCapacity && d.batteryCapacityPercent
          ? `Pin ${d.batteryCapacityPercent}%`
          : 'Pin zin';
      const w =
        d.hasWarranty && d.warrantyExpiryDate
          ? `BH Apple ${d.warrantyExpiryDate}`
          : 'BH Shop 6T';
      return `  ${i + 1}. ${col || 'Bản chuẩn'} • ${pin} • ${w} ➔ ${formatVND(d.salePrice)}`;
    });
    machinesSublist = `\n\n✨ CÁC BẢN MÁY SẴN HÀNG:\n${items.join('\n')}`;
  }

  const hashtagString = generateDynamicHashtags(selectedDevices);

  return `${mainTitle}

${specBullet}
${pinBullet}
${conditionBullet}
• Zin nguyên bản, không MDM, không iCloud

${priceLine}${machinesSublist}

ƯU ĐÃI & CHÍNH SÁCH
• Thu cũ đổi mới – hỗ trợ trả góp
• 🛡️ BH shop 6 tháng – Bao test 30 ngày
• Giao hàng COD toàn quốc

📍 Thủ Đức – TP.HCM
📲 094 578 6642 (Đình Phong)
    092 215 5156 (Vũ)
    033 8195 855 (Minh Quân)

Inbox để nhận hình ảnh và giá chi tiết từng máy nhé!

${hashtagString}`;
}

/**
 * MẪU 3: DANH SÁCH CHI TIẾT ① ② ③
 */
function buildDetailedPost(selectedDevices: AppleDevice[]): string {
  if (!selectedDevices || selectedDevices.length === 0) return '';

  const entries = selectedDevices.map((d, index) => {
    const num =
      index < CIRCLE_NUMBERS.length ? CIRCLE_NUMBERS[index] : `(${index + 1})`;
    const titleLine = `${num} ${formatDeviceTitle(d)}`;
    const batteryLine = formatBattery(d);
    const conditionLine = formatCondition(d);
    const warrantyLine = formatWarranty(d);
    const priceLine = `💰 ${formatVND(d.salePrice)}`;

    return [titleLine, batteryLine, conditionLine, warrantyLine, priceLine].join(
      '\n'
    );
  });

  const hashtagString = generateDynamicHashtags(selectedDevices);

  return `${entries.join('\n\n')}\n\n${DEFAULT_POST_FOOTER}\n\n${hashtagString}`;
}

export const PostGeneratorModal: React.FC<PostGeneratorModalProps> = ({
  isOpen,
  devices,
  onClose,
  onNotify,
  initialFilter,
}) => {
  // Quản lý tab trên mobile: 1: Chọn máy (List & Filter) | 2: Xem trước bài & Copy
  const [activeTab, setActiveTab] = useState<'SELECT' | 'PREVIEW'>('SELECT');

  // Trạng thái bộ lọc máy
  const [selectedProductLine, setSelectedProductLine] = useState<string>(
    initialFilter?.productLine || 'ALL'
  );
  const [selectedChip, setSelectedChip] = useState<string>(
    initialFilter?.chip || 'ALL'
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    initialFilter?.color || 'ALL'
  );
  const [selectedStatus, setSelectedStatus] = useState<DeviceStatus | 'ALL'>(
    'available'
  );
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Danh sách ID máy được tick chọn
  const [selectedDeviceIds, setSelectedDeviceIds] = useState<Set<string>>(
    new Set()
  );

  // Quản lý mẫu bài viết: COMPACT (Báo giá gọn) | SHOWCASE (Bài sale dòng) | DETAILED (Chi tiết ①②③)
  const [selectedTemplate, setSelectedTemplate] = useState<PostTemplateType>('COMPACT');

  // Nội dung bài viết tùy biến (nếu người dùng muốn sửa trực tiếp)
  const [customPostContent, setCustomPostContent] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Đếm số lượng máy sẵn lọc theo từng dòng máy (để hiển thị badge số lượng trong dropdown)
  const stockCountByLine = useMemo(() => {
    const map = new Map<string, number>();
    devices.forEach((d) => {
      if (selectedStatus !== 'ALL' && d.status !== selectedStatus) return;
      if (d.productLine) {
        map.set(d.productLine, (map.get(d.productLine) || 0) + 1);
      }
      if (isIPhoneDevice(d)) {
        map.set('IPHONE_ALL', (map.get('IPHONE_ALL') || 0) + 1);
        const spec = getIPhoneModelSpec(d.productLine);
        if (spec) {
          const sKey = `IPHONE_SERIES:${spec.series}`;
          map.set(sKey, (map.get(sKey) || 0) + 1);
        }
      }
    });
    return map;
  }, [devices, selectedStatus]);

  // Danh sách Chip động (M-Series + A-Series / iPhone + chip thực tế trong kho)
  const { mSeriesChipOptions, aSeriesChipOptions } = useMemo(() => {
    const baseM = [
      'M5',
      'M5 Pro',
      'M5 Max',
      'M4',
      'M4 Pro',
      'M4 Max',
      'M3',
      'M3 Pro',
      'M3 Max',
      'M2',
      'M2 Pro',
      'M2 Max',
      'M1',
      'M1 Pro',
      'M1 Max',
    ];
    const extraM: string[] = [];
    const extraA: string[] = [];

    devices.forEach((d) => {
      const c = (d.chip || '').trim();
      if (!c) return;
      if (c.startsWith('M') && !baseM.includes(c) && !extraM.includes(c)) {
        extraM.push(c);
      } else if (
        c.startsWith('A') &&
        !(IPHONE_CHIPS as readonly string[]).includes(c) &&
        c !== 'A16' &&
        c !== 'A-Series' &&
        !extraA.includes(c)
      ) {
        extraA.push(c);
      }
    });

    return {
      mSeriesChipOptions: [...baseM, ...extraM],
      aSeriesChipOptions: Array.from(
        new Set<string>([...IPHONE_CHIPS, 'A16', 'A-Series', ...extraA])
      ),
    };
  }, [devices]);

  // Danh sách Màu sắc động (gộp màu thực tế trong kho + màu chuẩn iPhone catalog + màu Apple chuẩn)
  const colorFilterOptions = useMemo(() => {
    const labelByBase = new Map<string, string>();
    const countByBase = new Map<string, number>();

    devices.forEach((d) => {
      if (selectedStatus !== 'ALL' && d.status !== selectedStatus) return;
      const c = (d.color || '').trim();
      if (!c) return;
      const base = normalizeColorBase(c);
      countByBase.set(base, (countByBase.get(base) || 0) + 1);
      if (!labelByBase.has(base)) {
        labelByBase.set(base, c);
      }
    });

    const ordered: string[] = [];
    const seen = new Set<string>();
    const addColor = (label: string) => {
      const trimmed = (label || '').trim();
      if (!trimmed) return;
      const base = normalizeColorBase(trimmed);
      if (!seen.has(base)) {
        seen.add(base);
        ordered.push(labelByBase.get(base) || trimmed);
      }
    };

    if (isIPhoneProductLine(selectedProductLine)) {
      getIPhoneColorsForModel(selectedProductLine).forEach((c) => addColor(c.label));
    }

    Array.from(labelByBase.values())
      .sort((a, b) => a.localeCompare(b))
      .forEach((c) => addColor(c));

    if (
      selectedProductLine === 'IPHONE_ALL' ||
      selectedProductLine.startsWith('IPHONE_SERIES:') ||
      isIPhoneProductLine(selectedProductLine)
    ) {
      getAllIPhoneColors().forEach((c) => addColor(c.label));
    }

    APPLE_COLORS.forEach((c) => addColor(c));
    getAllIPhoneColors().forEach((c) => addColor(c.label));

    return { ordered, countByBase };
  }, [devices, selectedStatus, selectedProductLine]);

  // Lọc danh sách máy theo các tiêu chí đã chọn
  const filteredDevices = useMemo(() => {
    return devices.filter((d) => {
      if (selectedStatus !== 'ALL' && d.status !== selectedStatus) return false;

      if (selectedProductLine !== 'ALL') {
        const isIPhone = isIPhoneDevice(d);
        const isIPad = isIPadDevice(d);

        if (selectedProductLine === 'MACBOOK_ALL') {
          if (d.deviceType !== 'MacBook') return false;
        } else if (selectedProductLine === 'IPAD_ALL') {
          if (!isIPad) return false;
        } else if (selectedProductLine === 'IPHONE_ALL') {
          if (!isIPhone) return false;
        } else if (selectedProductLine.startsWith('IPHONE_SERIES:')) {
          const targetSeries = selectedProductLine.slice('IPHONE_SERIES:'.length);
          const spec = getIPhoneModelSpec(d.productLine);
          if (!spec || spec.series !== targetSeries) return false;
        } else if (selectedProductLine === 'MacBook Air') {
          if (isIPad || isIPhone || !d.productLine?.toLowerCase().includes('air')) return false;
        } else if (selectedProductLine === 'MacBook Pro') {
          if (isIPad || isIPhone || !d.productLine?.toLowerCase().includes('pro')) return false;
        } else if (selectedProductLine === 'MacBook Neo') {
          if (isIPad || isIPhone || !d.productLine?.toLowerCase().includes('neo')) return false;
        } else if (selectedProductLine === 'iPad Air') {
          if (!isIPad || !d.productLine?.toLowerCase().includes('air')) return false;
        } else if (selectedProductLine === 'iPad Pro') {
          if (!isIPad || !d.productLine?.toLowerCase().includes('pro')) return false;
        } else if (selectedProductLine === 'iPad Gen') {
          if (!isIPad || !d.productLine?.toLowerCase().includes('gen')) return false;
        } else if (selectedProductLine === 'iPad Mini') {
          if (!isIPad || !d.productLine?.toLowerCase().includes('mini')) return false;
        } else if (d.productLine !== selectedProductLine) {
          return false;
        }
      }

      if (selectedChip !== 'ALL') {
        if (selectedChip === 'M5_GROUP' && !d.chip.startsWith('M5')) return false;
        else if (selectedChip === 'M4_GROUP' && !d.chip.startsWith('M4')) return false;
        else if (selectedChip === 'M3_GROUP' && !d.chip.startsWith('M3')) return false;
        else if (selectedChip === 'M2_GROUP' && !d.chip.startsWith('M2')) return false;
        else if (selectedChip === 'M1_GROUP' && !d.chip.startsWith('M1')) return false;
        else if (selectedChip === 'A_SERIES_ALL' && !d.chip.startsWith('A')) return false;
        else if (
          ![
            'M5_GROUP',
            'M4_GROUP',
            'M3_GROUP',
            'M2_GROUP',
            'M1_GROUP',
            'A_SERIES_ALL',
          ].includes(selectedChip) &&
          d.chip !== selectedChip
        ) {
          return false;
        }
      }

      if (selectedColor !== 'ALL') {
        const devColor = (d.color || '').trim().toLowerCase();
        const targetColor = selectedColor.trim().toLowerCase();
        const devBase = normalizeColorBase(d.color);
        const targetBase = normalizeColorBase(selectedColor);
        if (devColor !== targetColor && (!devBase || !targetBase || devBase !== targetBase)) {
          return false;
        }
      }

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const text = `${d.title} ${d.serial} ${d.productLine} ${d.color} ${d.chip} ${d.conditionNote}`.toLowerCase();
        if (!text.includes(q)) return false;
      }

      return true;
    });
  }, [
    devices,
    selectedStatus,
    selectedProductLine,
    selectedChip,
    selectedColor,
    searchTerm,
  ]);

  const filteredIds = useMemo(
    () => filteredDevices.map((d) => d.id),
    [filteredDevices]
  );

  // Khi modal mở, đồng bộ bộ lọc hiện tại từ thanh lọc chính & chọn tất cả máy khớp
  useEffect(() => {
    if (isOpen) {
      setSelectedProductLine(initialFilter?.productLine || 'ALL');
      setSelectedChip(initialFilter?.chip || 'ALL');
      setSelectedColor(initialFilter?.color || 'ALL');
      setCustomPostContent(null);
      setActiveTab('SELECT');
    }
  }, [isOpen, initialFilter?.productLine, initialFilter?.chip, initialFilter?.color]);

  // Cập nhật selectedDeviceIds khi modal mở hoặc filteredIds thay đổi
  useEffect(() => {
    if (isOpen) {
      setSelectedDeviceIds(new Set(filteredIds));
      setCustomPostContent(null);
    }
  }, [filteredIds, isOpen]);

  // Danh sách các máy đã được tick chọn (theo đúng thứ tự lọc)
  const selectedDevices = useMemo(() => {
    return filteredDevices.filter((d) => selectedDeviceIds.has(d.id));
  }, [filteredDevices, selectedDeviceIds]);

  // Tự động tạo bài đăng khi danh sách máy đã chọn hoặc mẫu bài thay đổi
  const generatedPost = useMemo(() => {
    if (customPostContent !== null) return customPostContent;
    if (selectedTemplate === 'COMPACT') return buildCompactPost(selectedDevices);
    if (selectedTemplate === 'SHOWCASE') return buildShowcasePost(selectedDevices);
    return buildDetailedPost(selectedDevices);
  }, [selectedDevices, selectedTemplate, customPostContent]);

  if (!isOpen) return null;

  const handleToggleSelectAll = () => {
    if (selectedDeviceIds.size === filteredIds.length) {
      setSelectedDeviceIds(new Set());
    } else {
      setSelectedDeviceIds(new Set(filteredIds));
    }
    setCustomPostContent(null);
  };

  const handleToggleDevice = (id: string) => {
    const next = new Set(selectedDeviceIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedDeviceIds(next);
    setCustomPostContent(null);
  };

  const handleCopyPost = async () => {
    if (!generatedPost.trim()) {
      onNotify?.('Chưa chọn máy nào để tạo bài đăng.');
      return;
    }
    try {
      await navigator.clipboard.writeText(generatedPost);
      setIsCopied(true);
      onNotify?.(
        '✓ Đã sao chép bài đăng (Không kèm Serial)! Bạn có thể dán ngay lên Facebook.'
      );
      setTimeout(() => setIsCopied(false), 3000);
    } catch (e) {
      onNotify?.('Không thể tự động sao chép. Hãy bôi đen và nhấn Ctrl + C.');
    }
  };

  const handleDownloadTxt = () => {
    if (!generatedPost.trim()) return;
    const blob = new Blob([generatedPost], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BaiDang_DinhPhongStore_${new Date()
      .toISOString()
      .slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify?.('Đã tải file bài viết (.txt) về máy!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[94vh] max-h-[94vh]">
        {/* Header Modal */}
        <div className="p-3 sm:p-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-inner shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/20 text-blue-100 text-[10px] font-bold mb-0.5">
                <Sparkles className="w-3 h-3 text-cyan-300" />
                <span>Form Chuẩn Đình Phong Store</span>
              </div>
              <h2 className="text-sm sm:text-base font-black tracking-tight leading-snug">
                Tạo List Máy Đăng Bài Facebook
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            title="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Thanh Điều Hướng 2 Bước Rõ Ràng (Tối ưu đặc biệt cho điện thoại) */}
        <div className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 p-1.5 px-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            {/* Nút Tab 1 */}
            <button
              type="button"
              onClick={() => setActiveTab('SELECT')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer ${
                activeTab === 'SELECT'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-transparent hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <ListChecks className="w-4 h-4" />
              <span>Bước 1: Chọn máy ({selectedDevices.length})</span>
            </button>

            {/* Nút Tab 2 */}
            <button
              type="button"
              onClick={() => setActiveTab('PREVIEW')}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer ${
                activeTab === 'PREVIEW'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-transparent hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Bước 2: Xem &amp; Copy bài</span>
              {selectedDevices.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-semibold">
            <span>
              Đã chọn: <b className="text-blue-600 dark:text-blue-400">{selectedDevices.length}</b>/{filteredDevices.length} máy
            </span>
          </div>
        </div>

        {/* Thân Modal: Trên mobile hiển thị theo Tab, Trên desktop (lg) hiển thị 2 cột song song */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
          {/* CỘT 1: BỘ LỌC & DANH SÁCH MÁY TICKBOX */}
          <div
            className={`lg:col-span-6 flex flex-col h-full overflow-hidden ${
              activeTab === 'SELECT' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {/* 1. Khu vực Bộ lọc (Cố định ở trên) */}
            <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 shrink-0 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-blue-500" />
                  <span>Bộ lọc danh sách</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                  {filteredDevices.length} máy phù hợp
                </span>
              </div>

              {/* Grid dropdown bộ lọc */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-xs">
                {/* Dòng máy */}
                <div>
                  <select
                    value={selectedProductLine}
                    onChange={(e) => {
                      setSelectedProductLine(e.target.value);
                      setCustomPostContent(null);
                    }}
                    className="w-full px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-[11px] sm:text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none truncate"
                  >
                    <option value="ALL">Mọi dòng máy</option>
                    <optgroup label="💻 MacBook">
                      <option value="MACBOOK_ALL">Tất cả MacBook</option>
                      <option value="MacBook Air">MacBook Air</option>
                      <option value="MacBook Pro">MacBook Pro</option>
                      <option value="MacBook Neo">MacBook Neo</option>
                    </optgroup>
                    <optgroup label="📱 iPad">
                      <option value="IPAD_ALL">Tất cả iPad</option>
                      <option value="iPad Pro">iPad Pro</option>
                      <option value="iPad Air">iPad Air</option>
                      <option value="iPad Gen">iPad Gen</option>
                      <option value="iPad Mini">iPad Mini</option>
                    </optgroup>
                    <optgroup label="📲 iPhone">
                      <option value="IPHONE_ALL">
                        Tất cả iPhone
                        {(stockCountByLine.get('IPHONE_ALL') || 0) > 0
                          ? ` (${stockCountByLine.get('IPHONE_ALL')})`
                          : ''}
                      </option>
                      {IPHONE_SERIES_GROUPS.map((group) => {
                        const sKey = `IPHONE_SERIES:${group.series}`;
                        const sCount = stockCountByLine.get(sKey) || 0;
                        return (
                          <React.Fragment key={group.series}>
                            <option value={sKey}>
                              ── {group.series}
                              {sCount > 0 ? ` (${sCount})` : ''}
                            </option>
                            {group.models.map((m) => {
                              const mCount = stockCountByLine.get(m.modelName) || 0;
                              return (
                                <option key={m.modelName} value={m.modelName}>
                                  {m.modelName}
                                  {mCount > 0 ? ` (${mCount})` : ''}
                                </option>
                              );
                            })}
                          </React.Fragment>
                        );
                      })}
                    </optgroup>
                  </select>
                </div>

                {/* Chip */}
                <div>
                  <select
                    value={selectedChip}
                    onChange={(e) => {
                      setSelectedChip(e.target.value);
                      setCustomPostContent(null);
                    }}
                    className="w-full px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-[11px] sm:text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none truncate"
                  >
                    <option value="ALL">Mọi loại Chip</option>
                    <optgroup label="💻 Nhóm Apple M-Series">
                      <option value="M5_GROUP">Tất cả Apple M5</option>
                      <option value="M4_GROUP">Tất cả Apple M4</option>
                      <option value="M3_GROUP">Tất cả Apple M3</option>
                      <option value="M2_GROUP">Tất cả Apple M2</option>
                      <option value="M1_GROUP">Tất cả Apple M1</option>
                      {mSeriesChipOptions.map((chip) => (
                        <option key={chip} value={chip}>
                          {chip}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="📲 Chip iPhone / A-Series">
                      <option value="A_SERIES_ALL">Tất cả Chip A-Series</option>
                      {aSeriesChipOptions.map((chip) => (
                        <option key={chip} value={chip}>
                          {chip}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="🖥️ Khác">
                      <option value="Intel">Intel</option>
                    </optgroup>
                  </select>
                </div>

                {/* Màu sắc */}
                <div>
                  <select
                    value={selectedColor}
                    onChange={(e) => {
                      setSelectedColor(e.target.value);
                      setCustomPostContent(null);
                    }}
                    className="w-full px-2 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-[11px] sm:text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none truncate"
                  >
                    <option value="ALL">Mọi màu</option>
                    {colorFilterOptions.ordered.map((col) => {
                      const count =
                        colorFilterOptions.countByBase.get(normalizeColorBase(col)) || 0;
                      return (
                        <option key={col} value={col}>
                          {col}
                          {count > 0 ? ` (${count})` : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              {/* Tìm kiếm nhanh */}
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  placeholder="Gõ tìm Serial, màu, cấu hình..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProductLine('ALL');
                    setSelectedChip('ALL');
                    setSelectedColor('ALL');
                    setSearchTerm('');
                    setCustomPostContent(null);
                  }}
                  className="px-2.5 py-1.5 text-[11px] font-bold rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 transition cursor-pointer shrink-0"
                >
                  Xóa lọc
                </button>
              </div>

              {/* Thanh chọn tất cả */}
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={handleToggleSelectAll}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  {selectedDeviceIds.size === filteredIds.length &&
                  filteredIds.length > 0 ? (
                    <>
                      <CheckSquare className="w-4 h-4 text-blue-600" />
                      <span>Bỏ chọn tất cả</span>
                    </>
                  ) : (
                    <>
                      <Square className="w-4 h-4 text-slate-400" />
                      <span>Chọn tất cả ({filteredIds.length} máy)</span>
                    </>
                  )}
                </button>

                <span className="text-[11px] font-semibold text-slate-500">
                  Đã tick: <b>{selectedDevices.length}</b> máy
                </span>
              </div>
            </div>

            {/* 2. Danh sách máy Cuộn Thoải Mái */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2">
              {filteredDevices.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-4">
                  <Laptop className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Không có máy nào thỏa mãn bộ lọc
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Thử chọn dòng máy, chip hoặc màu sắc khác.
                  </p>
                </div>
              ) : (
                filteredDevices.map((d, index) => {
                  const isChecked = selectedDeviceIds.has(d.id);
                  const circleNum =
                    index < CIRCLE_NUMBERS.length
                      ? CIRCLE_NUMBERS[index]
                      : `(${index + 1})`;

                  return (
                    <div
                      key={d.id}
                      onClick={() => handleToggleDevice(d.id)}
                      className={`p-2.5 sm:p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 select-none ${
                        isChecked
                          ? 'bg-blue-50/80 border-blue-400 dark:bg-blue-950/40 dark:border-blue-600/70 shadow-xs'
                          : 'bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/60 border-slate-200 dark:border-slate-800 opacity-70'
                      }`}
                    >
                      {/* Checkbox */}
                      <div className="pt-0.5 shrink-0">
                        {isChecked ? (
                          <div className="w-5 h-5 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-lg border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800" />
                        )}
                      </div>

                      {/* Chi tiết máy */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <div className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                            <span className="text-blue-600 dark:text-blue-400 mr-1 font-bold">
                              {circleNum}
                            </span>
                            {d.title || `${d.productLine} ${d.chip} ${d.storage}`}
                          </div>
                          <span className="font-black text-xs text-emerald-600 dark:text-emerald-400 shrink-0">
                            {formatVND(d.salePrice)}
                          </span>
                        </div>

                        {/* Badges thông tin */}
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                          {isIPhoneDevice(d) && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 font-bold">
                              <Smartphone className="w-2.5 h-2.5" /> iPhone
                            </span>
                          )}
                          <span className="px-1.5 py-0.5 rounded font-mono font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            SN: {d.serial}
                          </span>

                          {d.color && (
                            <span className="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 font-semibold">
                              {extractEnglishColor(d.color)}
                            </span>
                          )}

                          {d.hasBatteryCapacity && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-semibold">
                              Pin {d.batteryCapacityPercent}%{' '}
                              {d.hasBatteryCycle ? `• ${d.batteryCycleCount}L` : ''}
                            </span>
                          )}

                          {d.conditionNote && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 font-medium">
                              {d.conditionNote}
                            </span>
                          )}

                          <span
                            className={`px-1.5 py-0.5 rounded font-medium ${
                              d.hasWarranty && d.warrantyExpiryDate
                                ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {d.hasWarranty && d.warrantyExpiryDate
                              ? `BH: ${d.warrantyExpiryDate}`
                              : 'BH Shop 6T'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Thanh Nút Tiếp Tục ở đáy (Đặc biệt hữu ích trên Mobile) */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Đã chọn: <b className="text-blue-600 font-black">{selectedDevices.length}</b> máy
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('PREVIEW')}
                disabled={selectedDevices.length === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-blue-500/25 transition cursor-pointer disabled:opacity-50"
              >
                <span>Xem trước bài viết</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CỘT 2: XEM TRƯỚC BÀI ĐĂNG (LIVE PREVIEW & COPY) */}
          <div
            className={`lg:col-span-6 flex flex-col h-full overflow-hidden bg-slate-50/50 dark:bg-slate-900/50 ${
              activeTab === 'PREVIEW' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {/* Header Cột Preview */}
            <div className="p-3 sm:p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('SELECT')}
                  className="lg:hidden p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mr-1"
                  title="Quay lại chọn máy"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Nội dung bài viết Facebook (Live Preview)
                </h3>
              </div>

              <button
                type="button"
                onClick={handleDownloadTxt}
                disabled={!generatedPost.trim()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-300 transition cursor-pointer disabled:opacity-50"
                title="Tải văn bản bài viết về máy (.txt)"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Tải .txt</span>
              </button>
            </div>

            {/* Thanh Chọn Mẫu Bài Viết (3 Mẫu Chuẩn FB) */}
            <div className="p-2 sm:p-2.5 mx-3 sm:mx-4 mt-2.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-1.5 shrink-0">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Chọn mẫu bài đăng ({selectedDevices.length} máy đã chọn)
                </span>
                {customPostContent !== null && (
                  <button
                    type="button"
                    onClick={() => setCustomPostContent(null)}
                    className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    title="Khôi phục lại bài viết tự động theo mẫu"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Khôi phục mẫu</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {/* Mẫu 1 */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTemplate('COMPACT');
                    setCustomPostContent(null);
                  }}
                  className={`py-1.5 px-1 sm:px-2 rounded-xl text-center font-bold text-[11px] sm:text-xs transition cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                    selectedTemplate === 'COMPACT'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 ring-2 ring-blue-500/30'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Mẫu 1</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] opacity-85 font-normal truncate max-w-full">
                    Báo giá gọn
                  </span>
                </button>

                {/* Mẫu 2 */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTemplate('SHOWCASE');
                    setCustomPostContent(null);
                  }}
                  className={`py-1.5 px-1 sm:px-2 rounded-xl text-center font-bold text-[11px] sm:text-xs transition cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                    selectedTemplate === 'SHOWCASE'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 ring-2 ring-indigo-500/30'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <Share2 className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Mẫu 2</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] opacity-85 font-normal truncate max-w-full">
                    Bài sale dòng
                  </span>
                </button>

                {/* Mẫu 3 */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTemplate('DETAILED');
                    setCustomPostContent(null);
                  }}
                  className={`py-1.5 px-1 sm:px-2 rounded-xl text-center font-bold text-[11px] sm:text-xs transition cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                    selectedTemplate === 'DETAILED'
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-500/25 ring-2 ring-violet-500/30'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-violet-200" />
                    <span>Mẫu 3</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] opacity-85 font-normal truncate max-w-full">
                    Chi tiết ①②③
                  </span>
                </button>
              </div>
            </div>

            {/* Banner Lưu ý không copy serial */}
            <div className="p-2 sm:p-2.5 mx-3 sm:mx-4 mt-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-800 dark:text-blue-300 text-[11px] flex items-center gap-2 shrink-0">
              <Info className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                <b>Tự động ẩn Serial:</b> Văn bản copy hoàn toàn <b>không chứa số Serial</b>, tuỳ chọn 3 mẫu bài viết chuẩn shop.
              </span>
            </div>

            {/* Ô Textarea Live Preview */}
            <div className="flex-1 p-3 sm:p-4 overflow-hidden">
              <textarea
                value={generatedPost}
                onChange={(e) => setCustomPostContent(e.target.value)}
                placeholder="Chọn ít nhất 1 máy ở Bước 1 để tạo bài viết tự động..."
                className="w-full h-full p-3 sm:p-4 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-sans text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none shadow-inner"
              />
            </div>

            {/* Nút Sao Chép Bài Đăng Nổi Bật Ở Đáy */}
            <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('SELECT')}
                className="lg:hidden py-3 px-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 font-bold text-xs text-slate-700 dark:text-slate-200 transition cursor-pointer"
              >
                ← Chọn máy
              </button>

              <button
                type="button"
                onClick={handleCopyPost}
                disabled={!generatedPost.trim()}
                className={`flex-1 py-3.5 px-4 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer transform active:scale-98 ${
                  isCopied
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/30'
                    : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 text-white shadow-blue-500/30'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isCopied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    <span>ĐÃ SAO CHÉP THÀNH CÔNG!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>SAO CHÉP BÀI ĐĂNG (1 CHẠM)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
