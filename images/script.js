"use strict";

const typeNames = {
  tanks: "Танки",
  aviation: "Авиация",
  fleet: "Флот",
  artillery: "Артиллерия"
};

function createUnit(id, name, type, country, year, weight, speed, armament, description) {
  return { id, name, type, typeName: typeNames[type], country, year, weight, speed, armament, description };
}

const additionalEquipment = [
  createUnit("kv1", "КВ-1", "tanks", "СССР", 1940, "45 т", "35 км/ч", "76,2-мм пушка", "Тяжёлый советский танк с усиленной броневой защитой раннего периода войны."),
  createUnit("m26", "M26 Pershing", "tanks", "США", 1945, "41,7 т", "40 км/ч", "90-мм пушка", "Американский тяжёлый танк, поступивший в войска в завершающий период войны."),
  createUnit("panzer4", "Panzer IV", "tanks", "Германия", 1938, "25 т", "42 км/ч", "75-мм KwK 40", "Основной немецкий средний танк, многократно модернизировавшийся в ходе войны."),
  createUnit("churchill", "Infantry Tank Churchill", "tanks", "Великобритания", 1941, "40 т", "24 км/ч", "57-мм пушка", "Британский пехотный танк, рассчитанный на преодоление сложной местности и поддержку пехоты."),
  createUnit("matilda", "Matilda II", "tanks", "Великобритания", 1939, "27 т", "24 км/ч", "40-мм пушка", "Хорошо защищённый британский танк, особенно заметный в ранних кампаниях войны."),
  createUnit("chiha", "Type 97 Chi-Ha", "tanks", "Япония", 1938, "15,8 т", "39 км/ч", "57-мм пушка", "Наиболее массовый японский средний танк военного периода."),
  createUnit("chihe", "Type 1 Chi-He", "tanks", "Япония", 1942, "17,2 т", "44 км/ч", "47-мм пушка", "Развитие японских средних танков с более мощным противотанковым вооружением."),

  createUnit("yak3", "Яковлев Як-3", "aviation", "СССР", 1944, "2,7 т", "646 км/ч", "20-мм пушка", "Лёгкий советский истребитель, хорошо проявивший себя на малых и средних высотах."),
  createUnit("il2", "Ильюшин Ил-2", "aviation", "СССР", 1941, "6,2 т", "414 км/ч", "23-мм пушки", "Бронированный штурмовик непосредственной поддержки сухопутных войск."),
  createUnit("p51", "P-51 Mustang", "aviation", "США", 1942, "4,2 т", "703 км/ч", "6 пулемётов", "Американский дальний истребитель сопровождения, широко применявшийся в Европе."),
  createUnit("b17", "B-17 Flying Fortress", "aviation", "США", 1938, "24,5 т", "462 км/ч", "13 пулемётов", "Четырёхмоторный тяжёлый бомбардировщик ВВС США."),
  createUnit("fw190", "Focke-Wulf Fw 190", "aviation", "Германия", 1941, "4,4 т", "656 км/ч", "20-мм пушки", "Немецкий истребитель с радиальным двигателем, применявшийся в разных ролях."),
  createUnit("hurricane", "Hawker Hurricane", "aviation", "Великобритания", 1937, "3,4 т", "547 км/ч", "8 пулемётов", "Британский истребитель, сыгравший заметную роль в Битве за Британию."),
  createUnit("zero", "Mitsubishi A6M Zero", "aviation", "Япония", 1940, "2,8 т", "533 км/ч", "20-мм пушки", "Японский палубный истребитель, известный большой дальностью полёта."),
  createUnit("ki43", "Nakajima Ki-43 Hayabusa", "aviation", "Япония", 1941, "2,6 т", "530 км/ч", "12,7-мм пулемёты", "Лёгкий армейский истребитель Японии, широко использовавшийся на Тихоокеанском театре."),

  createUnit("kirov", "Киров", "fleet", "СССР", 1938, "9 436 т", "36 узлов", "9 × 180 мм", "Советский лёгкий крейсер проекта 26, служивший в составе Балтийского флота."),
  createUnit("gnevny", "Гневный", "fleet", "СССР", 1938, "2 039 т", "38 узлов", "4 × 130 мм", "Эсминец проекта 7 - одного из наиболее массовых советских проектов предвоенного времени."),
  createUnit("fletcher", "Fletcher", "fleet", "США", 1942, "2 924 т", "35 узлов", "5 × 127 мм", "Американский эсминец, созданный для океанских операций во Второй мировой войне."),
  createUnit("bismarck", "Bismarck", "fleet", "Германия", 1940, "50 300 т", "30 узлов", "8 × 380 мм", "Немецкий линкор, участвовавший в операции в Северной Атлантике в 1941 году."),
  createUnit("typevii", "U-boat Type VII", "fleet", "Германия", 1936, "769 т", "17 узлов", "5 торпедных аппаратов", "Самая массовая серия немецких подводных лодок Второй мировой войны."),
  createUnit("kinggeorge", "HMS King George V", "fleet", "Великобритания", 1940, "42 923 т", "28 узлов", "10 × 356 мм", "Британский линкор, участвовавший в охоте на Bismarck и арктических конвоях."),
  createUnit("belfast", "HMS Belfast", "fleet", "Великобритания", 1938, "11 553 т", "32 узла", "12 × 152 мм", "Лёгкий крейсер Королевского флота, сохранившийся как музейный корабль."),
  createUnit("akizuki", "Akizuki", "fleet", "Япония", 1942, "3 701 т", "33 узла", "8 × 100 мм", "Японский эсминец ПВО, спроектированный для сопровождения авианосных соединений."),

  createUnit("zis3", "ЗиС-3", "artillery", "СССР", 1942, "1,2 т", "13 290 м", "76-мм дивизионная пушка", "Советское орудие, сочетавшее возможности полевой и противотанковой артиллерии."),
  createUnit("m30", "М-30", "artillery", "СССР", 1938, "2,5 т", "11 800 м", "122-мм гаубица", "Советская дивизионная гаубица, состоявшая на вооружении в течение всей войны."),
  createUnit("m1howitzer", "M1 155 мм", "artillery", "США", 1941, "5,8 т", "14 600 м", "155-мм гаубица", "Американская тяжёлая полевая гаубица для огневой поддержки на большой дальности."),
  createUnit("pak40", "PaK 40", "artillery", "Германия", 1942, "1,4 т", "7 680 м", "75-мм противотанковая пушка", "Основное немецкое противотанковое орудие среднего периода войны."),
  createUnit("lefh18", "leFH 18", "artillery", "Германия", 1935, "2,0 т", "10 675 м", "105-мм гаубица", "Стандартная немецкая лёгкая полевая гаубица Вермахта."),
  createUnit("qf25", "QF 25-pounder", "artillery", "Великобритания", 1940, "1,8 т", "12 253 м", "87,6-мм гаубица", "Основное британское полевое орудие, сочетавшее функции пушки и гаубицы."),
  createUnit("qf6", "QF 6-pounder", "artillery", "Великобритания", 1942, "1,1 т", "1 000 м", "57-мм противотанковая пушка", "Британское противотанковое орудие, применявшееся пехотными подразделениями."),
  createUnit("type90", "Type 90 75 мм", "artillery", "Япония", 1932, "1,4 т", "10 800 м", "75-мм полевая пушка", "Японская полевая пушка, созданная до войны и использовавшаяся в сухопутных частях."),
  createUnit("type1at", "Type 1 47 мм", "artillery", "Япония", 1942, "0,8 т", "1 000 м", "47-мм противотанковая пушка", "Японское противотанковое орудие, принятое для борьбы с более защищёнными танками."),

  createUnit("is2", "ИС-2", "tanks", "СССР", 1943, "46 т", "37 км/ч", "122-мм пушка", "Советский тяжёлый танк прорыва завершающего периода войны."),
  createUnit("t70", "Т-70", "tanks", "СССР", 1942, "9,2 т", "45 км/ч", "45-мм пушка", "Лёгкий советский танк массового военного выпуска."),
  createUnit("su85", "СУ-85", "tanks", "СССР", 1943, "29,6 т", "55 км/ч", "85-мм пушка", "Советская самоходная установка на базе Т-34."),
  createUnit("m3stuart", "M3 Stuart", "tanks", "США", 1941, "12,7 т", "58 км/ч", "37-мм пушка", "Американский лёгкий танк союзников."),
  createUnit("m3lee", "M3 Lee", "tanks", "США", 1941, "27,2 т", "42 км/ч", "75-мм пушка", "Средний американский танк раннего периода войны."),
  createUnit("m24", "M24 Chaffee", "tanks", "США", 1944, "18,4 т", "56 км/ч", "75-мм пушка", "Лёгкий танк США, поступивший в войска в конце войны."),
  createUnit("panzer3", "Panzer III", "tanks", "Германия", 1939, "23 т", "40 км/ч", "50-мм KwK 39", "Немецкий средний танк раннего периода войны."),
  createUnit("panther", "Panther tank", "tanks", "Германия", 1943, "44,8 т", "46 км/ч", "75-мм KwK 42", "Средний немецкий танк с наклонной бронёй."),
  createUnit("stug3", "StuG III", "tanks", "Германия", 1940, "23,9 т", "40 км/ч", "75-мм StuK 40", "Немецкая самоходная установка на шасси Panzer III."),
  createUnit("cromwell", "Cromwell tank", "tanks", "Великобритания", 1943, "28 т", "64 км/ч", "75-мм пушка", "Быстроходный британский крейсерский танк."),
  createUnit("comet", "Comet tank", "tanks", "Великобритания", 1944, "32,7 т", "51 км/ч", "77-мм пушка", "Британский крейсерский танк позднего периода войны."),
  createUnit("crusader", "Crusader tank", "tanks", "Великобритания", 1940, "20 т", "42 км/ч", "40-мм пушка", "Британский крейсерский танк Североафриканской кампании."),
  createUnit("hago", "Type 95 Ha-Go", "tanks", "Япония", 1935, "7,4 т", "45 км/ч", "37-мм пушка", "Японский лёгкий танк Тихоокеанского театра."),
  createUnit("chinu", "Type 3 Chi-Nu", "tanks", "Япония", 1944, "18,8 т", "39 км/ч", "75-мм пушка", "Поздний японский средний танк."),
  createUnit("chito", "Type 4 Chi-To", "tanks", "Япония", 1944, "30 т", "45 км/ч", "75-мм пушка", "Японский средний танк, не успевший принять заметное участие в боях."),

  createUnit("la5", "Lavochkin La-5", "aviation", "СССР", 1942, "3,4 т", "648 км/ч", "20-мм пушки", "Советский одномоторный истребитель с радиальным двигателем."),
  createUnit("pe2", "Petlyakov Pe-2", "aviation", "СССР", 1940, "8,5 т", "580 км/ч", "бомбы до 1 т", "Советский пикирующий бомбардировщик."),
  createUnit("tu2", "Tupolev Tu-2", "aviation", "СССР", 1941, "11 т", "547 км/ч", "бомбы до 3 т", "Фронтовой бомбардировщик, поступавший в части в конце войны."),
  createUnit("p47", "P-47 Thunderbolt", "aviation", "США", 1941, "8,8 т", "697 км/ч", "8 пулемётов", "Американский тяжёлый истребитель и штурмовик."),
  createUnit("hellcat", "F6F Hellcat", "aviation", "США", 1942, "6,9 т", "611 км/ч", "6 пулемётов", "Американский палубный истребитель Тихоокеанской войны."),
  createUnit("a20", "A-20 Havoc", "aviation", "США", 1939, "10,4 т", "538 км/ч", "бомбы до 900 кг", "Американский лёгкий бомбардировщик и штурмовик."),
  createUnit("ju87", "Junkers Ju 87", "aviation", "Германия", 1937, "5,1 т", "410 км/ч", "бомба до 1 т", "Немецкий пикирующий бомбардировщик ранних кампаний."),
  createUnit("he111", "Heinkel He 111", "aviation", "Германия", 1936, "14 т", "440 км/ч", "бомбы до 2 т", "Средний бомбардировщик Люфтваффе."),
  createUnit("me262", "Messerschmitt Me 262", "aviation", "Германия", 1944, "6,4 т", "870 км/ч", "4 × 30 мм", "Первый серийный реактивный истребитель в боевых условиях."),
  createUnit("lancaster", "Avro Lancaster", "aviation", "Великобритания", 1941, "31 т", "462 км/ч", "бомбы до 6,4 т", "Британский четырёхмоторный тяжёлый бомбардировщик."),
  createUnit("mosquito", "de Havilland Mosquito", "aviation", "Великобритания", 1941, "10,2 т", "612 км/ч", "20-мм пушки", "Многоцелевой британский самолёт с деревянной конструкцией."),
  createUnit("typhoon", "Hawker Typhoon", "aviation", "Великобритания", 1941, "5,2 т", "663 км/ч", "4 × 20 мм", "Британский истребитель-бомбардировщик."),
  createUnit("d3a", "Aichi D3A", "aviation", "Япония", 1940, "3,8 т", "389 км/ч", "250-кг бомба", "Японский палубный пикирующий бомбардировщик."),
  createUnit("ki84", "Nakajima Ki-84", "aviation", "Япония", 1943, "3,9 т", "687 км/ч", "20-мм пушки", "Один из наиболее совершенных японских армейских истребителей."),
  createUnit("g4m", "Mitsubishi G4M", "aviation", "Япония", 1941, "12,5 т", "428 км/ч", "торпеда или бомбы", "Дальний японский морской бомбардировщик."),

  createUnit("marat", "Soviet battleship Marat", "fleet", "СССР", 1914, "25 850 т", "24 узла", "12 × 305 мм", "Советский линкор Балтийского флота в обороне Ленинграда."),
  createUnit("oktyabrskaya", "Soviet battleship Oktyabrskaya Revolutsiya", "fleet", "СССР", 1914, "25 850 т", "24 узла", "12 × 305 мм", "Советский линкор Балтийского флота."),
  createUnit("s13", "Soviet submarine S-13", "fleet", "СССР", 1939, "1 070 т", "19 узлов", "10 торпедных аппаратов", "Советская подводная лодка типа С, действовавшая на Балтике."),
  createUnit("enterprise", "USS Enterprise CV-6", "fleet", "США", 1938, "32 060 т", "32 узла", "авиагруппа", "Американский авианосец ключевых сражений Тихоокеанской войны."),
  createUnit("southdakota", "USS South Dakota BB-57", "fleet", "США", 1942, "44 519 т", "27 узлов", "9 × 406 мм", "Американский линкор Тихоокеанского флота."),
  createUnit("gato", "Gato-class submarine", "fleet", "США", 1941, "2 424 т", "21 узел", "10 торпедных аппаратов", "Американская океанская подводная лодка."),
  createUnit("tirpitz", "German battleship Tirpitz", "fleet", "Германия", 1941, "52 600 т", "30 узлов", "8 × 380 мм", "Немецкий линкор, базировавшийся в норвежских фьордах."),
  createUnit("hipper", "German cruiser Admiral Hipper", "fleet", "Германия", 1939, "18 200 т", "32 узла", "8 × 203 мм", "Тяжёлый крейсер Кригсмарине."),
  createUnit("typeix", "U-boat Type IX", "fleet", "Германия", 1938, "1 120 т", "18 узлов", "6 торпедных аппаратов", "Немецкая океанская подводная лодка большого радиуса действия."),
  createUnit("hood", "HMS Hood", "fleet", "Великобритания", 1920, "46 680 т", "31 узел", "8 × 381 мм", "Британский линейный крейсер, потерянный в 1941 году."),
  createUnit("arkroyal", "HMS Ark Royal 91", "fleet", "Великобритания", 1938, "28 080 т", "30 узлов", "авиагруппа", "Британский авианосец, участвовавший в операции против Bismarck."),
  createUnit("cossack", "HMS Cossack destroyer", "fleet", "Великобритания", 1938, "2 500 т", "36 узлов", "8 × 120 мм", "Эсминец Королевского флота типа Tribal."),
  createUnit("musashi", "Japanese battleship Musashi", "fleet", "Япония", 1942, "72 800 т", "27 узлов", "9 × 460 мм", "Японский линкор типа Yamato."),
  createUnit("shokaku", "Japanese aircraft carrier Shokaku", "fleet", "Япония", 1941, "32 105 т", "34 узла", "авиагруппа", "Японский авианосец Тихоокеанской войны."),
  createUnit("kongo", "Japanese battleship Kongo", "fleet", "Япония", 1913, "36 600 т", "30 узлов", "8 × 356 мм", "Японский линкор, модернизированный перед войной."),

  createUnit("bs3", "BS-3 gun", "artillery", "СССР", 1944, "3,65 т", "20 650 м", "100-мм полевая пушка", "Советская 100-мм пушка против тяжёлой бронетехники."),
  createUnit("m42", "M-42 anti-tank gun", "artillery", "СССР", 1942, "0,6 т", "4 500 м", "45-мм пушка", "Лёгкое советское противотанковое орудие."),
  createUnit("bm13", "BM-13 Katyusha", "artillery", "СССР", 1941, "7,2 т", "8 470 м", "132-мм реактивные снаряды", "Советская реактивная система залпового огня."),
  createUnit("longtom", "M1 Long Tom", "artillery", "США", 1940, "13,7 т", "23 700 м", "155-мм пушка", "Американская дальнобойная полевая пушка."),
  createUnit("m3at", "M3 anti-tank gun", "artillery", "США", 1940, "0,4 т", "6 900 м", "37-мм пушка", "Стандартное американское противотанковое орудие раннего периода."),
  createUnit("m1aa", "M1 90 mm gun", "artillery", "США", 1940, "8,6 т", "17 800 м", "90-мм зенитная пушка", "Американское тяжёлое зенитное орудие."),
  createUnit("flak88", "8.8 cm Flak", "artillery", "Германия", 1933, "5,0 т", "14 860 м", "88-мм зенитная пушка", "Немецкое универсальное орудие ПВО и ПТО."),
  createUnit("nebelwerfer", "Nebelwerfer 41", "artillery", "Германия", 1941, "0,5 т", "6 900 м", "150-мм реактивные снаряды", "Немецкий шестиствольный реактивный миномёт."),
  createUnit("sfh18", "sFH 18", "artillery", "Германия", 1934, "5,5 т", "13 325 м", "150-мм гаубица", "Тяжёлая полевая гаубица Вермахта."),
  createUnit("fivehalf", "BL 5.5-inch Medium Gun", "artillery", "Великобритания", 1941, "7,3 т", "16 500 м", "140-мм пушка", "Британское среднее орудие корпусной артиллерии."),
  createUnit("bofors", "Bofors 40 mm", "artillery", "Великобритания", 1940, "2,0 т", "7 160 м", "40-мм зенитная пушка", "Широко применявшееся союзниками автоматическое зенитное орудие."),
  createUnit("qf17", "QF 17-pounder", "artillery", "Великобритания", 1943, "3,0 т", "1 500 м", "76,2-мм пушка", "Британская противотанковая пушка с высокой бронепробиваемостью."),
  createUnit("type96", "Type 96 150 mm howitzer", "artillery", "Япония", 1937, "4,1 т", "11 900 м", "150-мм гаубица", "Японская тяжёлая полевая гаубица."),
  createUnit("type98aa", "Type 98 20 mm AA gun", "artillery", "Япония", 1938, "0,37 т", "5 500 м", "20-мм зенитная пушка", "Японское лёгкое автоматическое зенитное орудие."),
  createUnit("type91", "Type 91 105 mm howitzer", "artillery", "Япония", 1931, "1,5 т", "10 800 м", "105-мм гаубица", "Японская дивизионная гаубица сухопутных войск."),
];

