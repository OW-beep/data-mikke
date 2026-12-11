import { Provider } from "./types";
import { estatPopulationProvider } from "./estat/population";
import { estatBirthrateProvider } from "./estat/birthrate";
import { estatConvenienceProvider } from "./estat/convenience";
import { estatDivorceProvider } from "./estat/divorce";
import { estatMarriageProvider } from "./estat/marriage";
import { estatChildrenRatioProvider } from "./estat/childrenRatio";
import { estatAgingRatioProvider } from "./estat/agingRatio";
import { manualHospitalProvider } from "./manual/hospital";
import { manualIncomeProvider } from "./manual/income";
import { manualAreaProvider } from "./manual/area";
import { manualHomeownershipProvider } from "./manual/homeownership";
import { manualMilkProvider } from "./manual/milk";
import { manualElectricityProvider } from "./manual/electricity";
import { manualManufacturingProvider } from "./manual/manufacturing";
import { manualCrimeProvider } from "./manual/crime";
import { manualCulturalPropertyProvider } from "./manual/culturalProperty";
import { manualLibraryProvider } from "./manual/library";
import { manualUniversityProvider } from "./manual/university";
import { manualCulturalPropertyBuildingProvider } from "./manual/culturalPropertyBuilding";
import { manualElectricityHouseholdProvider } from "./manual/electricityHousehold";
import { manualSchoolLunchProvider } from "./manual/schoolLunch";
import { manualCafeProvider } from "./manual/cafe";
import { manualOnsenProvider } from "./manual/onsen";
import { manualMichinoekiProvider } from "./manual/michinoeki";
import { manualCraftProvider } from "./manual/craft";
import { manualCarProvider } from "./manual/car";
import { manualParkProvider } from "./manual/park";
import { manualDoctorProvider } from "./manual/doctor";
import { manualTrafficAccidentProvider } from "./manual/trafficAccident";
import { manualRiceProvider } from "./manual/rice";
import { manualFactoryProvider } from "./manual/factory";
import { manualSavingsProvider } from "./manual/savings";
import { manualNurseProvider } from "./manual/nurse";
import { manualFishProvider } from "./manual/fish";
import { manualLifeExpectancyMaleProvider } from "./manual/lifeExpectancyMale";
import { manualLifeExpectancyFemaleProvider } from "./manual/lifeExpectancyFemale";
import { manualSalaryProvider } from "./manual/salary";
import { manualTemperatureProvider } from "./manual/temperature";
import { manualRentProvider } from "./manual/rent";
import { manualSunshineProvider } from "./manual/sunshine";
import { manualForestProvider } from "./manual/forest";
import { computedDensityProvider } from "./computed/density";
import { computedHospitalPerCapitaProvider } from "./computed/hospitalPerCapita";
import { computedCulturalPropertyPerCapitaProvider } from "./computed/culturalPropertyPerCapita";
import { computedLivabilityProvider } from "./computed/livability";
import { computedManufacturingPerCapitaProvider } from "./computed/manufacturingPerCapita";
import { computedRicePerCapitaProvider } from "./computed/ricePerCapita";
import { computedShipmentPerFactoryProvider } from "./computed/shipmentPerFactory";
import { computedElectricityPerCapitaProvider } from "./computed/electricityPerCapita";
import { computedCulturalPropertyPerAreaProvider } from "./computed/culturalPropertyPerArea";
import { computedUniversityPerCapitaProvider } from "./computed/universityPerCapita";
import { computedCafePerCapitaProvider } from "./computed/cafePerCapita";
import { manualUrbanityIndexProvider } from "./manual/urbanityIndex";
import { manualMonozukuriIndexProvider } from "./manual/monozukuriIndex";

import { manualElectricityBillProvider } from "./manual/electricityBill";
import { manualGasBillProvider } from "./manual/gasBill";
import { manualWaterBillProvider } from "./manual/waterBill";
import { manualGasolineProvider } from "./manual/gasoline";
import { manualBarberFeeProvider } from "./manual/barberFee";
import { manualCleaningFeeProvider } from "./manual/cleaningFee";
import { manualVegetableIntakeProvider } from "./manual/vegetableIntake";
import { manualSaltIntakeProvider } from "./manual/saltIntake";
import { manualStepsProvider } from "./manual/steps";
import { manualBmiProvider } from "./manual/bmi";
import { manualSmokingRateProvider } from "./manual/smokingRate";
import { computedHealthScoreProvider } from "./computed/healthScore";

import { manualRicePriceProvider } from "./manual/ricePrice";
import { manualBreadPriceProvider } from "./manual/breadPrice";
import { manualEggPriceProvider } from "./manual/eggPrice";
import { manualMilkPriceProvider } from "./manual/milkPrice";
import { manualOnionPriceProvider } from "./manual/onionPrice";
import { manualCabbagePriceProvider } from "./manual/cabbagePrice";
import { manualApplePriceProvider } from "./manual/applePrice";
import { manualBananaPriceProvider } from "./manual/bananaPrice";
import { manualPorkPriceProvider } from "./manual/porkPrice";
import { manualBeefPriceProvider } from "./manual/beefPrice";
import { manualRamenPriceProvider } from "./manual/ramenPrice";
import { manualCoffeePriceProvider } from "./manual/coffeePrice";

