//-------------------------------------------
// Expression นิพจน์คือ ตะวแปร การคำนวณ การเปรียบเทียบ เรียนกใช้ฟังก์ชั้น
console.log(`10 + 20 = ${10 + 20}`)
// 2. loop/interation/repeation ทำซ้ำ คือ ทำงานเดิมซ้ำ
// รู้จำนวนครั้งในการทำซ้ำ หรือ ไม่รู้จำนวนครั้งในการทำซ้ำ
// while, do-while, for

let i = 1
while(i <= 5){
    // console.log(`SAU`)
    // console.log(i + i +' SAU')
    console.log(`${i} SAU`) //backtick ` Alt+9+6
    i = i +1; //++i, i++, i += 1
}

console.log('-------------------------')
let j = 1
do{
    console.log(`${i} SAU`)
    j = j + 1
}while(j <= 5);
console.log('-------------------------')
for(let k = 1; k <= 5; k++){
    console.log(`${k} SAU`)
}