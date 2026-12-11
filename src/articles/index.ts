import { Article } from "./types";
import { populationRankingHowToRead } from "./population-ranking-how-to-read";
import { howToComparePrefectureData } from "./how-to-compare-prefecture-data";
import { incomeRankingCaution } from "./income-ranking-caution";
import { hospitalCountReadingGuide } from "./hospital-count-reading-guide";
import { divorceRateRegionalGap } from "./divorce-rate-regional-gap";
import { marriageRateRegionalGap } from "./marriage-rate-regional-gap";
import { populationDensityMeaning } from "./population-density-meaning";
import { homeownershipRateGap } from "./homeownership-rate-gap";
import { childrenRatioAndFuture } from "./children-ratio-and-regional-future";
import { agingRatioTopPrefectures } from "./aging-ratio-top-prefectures";
import { prefectureCompositeScoreExplained } from "./prefecture-composite-score-explained";
import { crimeRateUrbanGap } from "./crime-rate-urban-rural-gap";
import { livabilityRankingFiveMetrics } from "./prefecture-livability-ranking-five-metrics";
import { libraryAccessGap } from "./library-count-access-and-per-capita-trap";
import { electricityPerCapitaLifestyle } from "./electricity-per-capita-lifestyle-clues";
import { universityTokyoConcentration } from "./university-count-tokyo-concentration-history";
import { spuriousCorrelationLibraryUniversity } from "./spurious-correlation-library-university-population";
import { densityCorrelatesEverything } from "./population-density-correlates-income-crime-homeownership";
import { coefficientOfVariationDisparityRanking } from "./coefficient-of-variation-regional-disparity-ranking";
import { cafeNaganoKingdom } from "./cafe-count-nagano-hidden-kingdom";
import { carOwnershipTokyoLowest } from "./car-ownership-tokyo-lowest-rural-highest";
import { parkAreaTokyoLast } from "./park-area-tokyo-last-hokkaido-first";
import { carTrafficAccidentCorrelation } from "./car-ownership-traffic-accident-correlation";
import { doctorCountWestHighEastLow } from "./doctor-count-west-high-east-low-mystery";
import { riceAkitaHiddenNumberOne } from "./rice-per-capita-akita-hidden-number-one";
import { savingsIncomeGapAichiVsTokyo } from "./savings-income-gap-aichi-beats-tokyo";
import { nurseCountIncomeInverse } from "./nurse-count-income-inverse-relationship";
import { fishRiceCoastalOverlap } from "./fish-catch-rice-harvest-coastal-overlap";
import { lifeExpectancyDoctorMyth } from "./life-expectancy-more-doctors-does-not-mean-longer-life";
import { salaryVsIncomeNaraCommuter } from "./salary-vs-income-nara-commuter-effect";
import { temperatureOkinawaHokkaidoGap } from "./temperature-okinawa-hokkaido-gap-13-degrees";
import { agricultureFisheriesIncomeStereotype } from "./agriculture-fisheries-income-stereotype-busted";
import { rentDensityIncomeTradeoff } from "./rent-density-income-tradeoff-tokyo-premium";
import { forestRateKochiVsOsaka } from "./forest-rate-kochi-vs-osaka";
import { sunshineHoursSaitamaTopOkinawaLow } from "./sunshine-hours-saitama-top-okinawa-low";
import { areaHokkaido44TimesKagawa } from "./area-hokkaido-44-times-kagawa";
import { milkProductionHokkaidoHalfOfJapan } from "./milk-production-hokkaido-half-of-japan";
import { lifeExpectancyGenderGapOkinawaVsAichi } from "./life-expectancy-gender-gap-okinawa-vs-aichi";
import { schoolLunchFacilityCountTokyoVsTottori } from "./school-lunch-facility-count-tokyo-vs-tottori";
import { forestRateCrimeRateCorrelation } from "./forest-rate-crime-rate-correlation";
import { whyIBuiltDataMikkeFormerCivilServant } from "./why-i-built-data-mikke-former-civil-servant";
import { populationDoesNotEqualConvenience } from "./population-does-not-equal-convenience-per-capita-lesson";
import { whyVisualizationMattersPublicToPrivate } from "./why-visualization-matters-public-sector-to-private";
import { correlationNotFoundIsAlsoADiscovery } from "./correlation-not-found-is-also-a-discovery";
import { lessonToMyPastSelfJustShipIt } from "./lesson-to-my-past-self-just-ship-it";
import { culturalPropertyFourWaysToSeeIt } from "./cultural-property-four-ways-to-see-it";
import { manufacturingThreeWaysTokyoAichiYamaguchi } from "./manufacturing-three-ways-tokyo-aichi-yamaguchi";
import { birthrateSmallestGapOkinawaTokyo } from "./birthrate-smallest-gap-okinawa-tokyo";
import { traditionalCraftsTokyoNiigataKyoto } from "./traditional-crafts-tokyo-niigata-kyoto";
import { michinoekiHokkaidoVsTokyoOneStation } from "./michinoeki-hokkaido-vs-tokyo-one-station";
import { onsenCountHokkaidoNaganoNiigata } from "./onsen-count-hokkaido-nagano-niigata";
import { onsenFewestPrefecturesOkinawaTottoriOsaka } from "./onsen-fewest-prefectures-okinawa-tottori-osaka";
import { electricityBillAnnualGapHokkaidoKansai } from "./electricity-bill-annual-gap-hokkaido-kansai";
import { populationDensityRankingAll47Prefectures2020 } from "./population-density-ranking-all-47-prefectures-2020";
import { kinkiSalaryIncomeComparisonNaraWakayamaMie } from "./kinki-salary-income-comparison-nara-osaka-shiga";
import { ramenPriceRankingOkinawaHighestMiyagiLowest } from "./ramen-price-ranking-okinawa-highest-miyagi-lowest";
import { beefPorkPriceRankingOkinawaMiyazakiFukui } from "./beef-pork-price-ranking-okinawa-miyazaki-fukui";
import { breadEggMilkPriceOkinawaAkita } from "./bread-egg-milk-price-okinawa-akita";
import { suitDryCleaningPriceNiigataKumamoto } from "./suit-dry-cleaning-price-niigata-kumamoto";
import { temperatureSaltParkHomeownershipCorrelation } from "./temperature-salt-park-homeownership-correlation";
import { minimumWageUrbanizationAxisSalaryRentCar } from "./minimum-wage-urbanization-axis-salary-rent-car";
import { lifestyleVsLifeExpectancyNoStrongLink } from "./lifestyle-vs-life-expectancy-no-strong-link";
import { whatILearnedComparingPrefectureData } from "./what-i-learned-comparing-prefecture-data";
import { eastWestJapan37IndicatorsComparison } from "./east-west-japan-37-indicators-comparison";
import { relocationCompareTwoPrefectures3Steps } from "./relocation-compare-two-prefectures-3-steps";
import { relocationChildrenMedicalAccessChecklist } from "./relocation-children-medical-access-checklist";
import { kidsFriendlyLibraryParkCheckBeforeMoving } from "./kids-friendly-library-park-check-before-moving";
import { foodCostCheckStepsWhenPricesRise } from "./food-cost-check-steps-when-prices-rise";
import { compareWorkLocationsBeyondMinimumWage } from "./compare-work-locations-beyond-minimum-wage";
import { electricityCostReviewStepsCheckBeforeSwitching } from "./electricity-cost-review-steps-check-before-switching";
import { ruralInfrastructureAreaCorrelation } from "./rural-infrastructure-area-correlation-onsen-michinoeki-craft";
import { prefectureArchetypesPcaClusteringAnalysis } from "./prefecture-archetypes-pca-clustering-analysis";
import { prefectureNearestNeighborStatisticalTwin } from "./prefecture-nearest-neighbor-statistical-twin";
import { rentAffordabilityRegressionResidualRanking } from "./rent-affordability-regression-residual-ranking";
import { incomeLifeExpectancyWeakCorrelation } from "./income-life-expectancy-weak-correlation-shiga-nara";
import { milkProductionAreaCorrelationOutlierCheck } from "./milk-production-area-correlation-hokkaido-outlier";
import { convenienceStoreTokyoVsTottori28Times } from "./convenience-store-tokyo-vs-tottori-28-times";
import { livingCostDatasetsIntro } from "./living-cost-datasets-intro";
import { healthScoreExplained } from "./health-score-explained";
import { vegetablePriceAndIntake } from "./vegetable-price-and-intake";
import { stepsIncomeUrbanizationLink } from "./steps-income-urbanization-link";
import { saltIntakeTohokuConcentration } from "./salt-intake-tohoku-concentration";
import { minimumWageRealValueRanking } from "./minimum-wage-real-value-ranking";
import { gasBillIncomeRegressive } from "./gas-bill-income-regressive";
import { rentVsCarOwnership } from "./rent-vs-car-ownership";
import { ricePriceProducingRegionGap } from "./rice-price-producing-region-gap";
import { ricePriceReversal2026Oversupply } from "./rice-price-reversal-2026-oversupply";
import { foodPriceHikeSeptember2026CostIndexGap } from "./food-price-hike-september-2026-cost-index-gap";
import { barberFeeRankingKagawaHighestOkinawaLowest } from "./barber-fee-ranking-kagawa-highest-okinawa-lowest";
import { coffeePriceRankingMiyazakiHighestKagawaLowest } from "./coffee-price-ranking-miyazaki-highest-kagawa-lowest";
import { electricityBillByUtilityCompanyNotPrefecture } from "./electricity-bill-by-utility-company-not-prefecture";
import { waterBillRankingNagasakiHighestAichiLowest } from "./water-bill-ranking-nagasaki-highest-aichi-lowest";
import { gasolinePriceRanking2026TaxCut } from "./gasoline-price-ranking-2026-tax-cut";
import { femaleLifeExpectancyRankingOkayamaTop } from "./female-life-expectancy-ranking-okayama-top";
import { bmiRankingNagasakiTopOsakaLowest } from "./bmi-ranking-nagasaki-top-osaka-lowest";
import { nationalTreasureRankingTokyoTop } from "./national-treasure-ranking-tokyo-top";
import { childrenRatioRankingOkinawaTop } from "./children-ratio-ranking-okinawa-top";
import { riceHarvestRankingNiigataTop } from "./rice-harvest-ranking-niigata-top";
import { furusatoNozeiDonationRanking2025 } from "./furusato-nozei-donation-ranking-2025";
import { census2025PopulationRanking } from "./census-2025-population-ranking";
import { careCertificationRateVsLifeExpectancy } from "./care-certification-rate-vs-life-expectancy";
import { convenienceStoreIncomeCorrelationNotArea } from "./convenience-store-income-correlation-not-area";
import { densityIncomeRelation } from "./density-and-income-relation";
import { electricityHouseholdSectorPrecision } from "./electricity-household-sector-more-precise-view";
import { hospitalPerCapitaRanking } from "./hospital-per-capita-ranking";
import { manufacturingPerCapitaPowerhouse } from "./manufacturing-per-capita-powerhouse";
import { shipmentPerFactoryScaleDifference } from "./shipment-per-factory-scale-yamaguchi-vs-tokyo";
import { universityDensityIncomeMyth } from "./university-density-income-myth";
import { universityPerCapitaKyotoTop } from "./university-per-capita-kyoto-student-city";

