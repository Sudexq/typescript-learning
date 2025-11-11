let score: number | string = 33
score = 44
score = "55"
// score hem number hem de string türünde olabilir.
// Bu, union type olarak adlandırılır.
// İlk başta sayı atanmış, sonra başka bir sayı, sonra da metin atanmış. Hepsi geçerli.

type User = {
    name: string;
    id: number
}

type Admin = {
    username: string;
    id: number
}

let hitesh: User | Admin = {name: "hitesh", id: 334}

hitesh = {username: "hc", id: 334}

// hitesh değişkeni hem User hem de Admin tipinde olabilir.
// İlk olarak User tipinde bir nesne atanmış.
// Sonra Admin tipinde bir nesne atanmış.
// Bu da union type'ın nesnelerle kullanımıdır.

//----------------------------------------------------------------

// function getDbId(id: number | string){
//     //making some API calls
//     console.log(`DB id is: ${id}`);
    
// }
getDbId(3)
getDbId("3")

function getDbId(id: number | string){
    if (typeof id === "string") {
        id.toLowerCase()
    }
  
}

// id hem number hem de string olabilir.
// typeof ile kontrol edilerek sadece string olan durumda toLowerCase() çağrılıyor.
// Bu kontrol yapısına type guard denir.

//array 

const data: number[] = [1, 2, 3]
const data2: string[] = ["1", "2", "3"]
const data3: (string | number | boolean)[] = ["1", "2", 3, true]

// data: sadece sayılardan oluşan dizi.
// data2: sadece metinlerden oluşan dizi.
// data3: hem string, hem number, hem de boolean içerebilir.

let seatAllotment: "aisle" | "middle" | "window"

seatAllotment = "aisle"
// seatAllotment = "crew"

// seatAllotment sadece "aisle", "middle" veya "window" değerlerini alabilir.
// "crew" gibi başka bir değer atanırsa TypeScript hata verir.
// Bu tür tanımlara literal type denir.