const equipment = [
  {
    id: "t34",
    name: "Т-34-85",
    type: "tanks",
    typeName: "Танки",
    country: "СССР",
    year: 1944,
    weight: "32 т",
    speed: "55 км/ч",
    armament: "85-мм пушка",
    description: "Средний танк с усиленной башней и 85-мм орудием, ставший одной из ключевых машин Красной армии."
  },
  {
    id: "sherman",
    name: "M4 Sherman",
    type: "tanks",
    typeName: "Танки",
    country: "США",
    year: 1942,
    weight: "30 т",
    speed: "48 км/ч",
    armament: "75-мм пушка",
    description: "Основной средний танк США, отличавшийся массовостью производства и высокой эксплуатационной надёжностью."
  },
  {
    id: "tiger",
    name: "Tiger I",
    type: "tanks",
    typeName: "Танки",
    country: "Германия",
    year: 1942,
    weight: "57 т",
    speed: "45 км/ч",
    armament: "88-мм KwK 36",
    description: "Тяжёлый немецкий танк с мощной 88-мм пушкой и толстой бронёй, сложный в производстве и обслуживании."
  },
  {
    id: "bf109",
    name: "Messerschmitt Bf 109",
    type: "aviation",
    typeName: "Авиация",
    country: "Германия",
    year: 1937,
    weight: "3,1 т",
    speed: "640 км/ч",
    armament: "20-мм пушка",
    description: "Одноместный истребитель Люфтваффе, один из самых массовых самолётов военного времени."
  },
  {
    id: "spitfire",
    name: "Supermarine Spitfire",
    type: "aviation",
    typeName: "Авиация",
    country: "Великобритания",
    year: 1938,
    weight: "2,6 т",
    speed: "594 км/ч",
    armament: "8 пулемётов",
    description: "Британский одномоторный истребитель с эллиптическим крылом, известный по Битве за Британию."
  },
  {
    id: "iowa",
    name: "USS Iowa (BB-61)",
    type: "fleet",
    typeName: "Флот",
    country: "США",
    year: 1943,
    weight: "57 540 т",
    speed: "33 узла",
    armament: "9 × 406 мм",
    description: "Быстроходный линкор типа Iowa, действовавший на Тихом океане в составе американского флота."
  },
  {
    id: "yamato",
    name: "Yamato",
    type: "fleet",
    typeName: "Флот",
    country: "Япония",
    year: 1941,
    weight: "72 800 т",
    speed: "27 узлов",
    armament: "9 × 460 мм",
    description: "Японский линкор с самыми крупными орудиями, установленными на боевом корабле своего времени."
  },
  {
    id: "m2",
    name: "M2A1 105 мм",
    type: "artillery",
    typeName: "Артиллерия",
    country: "США",
    year: 1941,
    weight: "2,3 т",
    speed: "11 270 м",
    armament: "105-мм гаубица",
    description: "Буксируемая гаубица американской армии, широко применявшаяся для полевой огневой поддержки."
  },
  ...additionalEquipment
];

