import { DatasetConfig } from "@/types/data";
import { population } from "./population";
import { hospital } from "./hospital";
import { income } from "./income";
import { birthrate } from "./birthrate";
import { area } from "./area";
import { divorce } from "./divorce";
import { marriage } from "./marriage";
import { density } from "./density";
import { hospitalPerCapita } from "./hospitalPerCapita";
import { homeownership } from "./homeownership";
import { childrenRatio } from "./childrenRatio";
import { agingRatio } from "./agingRatio";
import { milk } from "./milk";
import { electricity } from "./electricity";
import { manufacturing } from "./manufacturing";
import { crime } from "./crime";
import { culturalProperty } from "./culturalProperty";
import { culturalPropertyPerCapita } from "./culturalPropertyPerCapita";
import { livability } from "./livability";
import { manufacturingPerCapita } from "./manufacturingPerCapita";
import { library } from "./library";
import { electricityPerCapita } from "./electricityPerCapita";
import { culturalPropertyPerArea } from "./culturalPropertyPerArea";
import { university } from "./university";
import { universityPerCapita } from "./universityPerCapita";
import { culturalPropertyBuilding } from "./culturalPropertyBuilding";
import { electricityHousehold } from "./electricityHousehold";
import { schoolLunch } from "./schoolLunch";
import { cafe } from "./cafe";
import { convenience } from "./convenience";
import { onsen } from "./onsen";
import { michinoeki } from "./michinoeki";
import { craft } from "./craft";
import { cafePerCapita } from "./cafePerCapita";
import { car } from "./car";
import { park } from "./park";
import { doctor } from "./doctor";
import { trafficAccident } from "./trafficAccident";
import { rice } from "./rice";
import { ricePerCapita } from "./ricePerCapita";
import { factory } from "./factory";
import { savings } from "./savings";
import { nurse } from "./nurse";
import { fish } from "./fish";
import { lifeExpectancyMale } from "./lifeExpectancyMale";
import { lifeExpectancyFemale } from "./lifeExpectancyFemale";
import { salary } from "./salary";
import { temperature } from "./temperature";
import { rent } from "./rent";
import { sunshine } from "./sunshine";
import { forest } from "./forest";
import { shipmentPerFactory } from "./shipmentPerFactory";
import { urbanityIndex } from "./urbanityIndex";
import { monozukuriIndex } from "./monozukuriIndex";

/**
 * ★データ追加手順★
 * 1. src/providers/ 配下にProviderを追加
 * 2. src/datasets/ 配下にDatasetConfigを追加
 * 3. ここに登録
 * → Dashboard / Ranking / Compare / Prefecture / API / 記事 が自動的に増える
 */
import { electricityBill } from "./electricityBill";
import { gasBill } from "./gasBill";
import { waterBill } from "./waterBill";
import { gasoline } from "./gasoline";
import { barberFee } from "./barberFee";
import { cleaningFee } from "./cleaningFee";
import { vegetableIntake } from "./vegetableIntake";
import { saltIntake } from "./saltIntake";
import { steps } from "./steps";
import { bmi } from "./bmi";
import { smokingRate } from "./smokingRate";
import { healthScore } from "./healthScore";

import { ricePrice } from "./ricePrice";
import { breadPrice } from "./breadPrice";
import { eggPrice } from "./eggPrice";
import { milkPrice } from "./milkPrice";
import { onionPrice } from "./onionPrice";
import { cabbagePrice } from "./cabbagePrice";
import { applePrice } from "./applePrice";
import { bananaPrice } from "./bananaPrice";
import { porkPrice } from "./porkPrice";
import { beefPrice } from "./beefPrice";
import { ramenPrice } from "./ramenPrice";
import { coffeePrice } from "./coffeePrice";

import { costIndex } from "./costIndex";

import { minimumWage } from "./minimumWage";

export const DATASETS: Record<string, DatasetConfig> = {
  population,
  hospital,
  income,
  birthrate,
  area,
  divorce,
  marriage,
  density,
  hospitalPerCapita,
  homeownership,
  childrenRatio,
  agingRatio,
  milk,
  electricity,
  manufacturing,
  crime,
  culturalProperty,
  culturalPropertyPerCapita,
  livability,
  manufacturingPerCapita,
  library,
  electricityPerCapita,
  culturalPropertyPerArea,
  university,
  universityPerCapita,
  culturalPropertyBuilding,
  electricityHousehold,
  schoolLunch,
  cafe,
  convenience,
  onsen,
  michinoeki,
  craft,
  cafePerCapita,
  car,
  park,
  doctor,
  trafficAccident,
  rice,
  ricePerCapita,
  factory,
  shipmentPerFactory,
  savings,
  nurse,
  fish,
  lifeExpectancyMale,
  lifeExpectancyFemale,
  salary,
  temperature,
  rent,
  urbanityIndex,
  monozukuriIndex,
  sunshine,
  forest,
  electricityBill,
  gasBill,
  waterBill,
  gasoline,
  barberFee,
  cleaningFee,
  vegetableIntake,
  saltIntake,
  steps,
  bmi,
  smokingRate,
  healthScore,
  costIndex,
  minimumWage,
  ricePrice,
  breadPrice,
  eggPrice,
  milkPrice,
  onionPrice,
  cabbagePrice,
  applePrice,
  bananaPrice,
  porkPrice,
  beefPrice,
  ramenPrice,
  coffeePrice,
};

export const DATASET_LIST: DatasetConfig[] = Object.values(DATASETS);

export function getDataset(id: string): DatasetConfig | undefined {
  return DATASETS[id];
}
