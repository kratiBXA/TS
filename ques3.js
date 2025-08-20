// 3. Find Maximum Value (with Nullable)
// Assignment: Add types for arrays and handle the nullable return value.
function findMax(arr) {
    if (arr.length === 0)
        return null;
    return Math.max.apply(Math, arr);
}
var fmax = [10, 20, 30];
console.log(findMax(fmax));
