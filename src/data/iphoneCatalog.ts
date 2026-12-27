import type { ChipFamily, IPhoneChipFamily, IPhoneProductLine } from '../types';

export type IPhoneSeriesName =
  | 'iPhone 18 Series'
  | 'iPhone 17 Series'
  | 'iPhone 16 Series'
  | 'iPhone 15 Series'
  | 'iPhone 14 Series'
  | 'iPhone 13 Series'
  | 'iPhone 12 Series'
  | 'iPhone 11 Series'
  | 'iPhone SE Series';

export interface IPhoneColorOption {
  /** Chuẩn hiển thị lưu trong hệ thống: "English (Tiếng Việt)" */
  label: string;
  english: string;
  vietnamese: string;
  hex: string;
}

export interface IPhoneModelSpec {
  modelName: IPhoneProductLine;
  series: IPhoneSeriesName;
  releaseYear: string;
  chip: IPhoneChipFamily;
  screenSize: string;
  storages: readonly string[];
  /** iPhone 15 trở lên hiển thị số chu kỳ sạc (Cycle Count) trong mục Pin */
  supportsCycleCount: boolean;
  colors: readonly IPhoneColorOption[];
}

export interface IPhoneSeriesGroup {
  series: IPhoneSeriesName;
  label: string;
  models: readonly IPhoneModelSpec[];
}

function makeColor(english: string, vietnamese: string, hex: string): IPhoneColorOption {
  return {
    label: `${english} (${vietnamese})`,
    english,
    vietnamese,
    hex,
  };
}

export const IPHONE_CHIPS: readonly IPhoneChipFamily[] = [
  'A20 Pro',
  'A19 Pro',
  'A19',
  'A18 Pro',
  'A18',
  'A17 Pro',
  'A16 Bionic',
  'A15 Bionic',
  'A14 Bionic',
  'A13 Bionic',
] as const;

export const IPHONE_DEFAULT_MODEL: IPhoneProductLine = 'iPhone 14 Plus';

