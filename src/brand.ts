// ============================================================
// THÔNG TIN QUÁN — sửa file này để đổi tên, số điện thoại, logo...
// ============================================================
import type { OrderSource } from './types';

export interface BankQrConfig {
  bankBin: string;      // mã BIN ngân hàng (VD: 970436 = Vietcombank)
  accountNo: string;    // số tài khoản
  accountName: string;  // tên chủ tài khoản (KHÔNG DẤU, IN HOA)
}

export interface BrandConfig {
  name: string;            // tên ngắn hiện trên thanh menu
  fullName: string;        // tên đầy đủ in trên hoá đơn
  slogan: string;
  hotline: string;
  address?: string;
  openingHours?: string;
  logo: string;            // ảnh logo trong thư mục public/
  orderPrefix: string;     // tiền tố mã đơn: TR001, RM001...
  orderSources: OrderSource[];
  tableCount: number;      // số bàn (0 = không dùng hệ thống bàn)
  bankQr: BankQrConfig | null; // QR chuyển khoản in trên hoá đơn (null = không in)
  storagePrefix: string;   // khoá lưu dữ liệu trên máy, không cần sửa
}

export const BRAND: BrandConfig = {
  name: "ROAM TEA & COFFEE",
  fullName: "ROAM Tea & Coffee",
  slogan: "Trà ngon đậm vị.",
  hotline: "0354 046 699",
  openingHours: "T2–T7: 17h–22h | CN: 08h–22h",
  logo: '/logo.png',
  orderPrefix: 'RM',
  orderSources: ["Online", "GrabFood"],
  tableCount: 0,
  // QR chuyển khoản trên hoá đơn: điền khi có thông tin, VD:
  // bankQr: { bankBin: '970436', accountNo: '0123456789', accountName: 'NGUYEN VAN A' },
  bankQr: null,
  storagePrefix: 'roam',
};

export const HAS_TABLES = BRAND.tableCount > 0;
export const TABLE_IDS: string[] = Array.from({ length: BRAND.tableCount }, (_, i) => String(i + 1));
