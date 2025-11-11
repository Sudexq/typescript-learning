// function getValue(myVal: number): boolean{
//     if (myVal > 5) {
//         return true
//     }
//     return "200 OK"
// }

//bunda fonksiyon türü belirtemiyorum çünkü fonksiyonun belirli return ettiği tür yok
//fonksiyonun belirli return ettiği tür olunca fonksiyonun türünü o yapıyoruz

//eğer fonksiyon türü belirtilmişse null olamaz
// const getHello = (s: string):string => {}   ERROR

const getHello = (s: string): string => {
    return ""
}

//fonksiyon türü number ise number return etmeli
function addTwo(num: number): number {
    return num + 2
    //return "hello" ERROR
}

//--------------------------------------------------

const heros = ["thor", "spiderman", "ironman"]
// const heros = [1, 2, 3]

heros.map((hero): string => {
    return `hero is ${hero}`
})

//VOID
function consoleError(errmsg: string): void {
    console.log(errmsg);

}

//NEVER
function handleError(errmsg: string): never {
    throw new Error(errmsg);

}

export { }