export const IPHONE_MODELS: readonly IPhoneModelSpec[] = [
  // =========================================================================
  // iPhone 18 Series (2026)
  // =========================================================================
  {
    modelName: 'iPhone Duo',
    series: 'iPhone 18 Series',
    releaseYear: '2026',
    chip: 'A20 Pro',
    screenSize: '7.6 inch / 5.4 inch',
    storages: ['256GB', '512GB', '1TB', '2TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Night Sky', 'Trời Đêm', '#1B202C'),
      makeColor('Star White', 'Trắng Ánh Sao', '#F5F4F0'),
    ],
  },
  {
    modelName: 'iPhone 18 Pro Max',
    series: 'iPhone 18 Series',
    releaseYear: '2026',
    chip: 'A20 Pro',
    screenSize: '6.9 inch',
    storages: ['256GB', '512GB', '1TB', '2TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Burgundy', 'Đỏ Burgundy', '#6B1D2F'),
      makeColor('Glacier', 'Băng Thanh', '#A8C4D4'),
      makeColor('Silver', 'Bạc', '#E3E4E5'),
      makeColor('Black', 'Đen', '#1D1D1F'),
    ],
  },
  {
    modelName: 'iPhone 18 Pro',
    series: 'iPhone 18 Series',
    releaseYear: '2026',
    chip: 'A20 Pro',
    screenSize: '6.3 inch',
    storages: ['256GB', '512GB', '1TB', '2TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Burgundy', 'Đỏ Burgundy', '#6B1D2F'),
      makeColor('Glacier', 'Băng Thanh', '#A8C4D4'),
      makeColor('Silver', 'Bạc', '#E3E4E5'),
      makeColor('Black', 'Đen', '#1D1D1F'),
    ],
  },

  // =========================================================================
  // iPhone 17 Series (2025–2026)
  // =========================================================================
  {
    modelName: 'iPhone 17 Pro Max',
    series: 'iPhone 17 Series',
    releaseYear: '2025',
    chip: 'A19 Pro',
    screenSize: '6.9 inch',
    storages: ['256GB', '512GB', '1TB', '2TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Cosmic Orange', 'Cam Vũ Trụ', '#D96B27'),
      makeColor('Deep Blue', 'Xanh Đậm', '#273952'),
      makeColor('Silver', 'Bạc', '#E3E4E5'),
    ],
  },
  {
    modelName: 'iPhone 17 Pro',
    series: 'iPhone 17 Series',
    releaseYear: '2025',
    chip: 'A19 Pro',
    screenSize: '6.3 inch',
    storages: ['256GB', '512GB', '1TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Cosmic Orange', 'Cam Vũ Trụ', '#D96B27'),
      makeColor('Deep Blue', 'Xanh Đậm', '#273952'),
      makeColor('Silver', 'Bạc', '#E3E4E5'),
    ],
  },
  {
    modelName: 'iPhone Air',
    series: 'iPhone 17 Series',
    releaseYear: '2025',
    chip: 'A19 Pro',
    screenSize: '6.5 inch',
    storages: ['256GB', '512GB', '1TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Space Black', 'Đen Không Gian', '#1E1E20'),
      makeColor('Cloud White', 'Trắng Mây', '#F4F5F7'),
      makeColor('Light Gold', 'Vàng Nhạt', '#EFE6D5'),
      makeColor('Sky Blue', 'Xanh Da Trời', '#BFD7EA'),
    ],
  },
  {
    modelName: 'iPhone 17',
    series: 'iPhone 17 Series',
    releaseYear: '2025',
    chip: 'A19',
    screenSize: '6.3 inch',
    storages: ['256GB', '512GB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black', 'Đen', '#222426'),
      makeColor('White', 'Trắng', '#F5F5F7'),
      makeColor('Mist Blue', 'Xanh Lam Khói', '#9BB5CE'),
      makeColor('Sage', 'Xanh Lá Xô Thơm', '#A7B8A8'),
      makeColor('Lavender', 'Tím Oải Hương', '#D5C6E0'),
    ],
  },
  {
    modelName: 'iPhone 17e',
    series: 'iPhone 17 Series',
    releaseYear: '2026',
    chip: 'A19',
    screenSize: '6.1 inch',
    storages: ['256GB', '512GB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black', 'Đen', '#1E1E20'),
      makeColor('White', 'Trắng', '#F5F5F7'),
      makeColor('Soft Pink', 'Hồng Phai', '#F2D5DC'),
    ],
  },

  // =========================================================================
  // iPhone 16 Series (2024–2025)
  // =========================================================================
  {
    modelName: 'iPhone 16 Pro Max',
    series: 'iPhone 16 Series',
    releaseYear: '2024',
    chip: 'A18 Pro',
    screenSize: '6.9 inch',
    storages: ['256GB', '512GB', '1TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black Titanium', 'Titan Đen', '#3B3B3D'),
      makeColor('White Titanium', 'Titan Trắng', '#F2F1ED'),
      makeColor('Natural Titanium', 'Titan Tự Nhiên', '#C2BCB2'),
      makeColor('Desert Titanium', 'Titan Sa Mạc', '#C5A58B'),
    ],
  },
  {
    modelName: 'iPhone 16 Pro',
    series: 'iPhone 16 Series',
    releaseYear: '2024',
    chip: 'A18 Pro',
    screenSize: '6.3 inch',
    storages: ['128GB', '256GB', '512GB', '1TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black Titanium', 'Titan Đen', '#3B3B3D'),
      makeColor('White Titanium', 'Titan Trắng', '#F2F1ED'),
      makeColor('Natural Titanium', 'Titan Tự Nhiên', '#C2BCB2'),
      makeColor('Desert Titanium', 'Titan Sa Mạc', '#C5A58B'),
    ],
  },
  {
    modelName: 'iPhone 16 Plus',
    series: 'iPhone 16 Series',
    releaseYear: '2024',
    chip: 'A18',
    screenSize: '6.7 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black', 'Đen', '#35373A'),
      makeColor('White', 'Trắng', '#F4F4F4'),
      makeColor('Pink', 'Hồng', '#F1AFC9'),
      makeColor('Teal', 'Xanh Mòng Két', '#A8C9C7'),
      makeColor('Ultramarine', 'Xanh Lưu Ly', '#899EE3'),
    ],
  },
  {
    modelName: 'iPhone 16',
    series: 'iPhone 16 Series',
    releaseYear: '2024',
    chip: 'A18',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black', 'Đen', '#35373A'),
      makeColor('White', 'Trắng', '#F4F4F4'),
      makeColor('Pink', 'Hồng', '#F1AFC9'),
      makeColor('Teal', 'Xanh Mòng Két', '#A8C9C7'),
      makeColor('Ultramarine', 'Xanh Lưu Ly', '#899EE3'),
    ],
  },
  {
    modelName: 'iPhone 16e',
    series: 'iPhone 16 Series',
    releaseYear: '2025',
    chip: 'A18',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black', 'Đen', '#242526'),
      makeColor('White', 'Trắng', '#F5F5F7'),
    ],
  },

  // =========================================================================
  // iPhone 15 Series (2023)
  // =========================================================================
  {
    modelName: 'iPhone 15 Pro Max',
    series: 'iPhone 15 Series',
    releaseYear: '2023',
    chip: 'A17 Pro',
    screenSize: '6.7 inch',
    storages: ['256GB', '512GB', '1TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black Titanium', 'Titan Đen', '#3D3E40'),
      makeColor('White Titanium', 'Titan Trắng', '#F1F0EC'),
      makeColor('Blue Titanium', 'Titan Xanh', '#424B59'),
      makeColor('Natural Titanium', 'Titan Tự Nhiên', '#BEB9B1'),
    ],
  },
  {
    modelName: 'iPhone 15 Pro',
    series: 'iPhone 15 Series',
    releaseYear: '2023',
    chip: 'A17 Pro',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB', '1TB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black Titanium', 'Titan Đen', '#3D3E40'),
      makeColor('White Titanium', 'Titan Trắng', '#F1F0EC'),
      makeColor('Blue Titanium', 'Titan Xanh', '#424B59'),
      makeColor('Natural Titanium', 'Titan Tự Nhiên', '#BEB9B1'),
    ],
  },
  {
    modelName: 'iPhone 15 Plus',
    series: 'iPhone 15 Series',
    releaseYear: '2023',
    chip: 'A16 Bionic',
    screenSize: '6.7 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black', 'Đen', '#3C3E40'),
      makeColor('Blue', 'Xanh Dương', '#DCE5EC'),
      makeColor('Green', 'Xanh Lá', '#DCE7D9'),
      makeColor('Yellow', 'Vàng', '#F5EFCE'),
      makeColor('Pink', 'Hồng', '#F4DFE2'),
    ],
  },
  {
    modelName: 'iPhone 15',
    series: 'iPhone 15 Series',
    releaseYear: '2023',
    chip: 'A16 Bionic',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: true,
    colors: [
      makeColor('Black', 'Đen', '#3C3E40'),
      makeColor('Blue', 'Xanh Dương', '#DCE5EC'),
      makeColor('Green', 'Xanh Lá', '#DCE7D9'),
      makeColor('Yellow', 'Vàng', '#F5EFCE'),
      makeColor('Pink', 'Hồng', '#F4DFE2'),
    ],
  },

  // =========================================================================
  // iPhone 14 Series (2022–2023)
  // =========================================================================
  {
    modelName: 'iPhone 14 Pro Max',
    series: 'iPhone 14 Series',
    releaseYear: '2022',
    chip: 'A16 Bionic',
    screenSize: '6.7 inch',
    storages: ['128GB', '256GB', '512GB', '1TB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Space Black', 'Đen Không Gian', '#3D3B3E'),
      makeColor('Silver', 'Bạc', '#F0F2F2'),
      makeColor('Gold', 'Vàng', '#F4E8CE'),
      makeColor('Deep Purple', 'Tím Đậm', '#594F63'),
    ],
  },
  {
    modelName: 'iPhone 14 Pro',
    series: 'iPhone 14 Series',
    releaseYear: '2022',
    chip: 'A16 Bionic',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB', '1TB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Space Black', 'Đen Không Gian', '#3D3B3E'),
      makeColor('Silver', 'Bạc', '#F0F2F2'),
      makeColor('Gold', 'Vàng', '#F4E8CE'),
      makeColor('Deep Purple', 'Tím Đậm', '#594F63'),
    ],
  },
  {
    modelName: 'iPhone 14 Plus',
    series: 'iPhone 14 Series',
    releaseYear: '2022',
    chip: 'A15 Bionic',
    screenSize: '6.7 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Midnight', 'Đêm Xanh Thẳm', '#2C323B'),
      makeColor('Starlight', 'Ánh Sao', '#FAF6F2'),
      makeColor('Blue', 'Xanh Dương', '#A0B4C7'),
      makeColor('Purple', 'Tím', '#E6DDEA'),
      makeColor('Yellow', 'Vàng', '#F9E479'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#FA2A3B'),
    ],
  },
  {
    modelName: 'iPhone 14',
    series: 'iPhone 14 Series',
    releaseYear: '2022',
    chip: 'A15 Bionic',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Midnight', 'Đêm Xanh Thẳm', '#2C323B'),
      makeColor('Starlight', 'Ánh Sao', '#FAF6F2'),
      makeColor('Blue', 'Xanh Dương', '#A0B4C7'),
      makeColor('Purple', 'Tím', '#E6DDEA'),
      makeColor('Yellow', 'Vàng', '#F9E479'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#FA2A3B'),
    ],
  },

  // =========================================================================
  // iPhone 13 Series (2021–2022)
  // =========================================================================
  {
    modelName: 'iPhone 13 Pro Max',
    series: 'iPhone 13 Series',
    releaseYear: '2021',
    chip: 'A15 Bionic',
    screenSize: '6.7 inch',
    storages: ['128GB', '256GB', '512GB', '1TB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Graphite', 'Xám Than Chì', '#5C5B57'),
      makeColor('Gold', 'Vàng', '#F9E5C9'),
      makeColor('Silver', 'Bạc', '#F1F2ED'),
      makeColor('Sierra Blue', 'Xanh Sierra', '#9BB5CE'),
      makeColor('Alpine Green', 'Xanh Lá Alpine', '#576856'),
    ],
  },
  {
    modelName: 'iPhone 13 Pro',
    series: 'iPhone 13 Series',
    releaseYear: '2021',
    chip: 'A15 Bionic',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB', '1TB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Graphite', 'Xám Than Chì', '#5C5B57'),
      makeColor('Gold', 'Vàng', '#F9E5C9'),
      makeColor('Silver', 'Bạc', '#F1F2ED'),
      makeColor('Sierra Blue', 'Xanh Sierra', '#9BB5CE'),
      makeColor('Alpine Green', 'Xanh Lá Alpine', '#576856'),
    ],
  },
  {
    modelName: 'iPhone 13',
    series: 'iPhone 13 Series',
    releaseYear: '2021',
    chip: 'A15 Bionic',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Midnight', 'Đêm Xanh Thẳm', '#232A31'),
      makeColor('Starlight', 'Ánh Sao', '#FAF7F2'),
      makeColor('Blue', 'Xanh Dương', '#276787'),
      makeColor('Pink', 'Hồng', '#FADDD7'),
      makeColor('Green', 'Xanh Lá', '#394C38'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#BF0013'),
    ],
  },
  {
    modelName: 'iPhone 13 mini',
    series: 'iPhone 13 Series',
    releaseYear: '2021',
    chip: 'A15 Bionic',
    screenSize: '5.4 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Midnight', 'Đêm Xanh Thẳm', '#232A31'),
      makeColor('Starlight', 'Ánh Sao', '#FAF7F2'),
      makeColor('Blue', 'Xanh Dương', '#276787'),
      makeColor('Pink', 'Hồng', '#FADDD7'),
      makeColor('Green', 'Xanh Lá', '#394C38'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#BF0013'),
    ],
  },

  // =========================================================================
  // iPhone 12 Series (2020–2021)
  // =========================================================================
  {
    modelName: 'iPhone 12 Pro Max',
    series: 'iPhone 12 Series',
    releaseYear: '2020',
    chip: 'A14 Bionic',
    screenSize: '6.7 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Graphite', 'Xám Than Chì', '#4E4D4A'),
      makeColor('Silver', 'Bạc', '#F1F1ED'),
      makeColor('Gold', 'Vàng', '#FCEBD3'),
      makeColor('Pacific Blue', 'Xanh Thái Bình Dương', '#2E4755'),
    ],
  },
  {
    modelName: 'iPhone 12 Pro',
    series: 'iPhone 12 Series',
    releaseYear: '2020',
    chip: 'A14 Bionic',
    screenSize: '6.1 inch',
    storages: ['128GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Graphite', 'Xám Than Chì', '#4E4D4A'),
      makeColor('Silver', 'Bạc', '#F1F1ED'),
      makeColor('Gold', 'Vàng', '#FCEBD3'),
      makeColor('Pacific Blue', 'Xanh Thái Bình Dương', '#2E4755'),
    ],
  },
  {
    modelName: 'iPhone 12',
    series: 'iPhone 12 Series',
    releaseYear: '2020',
    chip: 'A14 Bionic',
    screenSize: '6.1 inch',
    storages: ['64GB', '128GB', '256GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Black', 'Đen', '#1E1E1E'),
      makeColor('White', 'Trắng', '#F6F6F6'),
      makeColor('Blue', 'Xanh Dương', '#043458'),
      makeColor('Green', 'Xanh Lá', '#D8EFD5'),
      makeColor('Purple', 'Tím', '#B7AFE6'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#D82E2E'),
    ],
  },
  {
    modelName: 'iPhone 12 mini',
    series: 'iPhone 12 Series',
    releaseYear: '2020',
    chip: 'A14 Bionic',
    screenSize: '5.4 inch',
    storages: ['64GB', '128GB', '256GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Black', 'Đen', '#1E1E1E'),
      makeColor('White', 'Trắng', '#F6F6F6'),
      makeColor('Blue', 'Xanh Dương', '#043458'),
      makeColor('Green', 'Xanh Lá', '#D8EFD5'),
      makeColor('Purple', 'Tím', '#B7AFE6'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#D82E2E'),
    ],
  },

  // =========================================================================
  // iPhone 11 Series (2019)
  // =========================================================================
  {
    modelName: 'iPhone 11 Pro Max',
    series: 'iPhone 11 Series',
    releaseYear: '2019',
    chip: 'A13 Bionic',
    screenSize: '6.5 inch',
    storages: ['64GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Midnight Green', 'Xanh Rêu', '#4E5851'),
      makeColor('Space Gray', 'Xám Không Gian', '#535150'),
      makeColor('Silver', 'Bạc', '#EBEBE3'),
      makeColor('Gold', 'Vàng', '#FAD7BD'),
    ],
  },
  {
    modelName: 'iPhone 11 Pro',
    series: 'iPhone 11 Series',
    releaseYear: '2019',
    chip: 'A13 Bionic',
    screenSize: '5.8 inch',
    storages: ['64GB', '256GB', '512GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Midnight Green', 'Xanh Rêu', '#4E5851'),
      makeColor('Space Gray', 'Xám Không Gian', '#535150'),
      makeColor('Silver', 'Bạc', '#EBEBE3'),
      makeColor('Gold', 'Vàng', '#FAD7BD'),
    ],
  },
  {
    modelName: 'iPhone 11',
    series: 'iPhone 11 Series',
    releaseYear: '2019',
    chip: 'A13 Bionic',
    screenSize: '6.1 inch',
    storages: ['64GB', '128GB', '256GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Black', 'Đen', '#1F2020'),
      makeColor('White', 'Trắng', '#F9F6EF'),
      makeColor('Green', 'Xanh Lá', '#AEE1CD'),
      makeColor('Yellow', 'Vàng', '#FFE681'),
      makeColor('Purple', 'Tím', '#D1CDDA'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#BA0C2E'),
    ],
  },

  // =========================================================================
  // iPhone SE Series (2020–2022)
  // =========================================================================
  {
    modelName: 'iPhone SE (3rd gen)',
    series: 'iPhone SE Series',
    releaseYear: '2022',
    chip: 'A15 Bionic',
    screenSize: '4.7 inch',
    storages: ['64GB', '128GB', '256GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Midnight', 'Đêm Xanh Thẳm', '#232A31'),
      makeColor('Starlight', 'Ánh Sao', '#FAF7F2'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#BF0013'),
    ],
  },
  {
    modelName: 'iPhone SE (2nd gen)',
    series: 'iPhone SE Series',
    releaseYear: '2020',
    chip: 'A13 Bionic',
    screenSize: '4.7 inch',
    storages: ['64GB', '128GB', '256GB'],
    supportsCycleCount: false,
    colors: [
      makeColor('Black', 'Đen', '#1F2020'),
      makeColor('White', 'Trắng', '#F9F6EF'),
      makeColor('(PRODUCT)RED', 'Đỏ', '#BA0C2E'),
    ],
  },
] as const;

