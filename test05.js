// Function คือการทำงานหนึ่งๆ จะไม่ทำงานหากไม่เรียกใช้ Call Function
// Function มี 4 ปรเภท
// 1. no Parameter no Return

function showHi(){
    console.log(`Hi hi hi.....`)
}
showHi()

// 2. have Parameter no Return

function sunNumberAndShow(n1,n2){ //parameter
    console.log(`${n1} + ${n2} = ${n1 + n2}`)
}
sunNumberAndShow(10,20) //argument คือ ค่าที่ส่งไปให้ parameter
sunNumberAndShow(100,200)

