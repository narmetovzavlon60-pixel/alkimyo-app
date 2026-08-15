export const hardTests = [
  {
    id: 61,
    questionUz: "Qaysi modda HCl bilan reaksiyaga kirishganda gaz ajralib chiqmaydi?",
    questionRu: "Какое вещество при взаимодействии с соляной кислотой НЕ выделяет газ?",
    optionsUz: ["CuO (mis II oksidi)", "Zn (rux)", "CaCO₃ (ohaktosh)", "Na₂S (natriy sulfid)"],
    optionsRu: ["CuO (оксид меди II)", "Zn (цинк)", "CaCO₃ (карбонат кальция)", "Na₂S (сульфид натрия)"],
    correct: 0,
    explanationUz: "CuO + 2HCl → CuCl2 + H2O (suv hosil bo'ladi, gaz emas).",
    explanationRu: "CuO + 2HCl → CuCl2 + H2O (образуется раствор соли и вода)."
  },
  {
    id: 62,
    questionUz: "Gaber jarayonida ammiak sintezida (N₂ + 3H₂ ⇄ 2NH₃) qanday sanoat katalizatori qo'llanadi?",
    questionRu: "Какой катализатор используется в синтезе аммиака (процесс Габера)?",
    optionsUz: ["Aktivatorli g'ovak temir (Fe)", "Platina (Pt)", "Nikel (Ni)", "Mis (Cu)"],
    optionsRu: ["Пористое железо (Fe) с промоторами", "Платина (Pt)", "Никель (Ni)", "Медь (Cu)"],
    correct: 0,
    explanationUz: "Ammiak sintezida Al2O3 va K2O bilan faollashtirilgan g'ovak temir katalizatori ishlatiladi.",
    explanationRu: "В промышленности применяется пористое железо, активированное Al2O3 и K2O."
  },
  {
    id: 63,
    questionUz: "NaCl suyuqlanmasi elektroliz qilinganda katodda qanday modda ajraladi?",
    questionRu: "Что выделяется на катоде при электролизе расплава хлорида натрия NaCl?",
    optionsUz: ["Sof metall natriy (Na)", "Vodorod (H₂)", "Kislorod (O₂)", "Xlor (Cl₂)"],
    optionsRu: ["Металлический натрий (Na)", "Водород (H₂)", "Кислород (O₂)", "Хлор (Cl₂)"],
    correct: 0,
    explanationUz: "Suyuqlanmada suv yo'qligi sababli katodda Na⁺ ionlari qaytariladi: Na⁺ + e⁻ → Na.",
    explanationRu: "В расплаве отсутствуют молекулы воды, поэтому восстанавливаются катионы натрия."
  },
  {
    id: 64,
    questionUz: "N₂ + 3H₂ ⇄ 2NH₃ + Q ekzotermik tizimda bosim oshirilsa muvozanat qaysi tomonga siljiydi?",
    questionRu: "Куда сместится равновесие системы N₂ + 3H₂ ⇄ 2NH₃ + Q при повышении давления?",
    optionsUz: ["O'ngga (ammiak hosil bo'lish tomoniga)", "Chapga (dastlabki moddalar tomoniga)", "Muvozanat o'zgarmaydi", "Reaksiya to'xtaydi"],
    optionsRu: ["Вправо (в сторону образования NH3)", "Влево (в сторону реагентов)", "Равновесие не изменится", "Реакция прекратится"],
    correct: 0,
    explanationUz: "Bosim ortganda Le-Shatelye prinsipiga ko'ra hajm kamayadigan tomonga (4V → 2V, ya'ni o'ngga) siljiydi.",
    explanationRu: "Повышение давления смещает равновесие в сторону меньшего числа молей газов (вправо)."
  },
  {
    id: 65,
    questionUz: "Alumotermiya usulida temir (III) oksididan temir olishda qaysi modda qaytaruvchi bo'ladi?",
    questionRu: "В реакции алюминотермии Fe2O3 + Al восстановителем выступает:",
    optionsUz: ["Alyuminiy (Al)", "Temir (Fe)", "Uglerod (C)", "Kislorod (O)"],
    optionsRu: ["Алюминий (Al)", "Железо (Fe)", "Углерод (C)", "Кислород (O)"],
    correct: 0,
    explanationUz: "Fe2O3 + 2Al → Al2O3 + 2Fe (Al elektron berib oksidlanadi, ya'ni qaytaruvchidir).",
    explanationRu: "Алюминий восстанавливает железо из оксида за счёт большего сродства к кислороду."
  },
  {
    id: 66,
    questionUz: "Ammiakning suvdagi eritmasida (NH₃·H₂O) qanday muhit hosil bo'ladi?",
    questionRu: "Какова среда водного раствора аммиака (гидрата аммиака)?",
    optionsUz: ["Ishqoriy (pH > 7)", "Kislotali (pH < 7)", "Neytral (pH = 7)", "Kuchli kislotali"],
    optionsRu: ["Щелочная (pH > 7)", "Кислая (pH < 7)", "Нейтральная (pH = 7)", "Сильнокислая"],
    correct: 0,
    explanationUz: "NH3 + H2O ⇄ NH4⁺ + OH⁻ (gidroksid ionlari eritmani ishqoriy qiladi).",
    explanationRu: "Диссоциация гидрата аммиака приводит к накоплению гидроксид-ионов OH-."
  },
  {
    id: 67,
    questionUz: "Vodorod peroksidning (H₂O₂) parchalanish reaksiyasida qaysi modda katalizator hisoblanadi?",
    questionRu: "Катализатором разложения пероксида водорода (H2O2) является:",
    optionsUz: ["Marganes (IV) oksidi (MnO₂)", "Natriy xlorid (NaCl)", "Ohaktosh (CaCO₃)", "Temir kuporosi"],
    optionsRu: ["Диоксид марганца (MnO₂)", "Хлорид натрия (NaCl)", "Карбонат кальция", "Медный купорос"],
    correct: 0,
    explanationUz: "2H2O2 --(MnO2)--> 2H2O + O2↑ reaksiyasi MnO2 ishtirokida shiddatli boradi.",
    explanationRu: "MnO2 катализирует разложение H2O2 с бурным выделением O2."
  },
  {
    id: 68,
    questionUz: "Metanning xlorlanish reaksiyasi (CH₄ + Cl₂ --hν--> CH₃Cl + HCl) qanday mexanizmda boradi?",
    questionRu: "Механизм фотохимического хлорирования метана:",
    optionsUz: ["Erkin radikalli zanjirli almashinish (SR)", "Elektrofil birikish (AE)", "Nukleofil almashinish (SN)", "Eliminirlash (E)"],
    optionsRu: ["Свободнорадикальное замещение (SR)", "Электрофильное присоединение (AE)", "Нуклеофильное замещение", "Элиминирование"],
    correct: 0,
    explanationUz: "Yorug'lik ta'sirida xlor radikallari hosil bo'lib, zanjirli radikal mexanizmda boradi.",
    explanationRu: "Протекает по стадиям инициирования, роста и обрыва цепи (радикальный механизм)."
  },
  {
    id: 69,
    questionUz: "Marganes elementining birikmalarida namoyon qiladigan eng yuqori oksidlanish darajasi nechaga teng?",
    questionRu: "Высшая степень окисления марганца в соединениях равна:",
    optionsUz: ["+7 (masalan, KMnO₄)", "+6", "+4", "+2"],
    optionsRu: ["+7 (например, в KMnO₄)", "+6", "+4", "+2"],
    correct: 0,
    explanationUz: "Marganes 4s² 3d⁵ valent elektronlarini berib +7 gacha oksidlanadi.",
    explanationRu: "Марганец отдаёт все 7 валентных электронов с внешних слоёв."
  },
  {
    id: 70,
    questionUz: "Qaysi kislota hatto shisha bilan ham reaksiyaga kirishadi (SiO₂ ni eritadi)?",
    questionRu: "Какая кислота способна растворять кремниевое стекло (SiO2)?",
    optionsUz: ["Plavik kislota (HF, ftorid kislota)", "Xlorid kislota (HCl)", "Sulfat kislota (H₂SO₄)", "Fosfat kislota (H₃PO₄)"],
    optionsRu: ["Плавиковая кислота (HF)", "Соляная кислота (HCl)", "Серная кислота (H₂SO₄)", "Фосфорная кислота (H₃PO₄)"],
    correct: 0,
    explanationUz: "SiO2 + 4HF → SiF4↑ + 2H2O (shishani o'yuvchi kislota).",
    explanationRu: "HF реагирует с диоксидом кремния с образованием газообразного SiF4."
  },
  {
    id: 71,
    questionUz: "Metallarning yuqori elektr va issiqlik o'tkazuvchanligi nimaga bog'liq?",
    questionRu: "Высокая электропроводность металлов обусловлена наличием:",
    optionsUz: ["Erkin harakatlanuvchi elektronlar gazi", "Harakatlanuvchi ionlar", "Mustahkam kovalent bog'lar", "Neytronlar oqimi"],
    optionsRu: ["Свободного электронного газа", "Подвижных гидратированных ионов", "Ковалентных неполярных связей", "Потока нейтронов"],
    correct: 0,
    explanationUz: "Metall kristallarida kationlar orasida erkin harakatlanuvchi delokallashgan elektronlar mavjud.",
    explanationRu: "Обобществлённые электроны свободно перемещаются по кристаллической решётке."
  },
  {
    id: 72,
    questionUz: "Qaysi element izotoplari alohida kimyoviy nomlarga ega (Protiy, Deyteriy, Tritiy)?",
    questionRu: "Изотопы какого элемента имеют уникальные названия (протий, дейтерий, тритий)?",
    optionsUz: ["Vodorod (H)", "Uglerod (C)", "Kislorod (O)", "Uran (U)"],
    optionsRu: ["Водород (H)", "Углерод (C)", "Кислород (O)", "Уран (U)"],
    correct: 0,
    explanationUz: "¹H (protiy), ²H (deyteriy), ³H (tritiy) alohida nomga ega yagona izotoplardir.",
    explanationRu: "Только изотопы водорода имеют индивидуальные названия и обозначения (H, D, T)."
  },
  {
    id: 73,
    questionUz: "Katalizator kimyoviy reaksiya tezligini qanday mexanizm orqali oshiradi?",
    questionRu: "Катализатор увеличивает скорость химической реакции за счёт:",
    optionsUz: ["Reaksiya aktivlanish energiyasini pasaytirish", "Termodinamik muvozanatni siljitish", "Reaksiya issiqligini oshirish", "Molekulalar massasini kamaytirish"],
    optionsRu: ["Снижения энергии активации процесса", "Смещения химического равновесия", "Увеличения теплового эффекта", "Уменьшения массы реагентов"],
    correct: 0,
    explanationUz: "Katalizator yangi pastroq energiyali faollanish yo'lini yaratadi.",
    explanationRu: "Катализатор направляет реакцию по альтернативному пути с меньшим барьером активации."
  },
  {
    id: 74,
    questionUz: "Alyuminiy gidroksid Al(OH)₃ qanday xarakterli xossaga ega?",
    questionRu: "Гидроксид алюминия Al(OH)3 проявляет свойства:",
    optionsUz: ["Amfoter gidroksid (kislota va ishqorda eriydi)", "Faqat asos", "Faqat kuchli kislota", "Erimaydigan neytral tuz"],
    optionsRu: ["Амфотерного гидроксида", "Исключительно основного гидроксида", "Сильной кислоты", "Нейтральной соли"],
    correct: 0,
    explanationUz: "Al(OH)3 + 3HCl → AlCl3 + 3H2O; Al(OH)3 + NaOH → Na[Al(OH)4].",
    explanationRu: "Al(OH)3 реагирует как с сильными кислотами, так и со щелочами."
  },
  {
    id: 75,
    questionUz: "Kuchli kislota va kuchsiz asos tuzining (masalan, NH₄Cl) suvdagi gidrolizida qanday muhit vujudga keladi?",
    questionRu: "Какова среда раствора соли сильной кислоты и слабого основания (NH4Cl)?",
    optionsUz: ["Kislotali muhit (pH < 7)", "Ishqoriy muhit (pH > 7)", "Neytral muhit (pH = 7)", "Muhit o'zgarmaydi"],
    optionsRu: ["Кислая среда (pH < 7)", "Щелочная среда (pH > 7)", "Нейтральная среда", "Среда не меняется"],
    correct: 0,
    explanationUz: "NH4⁺ + H2O ⇄ NH3·H2O + H⁺ (kation bo'yicha gidroliz, ortiqcha H⁺ ionlari).",
    explanationRu: "Гидролиз по катиону приводит к образованию ионов H+ и кислой среде."
  },
  {
    id: 76,
    questionUz: "Atseton (dimetilketon) qaysi sinf organik birikmalariga mansub?",
    questionRu: "К какому классу органических веществ принадлежит ацетон?",
    optionsUz: ["Ketonlar", "Aldegidlar", "Bir atomli spirtlar", "Murakkab efirlar"],
    optionsRu: ["Кетоны", "Альдегиды", "Одноатомные спирты", "Сложные эфиры"],
    correct: 0,
    explanationUz: "Atseton (CH3-CO-CH3) karbonil guruhi tutgan eng sodda ketondir.",
    explanationRu: "Ацетон содержит кетогруппу >C=O, связанную с двумя алкильными радикалами."
  },
  {
    id: 77,
    questionUz: "«Qo'ng'ir gaz» deb nomlanuvchi zaharli azot oksidi formulasini toping.",
    questionRu: "Формула токсичного «бурого газа»:",
    optionsUz: ["NO₂ (azot IV oksidi)", "N₂O (shodlantiruvchi gaz)", "NO (azot II oksidi)", "N₂O₅"],
    optionsRu: ["NO₂ (оксид азота IV)", "N₂O (закись азота)", "NO (оксид азота II)", "N₂O₅"],
    correct: 0,
    explanationUz: "NO2 — o'tkir hidli, to'q qizil-qo'ng'ir rangli zaharli gaz.",
    explanationRu: "Диоксид азота NO2 имеет характерную красно-бурую окраску."
  },
  {
    id: 78,
    questionUz: "Fotosintez jarayonida o'simliklar atmosferadan nimani yutadi va nimani ajratadi?",
    questionRu: "При фотосинтезе растения связывают и выделяют соответственно:",
    optionsUz: ["CO₂ yutadi, O₂ ajratadi", "O₂ yutadi, CO₂ ajratadi", "N₂ yutadi, O₂ ajratadi", "Faqat suv bug'ini yutadi"],
    optionsRu: ["Поглощают CO₂, выделяют O₂", "Поглощают O₂, выделяют CO₂", "Поглощают N₂", "Только воду"],
    correct: 0,
    explanationUz: "6CO2 + 6H2O --(hν, xlorofill)--> C6H12O6 + 6O2↑.",
    explanationRu: "6CO2 + 6H2O → C6H12O6 + 6O2."
  },
  {
    id: 79,
    questionUz: "Kumush nitrat (AgNO₃) eritmasi yordamida qaysi anionni aniqlash mumkin?",
    questionRu: "Нитрат серебра AgNO3 является качественным реактивом на:",
    optionsUz: ["Xlorid ionlari (Cl⁻)", "Sulfat ionlari (SO₄²⁻)", "Nitrat ionlari (NO₃⁻)", "Kaliy ionlari (K⁺)"],
    optionsRu: ["Хлорид-ионы (Cl⁻)", "Сульфат-ионы (SO₄²⁻)", "Нитрат-ионы (NO₃⁻)", "Ионы калия (K⁺)"],
    correct: 0,
    explanationUz: "Ag⁺ + Cl⁻ → AgCl↓ (yorug'likda qorayuvchi oq tvorogsimon cho'kma).",
    explanationRu: "Образуется творожистый осадок хлорида серебра AgCl."
  },
  {
    id: 80,
    questionUz: "Kislorodsiz kislotani aniqlang.",
    questionRu: "Укажите бескислородную кислоту:",
    optionsUz: ["Xlorid kislota (HCl)", "Nitrat kislota (HNO₃)", "Sulfat kislota (H₂SO₄)", "Fosfat kislota (H₃PO₄)"],
    optionsRu: ["Соляная кислота (HCl)", "Азотная кислота (HNO₃)", "Серная кислота (H₂SO₄)", "Фосфорная кислота (H₃PO₄)"],
    correct: 0,
    explanationUz: "HCl molekulasida kislorod atomi qatnashmaydi.",
    explanationRu: "Молекула HCl не содержит атомов кислорода."
  },
  {
    id: 81,
    questionUz: "Tarkibi bir xil, lekin tuzilishi va xossalari har xil bo'lgan moddalar qanday ataladi?",
    questionRu: "Вещества одинакового качественного состава, но разного строения называют:",
    optionsUz: ["Izomerlar", "Gomologlar", "Izotoplar", "Allotroplar"],
    optionsRu: ["Изомерами", "Гомологами", "Изотопами", "Аллотропами"],
    correct: 0,
    explanationUz: "Izomeriya — bir xil molekulyar formulaga ega turli moddalar hodisasidir.",
    explanationRu: "Изомеры обладают одинаковой молекулярной массой, но разным строением."
  },
  {
    id: 82,
    questionUz: "D.I. Mendeleyev qaysi yili kimyoviy elementlar davriy qonunini kashf qilgan?",
    questionRu: "В каком году Д. И. Менделеев открыл Периодический закон?",
    optionsUz: ["1869-yil", "1789-yil", "1905-yil", "1812-yil"],
    optionsRu: ["1869 г.", "1789 г.", "1905 г.", "1812 г."],
    correct: 0,
    explanationUz: "D.I. Mendeleyev 1869-yil 1-martda davriy jadval dastlabki nusxasini e'lon qilgan.",
    explanationRu: "Периодический закон открыт и сформулирован Менделеевым в 1869 году."
  },
  {
    id: 83,
    questionUz: "O'yuvchi natriy (kaustik soda) moddasining formulasi qanday?",
    questionRu: "Химическая формула едкого натра:",
    optionsUz: ["NaOH", "Na₂CO₃", "NaHCO₃", "NaCl"],
    optionsRu: ["NaOH", "Na₂CO₃", "NaHCO₃", "NaCl"],
    correct: 0,
    explanationUz: "Kaustik soda — natriy gidroksid NaOH.",
    explanationRu: "Едкий натр — гидроксид натрия NaOH."
  },
  {
    id: 84,
    questionUz: "Ishqoriy muhitda fenolftalein indikatori qanday rangga bo'yaladi?",
    questionRu: "Цвет фенолфталеина в растворах щелочей:",
    optionsUz: ["Malina (to'q pushti) rang", "Rangsiz", "Sariq rang", "To'q ko'k rang"],
    optionsRu: ["Малиновый", "Бесцветный", "Жёлтый", "Тёмно-синий"],
    correct: 0,
    explanationUz: "Fenolftalein pH > 8.2 da malina rangga kiradi.",
    explanationRu: "В щелочной среде фенолфталеин меняет окраску на ярко-малиновую."
  },
  {
    id: 85,
    questionUz: "Atom yadrosining zaryadi son jihatdan nimaga teng?",
    questionRu: "Заряд ядра атома численно равен:",
    optionsUz: ["Protonlar soniga (tartib raqamiga)", "Neytronlar soniga", "Nisbiy atom massaga", "Molekulyar og'irlikka"],
    optionsRu: ["Числу протонов (порядковому номеру элемента)", "Числу нейтронов", "Относительной атомной массе", "Молекулярной массе"],
    correct: 0,
    explanationUz: "Yadrodagi musbat zaryad faqat protonlar soni (Z) bilan belgilanadi.",
    explanationRu: "Заряд ядра определяется количеством протонов в ядре."
  },
  {
    id: 86,
    questionUz: "Suyultirilgan sulfat kislota (H₂SO₄) qaysi metall bilan reaksiyaga kirishmaydi?",
    questionRu: "С разбавленной серной кислотой НЕ взаимодействует:",
    optionsUz: ["Mis (Cu)", "Rux (Zn)", "Temir (Fe)", "Magniy (Mg)"],
    optionsRu: ["Медь (Cu)", "Цинк (Zn)", "Железо (Fe)", "Магний (Mg)"],
    correct: 0,
    explanationUz: "Mis metallarning elektr kimyoviy kuchlanishlar qatorida vodoroddan o'ngda turadi.",
    explanationRu: "Медь расположена правее водорода в электрохимическом ряду напряжений."
  },
  {
    id: 87,
    questionUz: "«Quruq muz» moddasi kimyoviy jihatdan nima?",
    questionRu: "«Сухой лёд» представляет собой:",
    optionsUz: ["Qattiq karbonat angidrid (CO₂)", "Muzlagan suv", "Qattiq azot", "Muzlagan ammiak"],
    optionsRu: ["Твёрдый диоксид углерода (CO₂)", "Замёрзшую воду", "Твёрдый азот", "Твёрдый аммиак"],
    correct: 0,
    explanationUz: "Quruq muz -78.5 °C da suyuqlanmasdan to'g'ridan-to'g'ri gazga aylanuvchi qattiq CO2 dir.",
    explanationRu: "Твёрдая углекислота сублимируется без перехода в жидкую фазу."
  },
  {
    id: 88,
    questionUz: "Formulasida uglerodlar orasida bitta qo'shbog' (-C=C-) tutgan uglevodorodlar qaysi?",
    questionRu: "Углеводороды с одной двойной связью (-C=C-) относятся к:",
    optionsUz: ["Alkenlar (olefinlar, CnH2n)", "Alkanlar", "Alkinlar", "Arenlar"],
    optionsRu: ["Алкены (олефины, CnH2n)", "Алканы", "Алкины", "Арены"],
    correct: 0,
    explanationUz: "Alkenlar (etilen qatori) umumiy formulasi CnH2n bo'lib, qo'shbog' tutadi.",
    explanationRu: "Алкены содержат sp²-гибридизованную двойную связь."
  },
  {
    id: 89,
    questionUz: "Tirik qon gemoglobinining markaziy kompleks hosil qiluvchi ioni qaysi?",
    questionRu: "Комплексообразователем в молекуле гемоглобина крови является ион:",
    optionsUz: ["Temir (Fe²⁺)", "Mis (Cu²⁺)", "Magniy (Mg²⁺)", "Kalsiy (Ca²⁺)"],
    optionsRu: ["Железа (Fe²⁺)", "Меди (Cu²⁺)", "Магния (Mg²⁺)", "Кальция (Ca²⁺)"],
    correct: 0,
    explanationUz: "Gemoglobin gem guruhida Fe²⁺ ioni kislorodni biriktirib tashiydi.",
    explanationRu: "Ион Fe²⁺ координирует молекулу O2 в гем-комплексе гемоглобина."
  },
  {
    id: 90,
    questionUz: "Barcha inert (asil) gazlar ichida eng past qaynash haroratiga (-269 °C) ega bo'lgan element qaysi?",
    questionRu: "Благородный газ с самой низкой температурой кипения (-269 °C):",
    optionsUz: ["Geliy (He)", "Neon (Ne)", "Argon (Ar)", "Ksenon (Xe)"],
    optionsRu: ["Гелий (He)", "Неон (Ne)", "Аргон (Ar)", "Ксенон (Xe)"],
    correct: 0,
    explanationUz: "Geliy 4.2 K (-268.9 °C) da qaynaydi va eng kuchsiz atomlararo tortishishga ega.",
    explanationRu: "Гелий закипает при рекордно низкой температуре 4.22 К."
  }
];