const SERIES_ORDER: { series: IPhoneSeriesName; label: string }[] = [
  { series: 'iPhone 18 Series', label: 'iPhone 18 Series (2026)' },
  { series: 'iPhone 17 Series', label: 'iPhone 17 Series (2025–2026)' },
  { series: 'iPhone 16 Series', label: 'iPhone 16 Series (2024–2025)' },
  { series: 'iPhone 15 Series', label: 'iPhone 15 Series (2023)' },
  { series: 'iPhone 14 Series', label: 'iPhone 14 Series (2022–2023)' },
  { series: 'iPhone 13 Series', label: 'iPhone 13 Series (2021–2022)' },
  { series: 'iPhone 12 Series', label: 'iPhone 12 Series (2020–2021)' },
  { series: 'iPhone 11 Series', label: 'iPhone 11 Series (2019)' },
  { series: 'iPhone SE Series', label: 'iPhone SE Series (2020–2022)' },
];

export const IPHONE_SERIES_GROUPS: readonly IPhoneSeriesGroup[] = SERIES_ORDER.map((group) => ({
  series: group.series,
  label: group.label,
  models: IPHONE_MODELS.filter((m) => m.series === group.series),
}));

const MODEL_BY_EXACT_NAME = new Map<string, IPhoneModelSpec>(
  IPHONE_MODELS.map((m) => [m.modelName, m])
);

