// 会社の基本情報（private/company-info.md の会社概要・連絡先より）
// ヘッダー・フッター・お問い合わせ欄など、複数の場所から読み込んで使う
export const company = {
  name: "株式会社 國弘電設",
  postalCode: "730-0844",
  address: "広島県広島市中区舟入幸町3番22号",
  established: "2021年12月3日",
  license: "広島県知事 許可（般-5）第41188号",
  licenseType: "電気工事業",
  phone: "090-6397-2021",
  email: "kunihirodensetu2021@gmail.com",
  businessHours: "9:00〜18:00",
  serviceArea: "全国（主に中国地方・九州全域）",
};

export const phoneHref = `tel:${company.phone.replaceAll("-", "")}`;
export const mailHref = `mailto:${company.email}`;
