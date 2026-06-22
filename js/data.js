// js/data.js

const DEFAULT_COSTS = [
  { id: "cost_1", name: "Water Treatment Cost", amount: 0.15, unit: "per bottle", notes: "Sand filter, carbon filter, RO, and UV treatment" },
  { id: "cost_2", name: "PET Bottle Cost", amount: 1.20, unit: "per bottle", notes: "1-Litre 19g PET preform + blowing cost" },
  { id: "cost_3", name: "Bottle Cap Cost", amount: 0.25, unit: "per bottle", notes: "28mm tamper-evident neck cap" },
  { id: "cost_4", name: "Label Cost", amount: 0.15, unit: "per bottle", notes: "BOPP wrap-around gloss label" },
  { id: "cost_5", name: "Shrink Wrap Cost", amount: 0.10, unit: "per bottle", notes: "LDPE film for bundle packing (pack of 12)" },
  { id: "cost_6", name: "Carton Cost", amount: 0.35, unit: "per bottle", notes: "Corrugated box (1 box holds 12 bottles)" },
  { id: "cost_7", name: "Labour Cost", amount: 0.40, unit: "per bottle", notes: "Production line wages and packers" },
  { id: "cost_8", name: "Electricity Cost", amount: 0.18, unit: "per bottle", notes: "Industrial power tariff + generator backup" },
  { id: "cost_9", name: "Factory Overhead Cost", amount: 0.25, unit: "per bottle", notes: "Shed rent, supervisor salary, and compliance" },
  { id: "cost_10", name: "Transportation Cost", amount: 0.50, unit: "per bottle", notes: "Secondary freight to major distributors" },
  { id: "cost_11", name: "Maintenance Cost", amount: 0.08, unit: "per bottle", notes: "Ozone generator, blow moulder & compressor servicing" },
  { id: "cost_12", name: "Storage Cost", amount: 0.05, unit: "per bottle", notes: "Finished goods warehouse rent" },
  { id: "cost_13", name: "Loading Cost", amount: 0.06, unit: "per bottle", notes: "Loading wages into transit trucks" },
  { id: "cost_14", name: "Miscellaneous Cost", amount: 0.05, unit: "per bottle", notes: "Batch lab testing and administrative charges" }
];

const DEFAULT_COMPETITORS = [
  { id: "comp_1", brand: "Bisleri", distributorPrice: 9.00, wholesalePrice: 11.50, retailPrice: 15.00, mrp: 20.00, region: "National", date: "2026-06-20" },
  { id: "comp_2", brand: "Kinley", distributorPrice: 8.80, wholesalePrice: 11.00, retailPrice: 14.50, mrp: 20.00, region: "National", date: "2026-06-21" },
  { id: "comp_3", brand: "Aquafina", distributorPrice: 9.10, wholesalePrice: 11.20, retailPrice: 15.00, mrp: 20.00, region: "National", date: "2026-06-21" },
  { id: "comp_4", brand: "Bailley", distributorPrice: 8.50, wholesalePrice: 10.50, retailPrice: 14.00, mrp: 20.00, region: "Regional", date: "2026-06-19" }
];

const DEFAULT_RAW_MATERIALS = [
  {
    month: "2026-01",
    petBottle: 1.10,
    bottleCap: 0.22,
    label: 0.14,
    shrinkWrap: 0.09,
    carton: 0.32,
    diesel: 90.00,
    electricity: 0.16,
    labour: 0.36
  },
  {
    month: "2026-02",
    petBottle: 1.12,
    bottleCap: 0.23,
    label: 0.14,
    shrinkWrap: 0.09,
    carton: 0.32,
    diesel: 91.50,
    electricity: 0.16,
    labour: 0.38
  },
  {
    month: "2026-03",
    petBottle: 1.15,
    bottleCap: 0.24,
    label: 0.15,
    shrinkWrap: 0.10,
    carton: 0.33,
    diesel: 93.00,
    electricity: 0.17,
    labour: 0.38
  },
  {
    month: "2026-04",
    petBottle: 1.18,
    bottleCap: 0.24,
    label: 0.15,
    shrinkWrap: 0.10,
    carton: 0.34,
    diesel: 92.50,
    electricity: 0.17,
    labour: 0.40
  },
  {
    month: "2026-05",
    petBottle: 1.22,
    bottleCap: 0.25,
    label: 0.15,
    shrinkWrap: 0.11,
    carton: 0.35,
    diesel: 95.00,
    electricity: 0.18,
    labour: 0.40
  },
  {
    month: "2026-06",
    petBottle: 1.20,
    bottleCap: 0.25,
    label: 0.15,
    shrinkWrap: 0.10,
    carton: 0.35,
    diesel: 96.20,
    electricity: 0.18,
    labour: 0.40
  }
];

const DEFAULT_FORECAST = {
  dailyCapacity: 12000,
  dailySales: 10000,
  workingDays: 26,
  sellingPrice: 9.50,
  retailPrice: 15.00,
  mrp: 20.00,
  targetMargin: 30
};

// Global exports
window.DEFAULT_COSTS = DEFAULT_COSTS;
window.DEFAULT_COMPETITORS = DEFAULT_COMPETITORS;
window.DEFAULT_RAW_MATERIALS = DEFAULT_RAW_MATERIALS;
window.DEFAULT_FORECAST = DEFAULT_FORECAST;