const photoSources = {
  "kv1": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%92-1_%D1%83_%D0%B4%D0%B8%D0%BE%D1%80%D0%B0%D0%BC%D1%8B_%C2%AB%D0%9F%D1%80%D0%BE%D1%80%D1%8B%D0%B2_%D0%B1%D0%BB%D0%BE%D0%BA%D0%B0%D0%B4%D1%8B_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B3%D1%80%D0%B0%D0%B4%D0%B0%C2%BB._%D0%92%D0%B8%D0%B4_%D1%81%D0%BF%D0%B5%D1%80%D0%B5%D0%B4%D0%B8-%D1%81%D0%BF%D1%80%D0%B0%D0%B2%D0%B0.JPG",
  "m26": "https://commons.wikimedia.org/wiki/File:Flickr_-_davehighbury_-_Bovington_Tank_Museum_246_M26.jpg",
  "panzer4": "https://commons.wikimedia.org/wiki/File:Panzermuseum_Munster_2010_0128_b.jpg",
  "churchill": "https://commons.wikimedia.org/wiki/File:Tanks_and_Afvs_of_the_British_Army_1939-45_KID1265.jpg",
  "matilda": "https://commons.wikimedia.org/wiki/File:A12_Matilda_II_%E2%80%98T10459%E2%80%99_%E2%80%9CTHE_PRINCESS_ROYAL%E2%80%9D_(49909226038).jpg",
  "chiha": "https://commons.wikimedia.org/wiki/File:Type_97_Chi-Ha_in_the_Great_Patriotic_War_Museum_5-jun-2014.jpg",
  "chihe": "https://commons.wikimedia.org/wiki/File:Isshikityusensya.jpg",
  "yak3": "https://commons.wikimedia.org/wiki/File:Yakolev_Yak-3_(115450123)_(25073819848).jpg",
  "il2": "https://commons.wikimedia.org/wiki/File:Il2_sturmovik.jpg",
  "p51": "https://commons.wikimedia.org/wiki/File:P-51-361.jpg",
  "b17": "https://commons.wikimedia.org/wiki/File:B17_-_Chino_Airshow_2014_(framed).jpg",
  "fw190": "https://commons.wikimedia.org/wiki/File:Fw_190A-3_JG_2_in_Britain_1942.jpg",
  "hurricane": "https://commons.wikimedia.org/wiki/File:Hawker_Hurricane_I_'R4118_UP-W'_(G-HUPW)_(41455530471).jpg",
  "zero": "https://commons.wikimedia.org/wiki/File:A6M3_Zero_N712Z_1.jpg",
  "ki43": "https://commons.wikimedia.org/wiki/File:Wagner_Book_(16334919801)_brightened%2C_expanded.jpg",
  "kirov": "https://commons.wikimedia.org/wiki/File:Kirov1941-2.jpg",
  "gnevny": "https://wiki.lesta.ru/ru/%D0%93%D0%BD%D0%B5%D0%B2%D0%BD%D1%8B%D0%B9_(1936)",
  "fletcher": "https://commons.wikimedia.org/wiki/File:USS_Fletcher_(DD-445)_underway_at_sea%2C_circa_the_1960s_(NH_68912).jpg",
  "bismarck": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_193-04-1-26%2C_Schlachtschiff_Bismarck.jpg",
  "typevii": "https://commons.wikimedia.org/wiki/File:U995_2004_1_b.jpg",
  "kinggeorge": "https://commons.wikimedia.org/wiki/File:King_George_V_class_battleship_1945.jpg",
  "belfast": "https://commons.wikimedia.org/wiki/File:London_November_2013-14a.jpg",
  "akizuki": "https://commons.wikimedia.org/wiki/File:Akizuki.jpg",
  "zis3": "https://commons.wikimedia.org/wiki/File:76_mm_divisional_gun_M1942_(ZiS-3)_001.jpg",
  "m30": "https://commons.wikimedia.org/wiki/File:VDVHistorymuseum-21.jpg",
  "m1howitzer": "https://commons.wikimedia.org/wiki/File:M114_155_mm_Howitzer_in_Museum_of_technique_2016-08-16.jpg",
  "pak40": "https://commons.wikimedia.org/wiki/File:Heeresgeschichtliches_Museum_Wien_7%2C5cm_PaK_40.jpg",
  "lefh18": "https://commons.wikimedia.org/wiki/File:10.5_cm_leFH_18_MWP_04.jpg",
  "qf25": "https://commons.wikimedia.org/wiki/File:25_Pounder_Gun.JPG",
  "qf6": "https://commons.wikimedia.org/wiki/File:Ordnance_QF_6_pounder_Anti-Tank_Gun%2C_Marysville%2C_New_Brunswick_1.JPG",
  "type90": "https://commons.wikimedia.org/wiki/File:Type90FG.jpg",
  "type1at": "https://commons.wikimedia.org/wiki/File:Japanese_Type_1_Anti-Tank_gun.JPG",
  "is2": "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D0%BC%D0%BE%D1%80%D1%96%D0%B0%D0%BB%D1%8C%D0%BD%D0%B8%D0%B9_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%C2%AB%D0%A1%D0%B0%D0%BF%D1%83%D0%BD-%D0%B3%D0%BE%D1%80%D0%B0%C2%BB2.JPG",
  "t70": "https://commons.wikimedia.org/wiki/File:T-70%2C_technical_museum%2C_Togliatti-1.jpg",
  "su85": "https://commons.wikimedia.org/wiki/File:SU-85_tank_destroyer_at_the_Muzeum_Polskiej_Techniki_Wojskowej_in_Warsaw.jpg",
  "m3stuart": "https://commons.wikimedia.org/wiki/File:Stuart_tankfest_2023.JPG",
  "m3lee": "https://commons.wikimedia.org/wiki/File:AlfredPalmerM3tank1942b_crop2.jpg",
  "m24": "https://commons.wikimedia.org/wiki/File:M24_Chaffee_tankfest_2023.JPG",
  "panzer3": "https://commons.wikimedia.org/wiki/File:PzKpfwIIIF.Saumur.000a1y8q.jpg",
  "panther": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-H26258%2C_Panzer_V_%22Panther%22.jpg",
  "stug3": "https://commons.wikimedia.org/wiki/File:SNC15697_(5853637442)_b.jpg",
  "cromwell": "https://commons.wikimedia.org/wiki/File:Cromwell_(A27M)_front-right_2017_Bovington.jpg",
  "comet": "https://commons.wikimedia.org/wiki/File:Comet_tank_tankfest_2023.JPG",
  "crusader": "https://commons.wikimedia.org/wiki/File:Crusader_MkIII_%E2%80%98T126272%E2%80%99_(36590905746).jpg",
  "hago": "https://commons.wikimedia.org/wiki/File:Ha-Go_Moscow_(cropped).jpg",
  "chinu": "https://commons.wikimedia.org/wiki/File:Japanese_Type_3_Chi-Nu_tank_1.jpg",
  "chito": "https://commons.wikimedia.org/wiki/File:Chi-To.JPG",
  "la5": "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BE%D0%B2%D0%B5%D1%82%D1%81%D0%BA%D0%B8%D0%B9_%D0%B8%D1%81%D1%82%D1%80%D0%B5%D0%B1%D0%B8%D1%82%D0%B5%D0%BB%D1%8C_%D0%9B%D0%B0-5%D0%A4_%D0%92._%D0%A0%D0%B0%D1%81%D1%82%D0%BE%D1%80%D0%B3%D1%83%D0%B5%D0%B2%D0%B0_%D0%B2_%D0%BF%D0%BE%D0%BB%D0%B5%D1%82%D0%B5.jpg",
  "pe2": "https://commons.wikimedia.org/wiki/File:Unmarked_Petlyakov_Pe.2FT_(7985693559).jpg",
  "tu2": "https://commons.wikimedia.org/wiki/File:Tupolev_Tu-2_(China_Aviation_Museum).jpg",
  "p47": "https://commons.wikimedia.org/wiki/File:P47_Thunderbolt_-_Chino_2014_(cropped).jpg",
  "hellcat": "https://commons.wikimedia.org/wiki/File:Hellcats_F6F-3%2C_May_1943.jpg",
  "a20": "https://commons.wikimedia.org/wiki/File:Douglas_A-20G_Havoc.jpg",
  "ju87": "https://commons.wikimedia.org/wiki/File:Junkers_Ju_87Ds_in_flight_Oct_1943.jpg",
  "he111": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_101I-343-0694-21%2C_Belgien-Frankreich%2C_Flugzeug_Heinkel_He_111.jpg",
  "me262": "https://commons.wikimedia.org/wiki/File:Messerschmitt_Me_262A_at_the_National_Museum_of_the_USAF_(cropped).jpg",
  "lancaster": "https://commons.wikimedia.org/wiki/File:Battle_of_Britain_Memorial_flight_Avro_Lancaster_(cropped).jpg",
  "mosquito": "https://commons.wikimedia.org/wiki/File:De_Havilland_DH.98_Mosquito_B_Mk_IV_Series_2_(restoration).jpg",
  "typhoon": "https://commons.wikimedia.org/wiki/File:The_Royal_Air_Force_in_Britain%2C_May_1943_TR1091.jpg",
  "d3a": "https://commons.wikimedia.org/wiki/File:Japanese_planes_preparing-Pearl_Harbor.jpg",
  "ki84": "https://commons.wikimedia.org/wiki/File:Nakajima_Ki84_Hayate_N3385G_ONT_18.10.70_edited-3.jpg",
  "marat": "https://commons.wikimedia.org/wiki/File:Petropavlovsk-Helsingfors.jpg",
  "oktyabrskaya": "https://commons.wikimedia.org/wiki/File:Gangut_battleship.jpg",
  "s13": "https://deepstorm.ru/DeepStorm.files/17-45/c%20IX-b/S-13/S-13.htm",
  "enterprise": "https://commons.wikimedia.org/wiki/File:USS_Enterprise_(CV-6)_in_Puget_Sound%2C_September_1945.jpg",
  "southdakota": "https://commons.wikimedia.org/wiki/File:USS_South_Dakota_(BB-57)_off_the_Norfolk_Naval_Shipyard_on_20_August_1943_(NH_97264).jpg",
  "gato": "https://commons.wikimedia.org/wiki/File:USS_Gato%3B0821201.jpg",
  "tirpitz": "https://commons.wikimedia.org/wiki/File:Tirpitz-2_b.jpg",
  "hipper": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_DVM_10_Bild-23-63-24%2C_Schwerer_Kreuzer_%22Admiral_Hipper%22.jpg",
  "typeix": "https://commons.wikimedia.org/wiki/File:U-505chicago_b.jpg",
  "hood": "https://commons.wikimedia.org/wiki/File:HMS_Hood_(51)_-_March_17%2C_1924.jpg",
  "arkroyal": "https://commons.wikimedia.org/wiki/File:HMS_Ark_Royal_h79167.jpg",
  "cossack": "https://commons.wikimedia.org/wiki/File:HMS_Cossack.jpg",
  "musashi": "https://commons.wikimedia.org/wiki/File:Japanese_battleship_Musashi_underway_in_1944_(NH_63473)_(cropped).jpg",
  "shokaku": "https://commons.wikimedia.org/wiki/File:Japanese_aircraft_carrier_shokaku_1941.jpg",
  "kongo": "https://commons.wikimedia.org/wiki/File:The_Japanese_battleship_Kong%C5%8D_on_sea_trials%2C_off_the_coast_of_Tateyama%2C_14_November_1936_(cropped).jpg",
  "bs3": "https://commons.wikimedia.org/wiki/File:BS-3-batey-haosef-1.jpg",
  "m42": "https://commons.wikimedia.org/wiki/File:45_mm_anti-tank_gun_M1942_(M-42)_Museum_on_Sapun_Mountain_Sevastopol_1.jpg",
  "bm13": "https://commons.wikimedia.org/wiki/File:Katyusha_Rocket_Launcher_-_Artillery_Museum_-_St._Petersburg_-_Russia.jpg",
  "longtom": "https://commons.wikimedia.org/wiki/File:155_mm_Long_Tom_2.jpg",
  "m3at": "https://commons.wikimedia.org/wiki/File:M-3_Antitank_Gun_37mm_Towed.jpg",
  "m1aa": "https://commons.wikimedia.org/wiki/File:90mm_M1_AAgun_CFB_Borden.jpg",
  "flak88": "https://commons.wikimedia.org/wiki/File:Flak18-36(cropped).png",
  "nebelwerfer": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_101I-220-0634-12%2C_Russland%2C_Laden_eines_Nebelwerfers.jpg",
  "sfh18": "https://commons.wikimedia.org/wiki/File:150mm_sFH18_howitzer_base_borden_1.jpg",
  "fivehalf": "https://commons.wikimedia.org/wiki/File:A_5.5_Inch_Gun_Crew_on_the_Italian_Front%2C_10_January_1944_TR1503.jpg",
  "bofors": "https://commons.wikimedia.org/wiki/File:Bofors-40mm-batey-haosef-1.jpg",
  "qf17": "https://commons.wikimedia.org/wiki/File:QF-17-pounder-batey-haosef-1.jpg",
  "type96": "https://commons.wikimedia.org/wiki/File:Field_Gun_in_Romsey_Park.jpg",
  "type98aa": "https://commons.wikimedia.org/wiki/File:Type_98_Japanese_20_mm_anti-aircraft_gun_-_Beijing_Museum.jpg",
  "type91": "https://commons.wikimedia.org/wiki/File:Type_91_105_mm_Howitzer.jpg",
  "t34": "https://commons.wikimedia.org/wiki/File:Czo%C5%82g_T-34-85%2C_Muzeum_II_Wojny_%C5%9Awiatowej_w_Gda%C5%84sku%2C_20220522_1228_6148.jpg",
  "sherman": "https://commons.wikimedia.org/wiki/File:M4_Sherman_tank_-_Flickr_-_Joost_J._Bakker_IJmuiden.jpg",
  "tiger": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_101I-299-1805-16%2C_Nordfrankreich%2C_Panzer_VI_(Tiger_I).2.jpg",
  "bf109": "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_101I-662-6659-37%2C_Flugzeug_Messerschmitt_Me_109.jpg",
  "spitfire": "https://commons.wikimedia.org/wiki/File:Spitfire_-_Season_Premiere_Airshow_2018_(cropped).jpg",
  "iowa": "https://commons.wikimedia.org/wiki/File:BB61_USS_Iowa_BB61_broadside_USN.jpg",
  "yamato": "https://commons.wikimedia.org/wiki/File:Japanese_battleship_Yamato_running_trials_off_Bungo_Strait%2C_20_October_1941.jpg",
  "m2": "https://commons.wikimedia.org/wiki/File:M101-105mm-howitzer-camp-pendleton-20050326.jpg",
  "g4m": "https://commons.wikimedia.org/wiki/File:Mitsubishi_G4M_in_surrender_markings.jpg"
};

