// グローバルナビゲーション（ヘッダー・フッターで共通）
// button を指定した項目は、ヘッダーでボタンとして表示する（outline: 枠線、solid: 塗りつぶし）
type NavigationItem = {
  label: string;
  href: string;
  button?: "outline" | "solid";
};

export const navigation: NavigationItem[] = [
  { label: "ホーム", href: "/" },
  { label: "事業内容", href: "/service" },
  { label: "会社概要", href: "/company" },
  { label: "採用情報", href: "/#recruit", button: "outline" },
  { label: "お問い合わせ", href: "/contact", button: "solid" },
];
