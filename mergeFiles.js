// ДЗ 5, часть 2 — Объединение нескольких отсортированных файлов в один
//
// Каждый входной файл содержит отсортированные числа (по одному на строку
// или через пробел/запятую). Сливаем их попарно функцией merge из
// сортировки слиянием (сами файлы уже отсортированы, поэтому сортировать
// заново не нужно — только сливать) и записываем результат в выходной файл.
//
// Запуск:
//   node mergeFiles.js output.txt data/a.txt data/b.txt data/c.txt
// Без аргументов берутся все файлы из папки data/, результат -> merged.txt

const fs = require("fs");
const path = require("path");
const { merge } = require("./mergeSort");

function readNumbers(filePath) {
  const text = fs.readFileSync(filePath, "utf-8");
  return text
    .split(/[\s,]+/)
    .filter((s) => s !== "")
    .map(Number);
}

// Слияние k массивов по принципу «разделяй и властвуй»:
// делим список массивов пополам, сливаем каждую половину рекурсивно,
// затем сливаем два результата. Сложность O(N log k),
// где N — общее количество чисел, k — количество файлов.
function mergeAll(arrays) {
  if (arrays.length === 0) return [];
  if (arrays.length === 1) return arrays[0];
  const mid = Math.floor(arrays.length / 2);
  return merge(mergeAll(arrays.slice(0, mid)), mergeAll(arrays.slice(mid)));
}

let [output, ...inputs] = process.argv.slice(2);
if (!output) {
  const dataDir = path.join(__dirname, "data");
  inputs = fs
    .readdirSync(dataDir)
    .filter((f) => f.endsWith(".txt"))
    .map((f) => path.join(dataDir, f));
  output = path.join(__dirname, "merged.txt");
}

const arrays = inputs.map(readNumbers);
inputs.forEach((f, i) => console.log(`${path.basename(f)}: ${arrays[i].join(" ")}`));

const result = mergeAll(arrays);
fs.writeFileSync(output, result.join("\n") + "\n");
console.log(`Результат (${result.length} чисел) записан в ${path.basename(output)}:`);
console.log(result.join(" "));
