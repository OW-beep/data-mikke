import { DatasetConfig } from "@/types/data";

export const marriage: DatasetConfig = {
  id: "marriage",
  title: "婚姻率",
  category: "人口",
  unit: "‰（人口千対）",
  source: "厚生労働省「人口動態統計」",
  frequency: "年1回",
  chart: "line",
  ranking: true,
  compare: true,
  providerId: "estat-marriage",
  description: "都道府県別の婚姻率（人口千人あたりの婚姻件数）。"
};
