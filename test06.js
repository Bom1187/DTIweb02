// 3. no Parameter have Return
function showHello(){
    console.log('Wow wow wo....')
    return 'Hello....'
}

console.log(showHello())

// 4. have Parameter have Return
function calSquareAre(width, long){
    return width * long
}
console.log(`พื้นที่สี่เหลี่ยมกว้่าง 100 ยาว 50 มีพื้นที่เป็น ${calSquareAre(100,50)}`)