const MODEL_BY_LOWER_NAME = new Map<string, IPhoneModelSpec>(
  IPHONE_MODELS.map((m) => [m.modelName.toLowerCase(), m])
);

/**
 * Sắp xếp giảm dần theo độ dài tên để tránh match nhầm tiền tố
 * (VD: "iPhone 14 Pro Max" phải match trước "iPhone 14 Pro" và "iPhone 14").
 */
const MODELS_LONGEST_FIRST: readonly IPhoneModelSpec[] = [...IPHONE_MODELS].sort(
  (a, b) => b.modelName.length - a.modelName.length
);

const ALL_UNIQUE_IPHONE_COLORS: readonly IPhoneColorOption[] = (() => {
  const seen = new Map<string, IPhoneColorOption>();
  for (const model of IPHONE_MODELS) {
    for (const color of model.colors) {
      if (!seen.has(color.label)) {
        seen.set(color.label, color);
      }
    }
  }
  return Array.from(seen.values());
})();

/**
 * Lấy đầy đủ thông số chính hãng Apple theo tên model iPhone (VD: "iPhone 14 Plus").
 */
export function getIPhoneModelSpec(modelName: string | undefined | null): IPhoneModelSpec | undefined {
  if (!modelName) return undefined;
  const trimmed = modelName.trim();
  if (!trimmed) return undefined;
  return MODEL_BY_EXACT_NAME.get(trimmed) || MODEL_BY_LOWER_NAME.get(trimmed.toLowerCase());
}

