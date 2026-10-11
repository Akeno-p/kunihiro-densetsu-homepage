// サービス・事業内容（private/company-info.md のサービス・強みより）
// トップページと事業内容ページで共通して使う
type Service = {
  name: string;
  icon: "bolt" | "network" | "users";
  description: string;
  items: string[];
};

export const services: Service[] = [
  {
    name: "電気設備工事",
    icon: "bolt",
    description: "プラント物件・箱物件の電気設備工事を行います。",
    items: ["電気計装工事", "LED工事", "電線管・配管の施工", "ケーブル配線"],
  },
  {
    name: "通信設備工事",
    icon: "network",
    description: "LAN工事・カメラ工事など、通信設備の工事を行います。",
    items: ["LAN工事", "カメラ工事"],
  },
  {
    name: "現場応援・常用工事",
    icon: "users",
    description: "電気工事の現場への応援や、常用での工事に対応します。",
    items: [],
  },
];