import { computedCostIndexProvider } from "./computed/costIndex";

import { manualMinimumWageProvider } from "./manual/minimumWage";

export const PROVIDERS: Record<string, Provider> = {
  "estat-population": estatPopulationProvider,
  "estat-birthrate": estatBirthrateProvider,
  "estat-convenience": estatConvenienceProvider,
  "estat-divorce": estatDivorceProvider,
  "estat-marriage": estatMarriageProvider,
  "estat-children-ratio": estatChildrenRatioProvider,
  "estat-aging-ratio": estatAgingRatioProvider,
  "manual-hospital": manualHospitalProvider,
  "manual-income": manualIncomeProvider,
  "manual-area": manualAreaProvider,
  "manual-homeownership": manualHomeownershipProvider,
  "manual-milk": manualMilkProvider,
  "manual-electricity": manualElectricityProvider,
  "manual-manufacturing": manualManufacturingProvider,
  "manual-crime": manualCrimeProvider,
  "manual-cultural-property": manualCulturalPropertyProvider,
  "manual-library": manualLibraryProvider,
  "manual-university": manualUniversityProvider,
  "manual-cultural-property-building": manualCulturalPropertyBuildingProvider,
  "manual-electricity-household": manualElectricityHouseholdProvider,
  "manual-school-lunch": manualSchoolLunchProvider,
  "manual-cafe": manualCafeProvider,
  "manual-onsen": manualOnsenProvider,
  "manual-urbanity-index": manualUrbanityIndexProvider,
  "manual-monozukuri-index": manualMonozukuriIndexProvider,
  "manual-michinoeki": manualMichinoekiProvider,
  "manual-craft": manualCraftProvider,
  "manual-car": manualCarProvider,
  "manual-park": manualParkProvider,
  "manual-doctor": manualDoctorProvider,
  "manual-traffic-accident": manualTrafficAccidentProvider,
  "manual-rice": manualRiceProvider,
  "manual-factory": manualFactoryProvider,
  "manual-savings": manualSavingsProvider,
  "manual-nurse": manualNurseProvider,
  "manual-fish": manualFishProvider,
  "manual-life-expectancy-male": manualLifeExpectancyMaleProvider,
  "manual-life-expectancy-female": manualLifeExpectancyFemaleProvider,
  "manual-salary": manualSalaryProvider,
  "manual-temperature": manualTemperatureProvider,
  "manual-rent": manualRentProvider,
  "manual-sunshine": manualSunshineProvider,
  "manual-forest": manualForestProvider,
  "computed-density": computedDensityProvider,
  "computed-hospital-per-capita": computedHospitalPerCapitaProvider,
  "computed-cultural-property-per-capita": computedCulturalPropertyPerCapitaProvider,
  "computed-livability": computedLivabilityProvider,
  "computed-manufacturing-per-capita": computedManufacturingPerCapitaProvider,
  "computed-rice-per-capita": computedRicePerCapitaProvider,
  "computed-shipment-per-factory": computedShipmentPerFactoryProvider,
  "computed-electricity-per-capita": computedElectricityPerCapitaProvider,
  "computed-cultural-property-per-area": computedCulturalPropertyPerAreaProvider,
  "computed-university-per-capita": computedUniversityPerCapitaProvider,
  "computed-cafe-per-capita": computedCafePerCapitaProvider,
  "manual-electricity-bill": manualElectricityBillProvider,
  "manual-gas-bill": manualGasBillProvider,
  "manual-water-bill": manualWaterBillProvider,
  "manual-gasoline": manualGasolineProvider,
  "manual-barber-fee": manualBarberFeeProvider,
  "manual-cleaning-fee": manualCleaningFeeProvider,
  "manual-vegetable-intake": manualVegetableIntakeProvider,
  "manual-salt-intake": manualSaltIntakeProvider,
  "manual-steps": manualStepsProvider,
  "manual-bmi": manualBmiProvider,
  "manual-smoking-rate": manualSmokingRateProvider,
  "computed-health-score": computedHealthScoreProvider,
  "computed-cost-index": computedCostIndexProvider,
  "manual-minimum-wage": manualMinimumWageProvider,
  "manual-rice-price": manualRicePriceProvider,
  "manual-bread-price": manualBreadPriceProvider,
  "manual-egg-price": manualEggPriceProvider,
  "manual-milk-price": manualMilkPriceProvider,
  "manual-onion-price": manualOnionPriceProvider,
  "manual-cabbage-price": manualCabbagePriceProvider,
  "manual-apple-price": manualApplePriceProvider,
  "manual-banana-price": manualBananaPriceProvider,
  "manual-pork-price": manualPorkPriceProvider,
  "manual-beef-price": manualBeefPriceProvider,
  "manual-ramen-price": manualRamenPriceProvider,
  "manual-coffee-price": manualCoffeePriceProvider,
};