/**
 * Trả về đúng danh sách màu sắc chính hãng Apple của RIÊNG dòng iPhone đó.
 */
export function getIPhoneColorsForModel(
  modelName: string | undefined | null
): readonly IPhoneColorOption[] {
  const spec = getIPhoneModelSpec(modelName);
  return spec ? spec.colors : [];
}

/**
 * Tìm thông tin màu (kèm mã hex) theo tên màu đã lưu và model iPhone (có fallback sang bảng màu chung).
 */
export function getIPhoneColorOption(
  modelName: string | undefined | null,
  colorLabel: string | undefined | null
): IPhoneColorOption | undefined {
  if (!colorLabel) return undefined;
  const target = colorLabel.trim().toLowerCase();
  if (!target) return undefined;

  const modelColors = getIPhoneColorsForModel(modelName);
  const direct = modelColors.find(
    (c) =>
      c.label.toLowerCase() === target ||
      c.english.toLowerCase() === target ||
      c.vietnamese.toLowerCase() === target
  );
  if (direct) return direct;

  return ALL_UNIQUE_IPHONE_COLORS.find(
    (c) =>
      c.label.toLowerCase() === target ||
      c.english.toLowerCase() === target ||
      c.vietnamese.toLowerCase() === target
  );
}

/**
 * Kiểm tra xem một productLine có phải là một model iPhone hợp lệ hay không.
 */
