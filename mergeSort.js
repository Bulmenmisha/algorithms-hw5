// ДЗ 5, часть 1 — Сортировка слиянием
//
// Суть: «разделяй и властвуй».
// 1. Делим массив пополам, пока не останутся массивы из 0 или 1 элемента
//    (они уже отсортированы — это базовый случай рекурсии).
// 2. Рекурсивно сортируем левую и правую половины.
// 3. Сливаем две отсортированные половины в один отсортированный массив:
//    сравниваем первые элементы, меньший кладём в результат, сдвигаем указатель.
// Сложность O(n log n) всегда; дополнительная память O(n).

// Слияние двух отсортированных массивов в третий
function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }
  // Дописываем то, что осталось в одной из половин
  while (i < left.length) result.push(left[i++]);
  while (j < right.length) result.push(right[j++]);

  return result;
}

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr; // базовый случай
  }
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid)); // рекурсия для левой половины
  const right = mergeSort(arr.slice(mid)); // рекурсия для правой половины
  return merge(left, right);
}

module.exports = { mergeSort, merge };

// Тесты запускаются только при прямом запуске файла: node mergeSort.js
if (require.main === module) {
  const tests = {
    "пустой": [],
    "один элемент": [42],
    "одинаковые": [5, 5, 5, 5],
    "уже отсортирован": [1, 2, 3, 4, 5],
    "обратный порядок": [9, 7, 5, 3, 1],
    "чётное количество": [38, 27, 43, 3, 9, 82],
    "нечётное количество": [38, 27, 43, 3, 9, 82, 10],
    "отрицательные и дубли": [3, -1, 0, -7, 3, 2, -1],
  };

  for (const [name, input] of Object.entries(tests)) {
    const sorted = mergeSort([...input]);
    const expected = [...input].sort((a, b) => a - b);
    const ok = JSON.stringify(sorted) === JSON.stringify(expected);
    console.log(`${ok ? "OK  " : "FAIL"} ${name}: [${input}] -> [${sorted}]`);
  }
}
