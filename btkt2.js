let prices = [100, 200, 300, 400];
console.log("Duyệt mảng bằng for...of:");
for (let value of prices) {
    console.log(value);
}
console.log("Duyệt mảng bằng for...in:");
for (let index in prices) {
    console.log(index);
}
let sum = 0;
for (let i = 0; i < prices.length; i++) {
    if (i % 2 === 0) {
        sum += prices[i];
    }
}
console.log("Tổng các phần tử ở index chẵn:", sum);