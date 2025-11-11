// const user: (string | number)[] = [1, "hc"]
// Bu bir union array: içinde hem string hem number olabilir.
// Ancak elemanların sırası ve sayısı kontrol edilmez.

let tUser: [string, number, boolean]
tUser = ["hc", 131, true]
// Bu bir tuple: sabit sayıda ve sıralı türde eleman içerir.
// Sırasıyla: string, number, boolean.
// Bu yapı sayesinde hem tür hem de sıra kontrolü yapılır.


let rgb: [number, number, number] = [255, 123, 112]
// RGB renk değerleri için üçlü sayı tuple’ı.
// Her biri number türünde ve sıralı: [R, G, B].


type User = [number, string]
const newUser: User = [112, "example@google.com"]
// User tipi bir tuple: ilk eleman number, ikinci string.
// Bu yapı genellikle sabit formatta veri tutmak için kullanılır.

newUser[1] = "hc.com" // geçerli, çünkü ikinci eleman zaten string.
newUser.push(true) // TypeScript bunu hata olarak görmez, çünkü push metodu tuple sınırlarını kontrol etmez.
// Bu bir TypeScript’in bilinen açığıdır: Tuple tanımı olsa bile push ile fazladan veri eklenebilir.
// Ancak bu, beklenmeyen davranışlara yol açabilir. Tuple’lar sabit uzunlukta olmalı.























export {}