/**
 * ★記事追加手順★
 * 1. src/articles/ 配下にファイルを追加（既存ファイルをコピーして書き換えるのが早い）
 * 2. ここに import して ARTICLE_LIST に追加
 * → /articles 一覧・/articles/{slug}・sitemap.xml に自動的に反映される
 */
export const ARTICLE_LIST: Article[] = [
  populationRankingHowToRead,
  howToComparePrefectureData,
  incomeRankingCaution,
  hospitalCountReadingGuide,
  divorceRateRegionalGap,
  marriageRateRegionalGap,
  populationDensityMeaning,
  homeownershipRateGap,
  childrenRatioAndFuture,
  agingRatioTopPrefectures,
  prefectureCompositeScoreExplained,
  crimeRateUrbanGap,
  livabilityRankingFiveMetrics,
  libraryAccessGap,
  electricityPerCapitaLifestyle,
  universityTokyoConcentration,
  spuriousCorrelationLibraryUniversity,
  densityCorrelatesEverything,
  coefficientOfVariationDisparityRanking,
  cafeNaganoKingdom,
  carOwnershipTokyoLowest,
  parkAreaTokyoLast,
  carTrafficAccidentCorrelation,
  doctorCountWestHighEastLow,
  riceAkitaHiddenNumberOne,
  savingsIncomeGapAichiVsTokyo,
  nurseCountIncomeInverse,
  fishRiceCoastalOverlap,
  lifeExpectancyDoctorMyth,
  salaryVsIncomeNaraCommuter,
  temperatureOkinawaHokkaidoGap,
  agricultureFisheriesIncomeStereotype,
  rentDensityIncomeTradeoff,
  forestRateKochiVsOsaka,
  sunshineHoursSaitamaTopOkinawaLow,
  areaHokkaido44TimesKagawa,
  milkProductionHokkaidoHalfOfJapan,
  lifeExpectancyGenderGapOkinawaVsAichi,
  schoolLunchFacilityCountTokyoVsTottori,
  forestRateCrimeRateCorrelation,
  whyIBuiltDataMikkeFormerCivilServant,
  populationDoesNotEqualConvenience,
  whyVisualizationMattersPublicToPrivate,
  correlationNotFoundIsAlsoADiscovery,
  lessonToMyPastSelfJustShipIt,
  culturalPropertyFourWaysToSeeIt,
  manufacturingThreeWaysTokyoAichiYamaguchi,
  birthrateSmallestGapOkinawaTokyo,
  traditionalCraftsTokyoNiigataKyoto,
  michinoekiHokkaidoVsTokyoOneStation,
  onsenCountHokkaidoNaganoNiigata,
  ruralInfrastructureAreaCorrelation,
  convenienceStoreTokyoVsTottori28Times,
  prefectureArchetypesPcaClusteringAnalysis,
  prefectureNearestNeighborStatisticalTwin,
  rentAffordabilityRegressionResidualRanking,
  incomeLifeExpectancyWeakCorrelation,
  milkProductionAreaCorrelationOutlierCheck,
  livingCostDatasetsIntro,
  healthScoreExplained,
  vegetablePriceAndIntake,
  gasBillIncomeRegressive,
  rentVsCarOwnership,
  ricePriceProducingRegionGap,
  stepsIncomeUrbanizationLink,
  saltIntakeTohokuConcentration,
  minimumWageRealValueRanking,
  ricePriceReversal2026Oversupply,
  foodPriceHikeSeptember2026CostIndexGap,
  barberFeeRankingKagawaHighestOkinawaLowest,
  coffeePriceRankingMiyazakiHighestKagawaLowest,
  electricityBillByUtilityCompanyNotPrefecture,
  waterBillRankingNagasakiHighestAichiLowest,
  gasolinePriceRanking2026TaxCut,
  onsenFewestPrefecturesOkinawaTottoriOsaka,
  electricityBillAnnualGapHokkaidoKansai,
  populationDensityRankingAll47Prefectures2020,
  kinkiSalaryIncomeComparisonNaraWakayamaMie,
  ramenPriceRankingOkinawaHighestMiyagiLowest,
  beefPorkPriceRankingOkinawaMiyazakiFukui,
  breadEggMilkPriceOkinawaAkita,
  suitDryCleaningPriceNiigataKumamoto,
  temperatureSaltParkHomeownershipCorrelation,
  minimumWageUrbanizationAxisSalaryRentCar,
  lifestyleVsLifeExpectancyNoStrongLink,
  whatILearnedComparingPrefectureData,
  eastWestJapan37IndicatorsComparison,
  relocationCompareTwoPrefectures3Steps,
  relocationChildrenMedicalAccessChecklist,
  kidsFriendlyLibraryParkCheckBeforeMoving,
  foodCostCheckStepsWhenPricesRise,
  compareWorkLocationsBeyondMinimumWage,
  electricityCostReviewStepsCheckBeforeSwitching,
  convenienceStoreIncomeCorrelationNotArea,
  densityIncomeRelation,
  electricityHouseholdSectorPrecision,
  hospitalPerCapitaRanking,
  manufacturingPerCapitaPowerhouse,
  shipmentPerFactoryScaleDifference,
  universityDensityIncomeMyth,
  universityPerCapitaKyotoTop,
  femaleLifeExpectancyRankingOkayamaTop,
  bmiRankingNagasakiTopOsakaLowest,
  nationalTreasureRankingTokyoTop,
  childrenRatioRankingOkinawaTop,
  riceHarvestRankingNiigataTop,
  furusatoNozeiDonationRanking2025,
  census2025PopulationRanking,
  careCertificationRateVsLifeExpectancy
].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export function getArticle(slug: string): Article | undefined {
  return ARTICLE_LIST.find((a) => a.slug === slug);
}
