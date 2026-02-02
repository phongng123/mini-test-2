//b1
let numberN = Number(prompt("nhập số n bất kì:"));
if (numberN % 2 === 0) {
  console.log(`${numberN} là số chẵn`);
} else console.log(`${numberN} là số lẻ`);

if (numberN > 0) {
  console.log(`${numberN} LÀ SỐ DƯƠNG`);
  for (let i = 0; i < numberN; i++) {
    console.log(i + 1);
  }
} else if (numberN === 0) {
  console.log(`${numberN} là 0 `);
} else if (numberN < 0) {
  console.log(`${numberN} LÀ SỐ âm`);
  console.log("Giá trị n không hợp lệ để tạo dãy số");
}

//b2

// let sum = numberN(sum);
// sum = 0;
console.log("--------- FizzBuzz check ----------");
for (let j = 1; j < 51; j++) {
  if (j % 5 === 0 && j % 3 === 0) {
    console.log(`${j} are FizzBuzz`);
  } else if (j % 5 === 0 && j % 3 != 0) {
    console.log(`${j} are Fizz`);
    // sum = sum += j;
  } else if (j % 5 != 0 && j % 3 === 0) {
    console.log(`${j} are Buzz`);
  }
}
// console.log(`tổng tất cả các chữ fizz là: ${sum}`);