const favoritesKey = "archive-steel-favorites";
const savedFavorites = new Set(JSON.parse(localStorage.getItem(favoritesKey) || "[]"));

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function getInitialType() {
  return new URLSearchParams(window.location.search).get("type") || "all";
}

function cardTemplate(item, selected) {
  const favorite = savedFavorites.has(item.id);

  const performanceLabel = item.type === "artillery" ? "Дальность" : "Скорость";
  return `
    <article class="tech-card" data-id="${item.id}">
      <div class="card-image">
        <img src="images/${item.id}.webp" alt="${item.name}, ${item.typeName.toLowerCase()}" loading="lazy" data-unit-image="${item.id}" />
        <span class="card-type">${item.typeName}</span>
        <button class="favorite-button ${favorite ? "is-favorite" : ""}" type="button" data-favorite="${item.id}" aria-pressed="${favorite}" aria-label="${favorite ? "Убрать из" : "Добавить в"} избранное"><i data-lucide="star" aria-hidden="true"></i></button>
      </div>
      <div class="card-body">
        <p class="card-country">${item.country} / ${item.year}</p>
        <h3>${item.name}</h3>
        <p class="card-description">${item.description}</p>
        <div class="card-specs"><span>Масса<strong>${item.weight}</strong></span><span>${performanceLabel}<strong>${item.speed}</strong></span><span>Вооружение<strong>${item.armament}</strong></span></div>
        <div class="card-actions"><a class="card-source" href="${photoSources[item.id]}" target="_blank" rel="noopener noreferrer" data-unit-source="${item.id}">Фотодокумент ↗</a><button class="compare-toggle ${selected ? "selected" : ""}" type="button" data-compare="${item.id}" aria-pressed="${selected}">${selected ? "В сравнении" : "Сравнить"}</button></div>
      </div>
    </article>`;
}