export function isIPhoneProductLine(line: string | undefined | null): line is IPhoneProductLine {
  if (!line) return false;
  return MODEL_BY_EXACT_NAME.has(line.trim());
}

/**
 * Trả về toàn bộ danh sách tên model iPhone từ mới nhất đến cũ nhất (34 models).
 */
export function getAllIPhoneProductLines(): IPhoneProductLine[] {
  return IPHONE_MODELS.map((m) => m.modelName);
}

/**
 * Trả về danh sách tất cả màu sắc iPhone (đã loại trùng theo label) dùng cho bộ lọc kho.
 */
export function getAllIPhoneColors(): IPhoneColorOption[] {
  return [...ALL_UNIQUE_IPHONE_COLORS];
}

/**
 * Suy luận model iPhone từ chuỗi tự do / văn bản OCR / màn hình About của iOS
 * (VD: "Model Name: iPhone 14 Plus", "iPhone 17 Air", "iPhone SE (3rd generation)").
 */
export function inferIPhoneSpecFromModelName(
  text: string | undefined | null
): IPhoneModelSpec | undefined {
  if (!text) return undefined;
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return undefined;

  // 1. Khớp trực tiếp theo tên chuẩn
  const exact = getIPhoneModelSpec(cleaned);
  if (exact) return exact;

  // 2. Xử lý các biến thể phổ biến trên iOS / OCR
  if (/iPhone\s*SE\s*(?:\(?\s*3(?:rd)?\s*(?:gen(?:eration)?)?\)?|2022|\b3\b)/i.test(cleaned)) {
    return MODEL_BY_EXACT_NAME.get('iPhone SE (3rd gen)');
  }
  if (/iPhone\s*SE\s*(?:\(?\s*2(?:nd)?\s*(?:gen(?:eration)?)?\)?|2020|\b2\b)/i.test(cleaned)) {
    return MODEL_BY_EXACT_NAME.get('iPhone SE (2nd gen)');
  }
  if (/iPhone\s*(?:17\s*)?Air\b/i.test(cleaned)) {
    return MODEL_BY_EXACT_NAME.get('iPhone Air');
  }
  if (/iPhone\s*Duo\b/i.test(cleaned)) {
    return MODEL_BY_EXACT_NAME.get('iPhone Duo');
  }

  // 3. Quét danh sách theo thứ tự tên dài nhất trước kèm ranh giới từ
  for (const spec of MODELS_LONGEST_FIRST) {
    const escaped = spec.modelName
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\s+/g, '\\s+');
    const regex = new RegExp(`\\b${escaped}(?![a-z0-9])`, 'i');
    if (regex.test(cleaned)) {
      return spec;
    }
  }

  return undefined;
}

/**
 * Tạo tiêu đề gọn đẹp chuẩn shop cho iPhone (KHÔNG kèm RAM, KHÔNG kèm N/A).
 * VD: "iPhone 14 Plus 128GB"
 */
export function buildIPhoneTitle(modelName: string, storage?: string): string {
  const cleanModel = (modelName || 'iPhone').trim();
  const cleanStorage = (storage || '').replace(/\s+/g, '').trim();
  if (!cleanStorage || cleanStorage.toUpperCase() === 'N/A') {
    return cleanModel;
  }
  return `${cleanModel} ${cleanStorage}`.replace(/\s+/g, ' ').trim();
}

/**
 * Kiểm tra xem một ChipFamily có thuộc dòng chip iPhone hay không.
 */
export function isIPhoneChip(chip: ChipFamily | string | undefined | null): boolean {
  if (!chip) return false;
  return (IPHONE_CHIPS as readonly string[]).includes(chip);
}
