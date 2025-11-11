const superHeros: string[] = [] //Bu, superHeros adında bir string dizisi tanımlar.
superHeros.push("spiderman")

// const heroPower: number[] = []
const heroPower: Array<number> = [] //Bu da bir number dizisi tanımıdır ama farklı bir yazım şekliyle (Array<number>). 
//number[] ile Array<number> eşdeğerdir

heroPower.push(2)

type User = {
    name: string
    isActive: boolean
}

const allUsers: User[] = []

// Bu, User tipinden oluşan bir dizi tanımlar.
// Başlangıçta boş.
allUsers.push({ name: "", isActive: true })


const MLModels: number[][] = [
    [255, 255, 255],
    []
]

// Bu, iki boyutlu bir sayı dizisi tanımıdır.
// Yani her eleman bir number[] dizisidir.
// Örnek olarak:
// İlk eleman: [255, 255, 255]
// İkinci eleman: [] (boş dizi)
// Bu yapı genellikle matris, görüntü verisi veya model çıktıları gibi şeyleri temsil etmek için kullanılır.