function initCatalog() {
  const cards = document.querySelector("#cards");
  if (!cards) return;

  const search = document.querySelector("#search");
  const country = document.querySelector("#country");
  const sort = document.querySelector("#sort");
  const favoritesFilter = document.querySelector("#favorites-filter");
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty-state");
  const compareButton = document.querySelector("#compare-button");
  const compareCount = document.querySelector("#compare-count");
  const comparison = document.querySelector("#comparison");
  const comparisonBody = document.querySelector("#comparison-body");
  const selected = new Set();
  let activeType = getInitialType();
  let showFavorites = false;

  function visibleItems() {
    const query = search.value.trim().toLocaleLowerCase("ru");
    return equipment
      .filter(item => activeType === "all" || item.type === activeType)
      .filter(item => country.value === "all" || item.country === country.value)
      .filter(item => !showFavorites || savedFavorites.has(item.id))
      .filter(item => `${item.name} ${item.country} ${item.typeName}`.toLocaleLowerCase("ru").includes(query))
      .sort((a, b) => {
        if (sort.value === "year") return a.year - b.year;
        if (sort.value === "country") return a.country.localeCompare(b.country, "ru");
        return a.name.localeCompare(b.name, "ru");
      });
  }

  function observeCards() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
    }, { threshold: .14 });
    document.querySelectorAll(".tech-card").forEach(card => observer.observe(card));
  }

  function updateCompareControls() {
    compareCount.textContent = selected.size;
    compareButton.disabled = selected.size < 3;
  }

  function render() {
    const items = visibleItems();
    cards.innerHTML = items.map(item => cardTemplate(item, selected.has(item.id))).join("");
    count.textContent = `Найдено единиц: ${items.length}`;
    empty.hidden = items.length !== 0;
    document.querySelectorAll(".filter-tab").forEach(tab => {
      const current = tab.dataset.type === activeType;
      tab.classList.toggle("active", current);
      tab.setAttribute("aria-selected", String(current));
    });
    favoritesFilter.classList.toggle("active", showFavorites);
    favoritesFilter.setAttribute("aria-pressed", String(showFavorites));
    refreshIcons();
    observeCards();
    updateCompareControls();
  }

  cards.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");
    const compareToggle = event.target.closest("[data-compare]");
    if (favoriteButton) {
      const { favorite } = favoriteButton.dataset;
      if (savedFavorites.has(favorite)) savedFavorites.delete(favorite); else savedFavorites.add(favorite);
      localStorage.setItem(favoritesKey, JSON.stringify([...savedFavorites]));
      render();
    }
    if (compareToggle) {
      const { compare } = compareToggle.dataset;
      if (selected.has(compare)) selected.delete(compare); else if (selected.size < 4) selected.add(compare);
      render();
    }
  });

  document.querySelectorAll(".filter-tab").forEach(tab => tab.addEventListener("click", () => { activeType = tab.dataset.type; render(); }));
  [search, country, sort].forEach(control => control.addEventListener(control === search ? "input" : "change", render));
  favoritesFilter.addEventListener("click", () => { showFavorites = !showFavorites; render(); });
  compareButton.addEventListener("click", () => {
    const compared = equipment.filter(item => selected.has(item.id));
    comparisonBody.innerHTML = compared.map(item => `<tr><th scope="row">${item.name}</th><td>${item.country}</td><td>${item.year}</td><td>${item.weight}</td><td>${item.speed}</td><td>${item.armament}</td></tr>`).join("");
    comparison.hidden = false;
    comparison.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.querySelector("#close-comparison").addEventListener("click", () => { comparison.hidden = true; });
  render();
}

function initFeedbackForm() {
  const form = document.querySelector("#feedback");
  if (!form) return;
  const message = document.querySelector("#message");
  const characterCount = document.querySelector("#character-count");
  const status = document.querySelector("#form-status");
  message.maxLength = 600;
  message.addEventListener("input", () => { characterCount.textContent = `${message.value.length} / 600`; });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) { status.textContent = "Проверьте обязательные поля формы."; return; }
    status.textContent = "Сообщение оформлено и готово к передаче в архив.";
    form.reset();
    characterCount.textContent = "0 / 600";
  });
}

function initSources() {
  const sourceList = document.querySelector("#source-list");
  if (!sourceList) return;
  sourceList.innerHTML = equipment.map(item => {

    return `<li><a href="${photoSources[item.id]}" target="_blank" rel="noopener noreferrer">${item.name} ↗</a><span>${item.typeName}, ${item.country}, ${item.year}</span></li>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  refreshIcons();
  initMenu();
  initCatalog();
  initFeedbackForm();
  initSources();
});
