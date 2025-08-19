// Control Flow - Control Statement
// 1. Selection/Condition/Decision เลือกทำ คือ ต้องพิสูจน์ตรวจสอบก่อนที่จะทำอะไร
// พิสูจน์ครั้งเดียว จริงทำ เท็จไม่ทำ if
let data1 = 20
if(data1 >= 20){
    console.log('Wow........')
}

// พิสูจน์ครั้งเดียว จริงทำ เท็จก็ทำ if-else 
let data2 = 55
if(data2 % 10 >= 5 ){
    console.log('Wow.....')
}else{
    console.log('Not Wow.....')
}

// พิสูจน์หลายครั้ง if-else-if, switch-case
let score = 68
if(score >= 80){
    console.log('A')
}else if(score >= 70){
    console.log('B')
}else if(score >= 60){
    console.log('C')
}else if(score >= 50){
    console.log('D')
}else{
    console.log('F')
}

let data4 = 1115
switch(data4){
    case 191 : console.log('โทรหาตำรวจ')
    break
    case 1112 : console.log('โทรสั่ง Pizza')
    break
    case 1115 : console.log('โทรสั่ง KFC')
                console.log('The Pizza')
    case 1119 : console.log('โทรหา จท.100')
    default : console.log('เบอร์ไม่รู้จัก')
}



