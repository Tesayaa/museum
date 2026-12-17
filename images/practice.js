"use strict";

// Учебные проверки из заданий 7-8. Результаты намеренно выводятся в DevTools Console.
const siteName = "Архив стали";
let sectionsCount = 4;
const hasFeedbackForm = true;
console.log(siteName, typeof siteName, sectionsCount, typeof sectionsCount, hasFeedbackForm, typeof hasFeedbackForm);
console.log(Number("1945") + 1);

const archiveSections = ["Танки", "Авиация", "Флот", "Артиллерия"];
archiveSections.push("Источники");
archiveSections.splice(4, 1);
const longSectionNames = archiveSections.filter(section => section.length > 5);
console.log(longSectionNames.map(section => section.toUpperCase()).join(", "));

if (sectionsCount === 4 && hasFeedbackForm) console.log("Картотека собрана");
else console.log("Картотека требует проверки");
console.log(sectionsCount === 0 ? "Пустой фонд" : "Фонд содержит разделы");
console.log(null ?? "Неизвестный составитель");

for (let i = 0; i < archiveSections.length; i += 1) {
  if (archiveSections[i] === "Флот") continue;
  console.log(`${i + 1}. ${archiveSections[i]}`);
}

function rangeInKilometers(meters) {
  if (meters <= 0) throw new Error("Дальность должна быть больше нуля");
  return meters / 1000;
}
const doubleValue = value => value * 2;
try { console.log(rangeInKilometers(11270), doubleValue(85)); }
catch (error) { console.error("Ошибка данных:", error.message); }
finally { console.log("Проверка характеристик завершена"); }

// Ошибка исходного примера sumPrices была в условии i <= list.length: последний индекс меньше длины массива.
function sumWeights(list) {
  let sum = 0;
  for (let i = 0; i < list.length; i += 1) sum += list[i].weight;
  return sum;
}
console.log(sumWeights([{ weight: 32 }, { weight: 30 }]));

const archiveCard = { title: "Т-34-85", year: 1944, tags: ["танк", "СССР"], author: { name: "Архив стали" } };
const sameCard = archiveCard;
sameCard.title = "Т-34-85 (карточка)";
const shallowCard = { ...archiveCard };
const deepCard = structuredClone(archiveCard);
shallowCard.tags.push("броня");
deepCard.tags.push("экземпляр");
console.log(archiveCard.title, archiveCard.tags, deepCard.tags);

function ArchiveUnit(title, year) { this.title = title; this.year = year; }
ArchiveUnit.prototype.describe = function describe() { return `${this.title}: ${this.year}`; };
const firstUnit = new ArchiveUnit("Т-34-85", 1944);
const secondUnit = new ArchiveUnit("USS Iowa", 1943);
console.log(firstUnit instanceof ArchiveUnit, firstUnit.describe === secondUnit.describe);
const detachedDescription = firstUnit.describe;
// detachedDescription() вызовет TypeError в strict mode: this потерян.
console.log(detachedDescription.bind(firstUnit)());

const checkedUnit = {
  title: "Spitfire",
  _year: 1938,
  get archiveLabel() { return `${this.title}, ${this._year}`; },
  set year(value) { if (value < 1930) throw new Error("Год вне диапазона фонда"); this._year = value; }
};
Object.defineProperty(checkedUnit, "id", { value: 1945, writable: false, enumerable: true });
console.log(checkedUnit.archiveLabel, Object.keys(checkedUnit), Object.values(checkedUnit));
console.table(Object.entries(checkedUnit));

const tags = new Set();
const tagCounts = new Map();
for (const item of equipment) {
  const labels = [item.typeName, item.country];
  for (const tag of labels) { tags.add(tag); tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1); }
}
for (const [tag, occurrences] of tagCounts) console.log(tag, occurrences);
const { name, description = "-", ...rest } = equipment[0];
console.log(name, description, rest);

const archiveDate = new Date("1945-05-09");
console.log(archiveDate.toLocaleDateString("ru-RU"));
console.log(Math.floor((Date.now() - archiveDate) / 86400000));
const jsonArchive = JSON.stringify(equipment, null, 2);
const parsedArchive = JSON.parse(jsonArchive);
parsedArchive[0].name = "Изменённая копия";
console.log(equipment[0].name);

function averageOf(list) {
  if (list.length === 0) return 0;
  return list.reduce((sum, value) => sum + value, 0) / list.length;
}
console.assert(averageOf([4, 2]) === 3, "Среднее считается неверно");
console.assert(averageOf([]) === 0, "Пустой список");
console.assert(averageOf([5]) === 5, "Один элемент");
