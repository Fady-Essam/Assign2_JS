//1539. Kth Missing Positive Number
///Author: Fady Essam
/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
  let cnt = 1,
    save = [],
    n = arr.length;
  for (let i = 0; i < n; i++) {
    while (cnt != arr[i]) {
      save.push(cnt++);
    }
    if (cnt == arr[i]) cnt++;
  }
  if (!save[k - 1]) return n + k;
  else return save[k - 1];
};
