export const testsData = [
  {
    id: 1,
    questionUz: "Qaysi modda xlorid kislota bilan reaksiyaga kirishganda gaz ajralib chiqmaydi?",
    questionRu: "Какое вещество при взаимодействии с соляной кислотой НЕ выделяет газ?",
    optionsUz: ["Zn", "CaCO₃", "CuO", "Na₂S"],
    optionsRu: ["Zn", "CaCO₃", "CuO", "Na₂S"],
    correct: 2,
    explanationUz: "CuO + 2HCl → CuCl2 + H2O (suv hosil bo'ladi, gaz emas). Qolganlarida H2, CO2, H2S gazlari ajraladi.",
    explanationRu: "CuO + 2HCl → CuCl2 + H2O (образуется вода, а не газ). В остальных случаях выделяются H2, CO2, H2S."
  },
  {
    id: 2,
    questionUz: "Normal sharoitda 5.6 litr kislorod (O₂) gazining massasini (g) toping.",
    questionRu: "Найдите массу (г) кислорода (O₂) объемом 5.6 литра при н.у.",
    optionsUz: ["4 g", "8 g", "16 g", "32 g"],
    optionsRu: ["4 г", "8 г", "16 г", "32 г"],
    correct: 1,
    explanationUz: "n = 5.6 / 22.4 = 0.25 mol. m = 0.25 * 32 g/mol = 8 g.",
    explanationRu: "n = 5.6 / 22.4 = 0.25 моль. m = 0.25 * 32 г/моль = 8 г."
  },
  {
    id: 3,
    questionUz: "Quyidagi elementlardan qaysi birining elektrmanfiyligi eng yuqori?",
    questionRu: "Какой из следующих элементов обладает наибольшей электроотрицательностью?",
    optionsUz: ["Kislorod (O)", "Azot (N)", "Ftor (F)", "Xlor (Cl)"],
    optionsRu: ["Кислород (O)", "Азот (N)", "Фтор (F)", "Хлор (Cl)"],
    correct: 2,
    explanationUz: "Ftor (F) davriy jadvaldagi barcha elementlar ichida eng yuqori elektrmanfiylikka (Poling shkalasi bo'yicha 4.0) ega.",
    explanationRu: "Фтор (F) имеет наивысшую электроотрицательность по шкале Полинга (4.0)."
  },
  {
    id: 4,
    questionUz: "Sulfat kislotadagi (H₂SO₄) oltingugurtning oksidlanish darajasi nechaga teng?",
    questionRu: "Чему равна степень окисления серы в серной кислоте (H₂SO₄)?",
    optionsUz: ["+4", "+6", "-2", "+2"],
    optionsRu: ["+4", "+6", "-2", "+2"],
    correct: 1,
    explanationUz: "2*(+1) + x + 4*(-2) = 0 => 2 + x - 8 = 0 => x = +6.",
    explanationRu: "2*(+1) + x + 4*(-2) = 0 => 2 + x - 8 = 0 => x = +6."
  },
  {
    id: 5,
    questionUz: "200 g 10% li eritma tayyorlash uchun necha gramm tuz va necha gramm suv kerak?",
    questionRu: "Сколько граммов соли и воды потребуется для приготовления 200 г 10%-ного раствора?",
    optionsUz: ["20 g tuz, 180 g suv", "10 g tuz, 190 g suv", "40 g tuz, 160 g suv", "20 g tuz, 200 g suv"],
    optionsRu: ["20 г соли, 180 г воды", "10 г соли, 190 г воды", "40 г соли, 160 г воды", "20 г соли, 200 г воды"],
    correct: 0,
    explanationUz: "m(tuz) = 200 * 0.10 = 20 g. m(suv) = 200 - 20 = 180 g.",
    explanationRu: "m(соли) = 200 * 0.10 = 20 г. m(воды) = 200 - 20 = 180 г."
  },
  {
    id: 6,
    questionUz: "Qaysi qatordagi barcha moddalar kislotali oksidlar hisoblanadi?",
    questionRu: "В каком ряду все вещества являются кислотными оксидами?",
    optionsUz: ["CO₂, SO₃, P₂O₅", "Na₂O, CaO, BaO", "Al₂O₃, ZnO, BeO", "NO, CO, N₂O"],
    optionsRu: ["CO₂, SO₃, P₂O₅", "Na₂O, CaO, BaO", "Al₂O₃, ZnO, BeO", "NO, CO, N₂O"],
    correct: 0,
    explanationUz: "CO2, SO3, P2O5 - nometall oksidlari bo'lib, suv bilan kislota hosil qiladi.",
    explanationRu: "CO2, SO3, P2O5 являются кислотными оксидами неметаллов."
  },
  {
    id: 7,
    questionUz: "Alkanlarning umumiy formulasini toping.",
    questionRu: "Укажите общую формулу предельных углеводородов (алканов).",
    optionsUz: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnH2n-6"],
    optionsRu: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnH2n-6"],
    correct: 1,
    explanationUz: "Alkanlar: CnH2n+2 (masalan, CH4, C2H6).",
    explanationRu: "Алканы имеют общую формулу CnH2n+2 (метан CH4, этан C2H6 и т.д.)."
  },
  {
    id: 8,
    questionUz: "Qaysi reaktiv yordamida eritmada sulfat (SO₄²⁻) ionini aniqlash mumkin?",
    questionRu: "С помощью какого реактива можно обнаружить сульфат-ион (SO₄²⁻) в растворе?",
    optionsUz: ["AgNO₃", "BaCl₂", "NaOH", "Phenolphthalein"],
    optionsRu: ["AgNO₃", "BaCl₂", "NaOH", "Фенолфталеин"],
    correct: 1,
    explanationUz: "Ba²⁺ + SO₄²⁻ → BaSO₄↓ (kislotalarda erimaydigan oq cho'kma).",
    explanationRu: "Ионы Ba²⁺ образуют с SO₄²⁻ белый осадок BaSO₄, нерастворимый в кислотах."
  },
  {
    id: 9,
    questionUz: "Azot (N₂) molekulasida nechta kovalent bog' mavjud?",
    questionRu: "Сколько ковалентных связей в молекуле азота (N₂)?",
    optionsUz: ["1 ta (yakka)", "2 ta (qo'sh)", "3 ta (uchlamchi)", "Bog' yo'q"],
    optionsRu: ["1 (одинарная)", "2 (двойная)", "3 (тройная)", "Нет связей"],
    correct: 2,
    explanationUz: "Azot molekulasida atomlar orasida mustahkam 3 ta kovalent bog' mavjud (:N≡N:).",
    explanationRu: "Молекула азота содержит тройную ковалентную связь (:N≡N:)."
  },
  {
    id: 10,
    questionUz: "Kalsiy gidroksid Ca(OH)₂ ning xalqaro texnik nomi nima?",
    questionRu: "Каково тривиальное название гидроксида кальция Ca(OH)₂?",
    optionsUz: ["So'ndirilmagan ohak", "So'ndirilgan ohak", "Bo'r", "Gips"],
    optionsRu: ["Негашёная известь", "Гашёная известь", "Мел", "Гипс"],
    correct: 1,
    explanationUz: "Ca(OH)2 - so'ndirilgan ohak (CaO - so'ndirilmagan ohak).",
    explanationRu: "Ca(OH)2 — гашёная известь (пушонка), в то время как CaO — негашёная."
  }
];
