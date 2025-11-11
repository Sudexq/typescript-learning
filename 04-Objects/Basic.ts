const car1: { type: string, model: string, year: number } = {
    type: "Toyota",
    model: "Corolla",
    year: 2009
};

//Type Inference
const car2 = {
    type: "Toyota",
};
car2.type = "Ford"; // no error
//car2.type = 2; // Error: Type 'number' is not assignable to type 'string'.

// const User = {
//     name: "hitesh",
//     email: "hitesh@lco.dev",
//     isAvtive: true
// }

// function createUser({name: string, isPaid: boolean}){}

// let newUser = {name: "hitesh", isPaid: false, email: "h@h.com"}

// createUser(newUser)



// function createCourse():{name: string, price: number}{
//     return {name: "reactjs", price: 399}
// }


// type User = {
//     name: string;
//     email: string;
//     isActive: boolean
// }


// function createUser(user: User): User{
//     return {name: "", email: "", isActive: true}
// }

// createUser({name: "", email: "", isActive: true})


type User = {
    readonly _id: string
    name: string
    email: string
    isActive: boolean
    credcardDetails?: number
}

// readonly: Bu özellik sadece okunabilir demektir. Yani bir kez atandıktan sonra değeri değiştirilemez.
// _id: string: _id adlı özellik bir string (metin) türündedir. Genellikle veritabanlarında kullanıcıya özel benzersiz bir ID olur.

//Bu özellik isteğe bağlıdır (? işareti sayesinde).
// Eğer varsa, bir number (sayı) türünde olur. Örneğin kredi kartı numarası gibi bir bilgi olabilir.
// Olmayabilir de, yani bu alan tanımlı değilse hata vermez.

const user1: User = {
    _id: "abc123",
    name: "Sudenur TILLA",
    email: "sudenur@example.com",
    isActive: true
    // credcardDetails tanımlanmadı, çünkü isteğe bağlı
}

let myUser: User = {
    _id: "1245",
    name: "h",
    email: "h@h.com",
    isActive: false
}


type cardNumber = {
    cardnumber: string
}

type cardDate = {
    cardDate: string
}

type cardDetails = cardNumber & cardDate & {
    cvv: number
}

// & işareti: Intersection (kesişim) tipi
// Bu, birden fazla tipi birleştirir.
// cardDetails tipi, hem cardNumber hem cardDate tiplerinin özelliklerini ve ayrıca cvv: number özelliğini içerir.

// Yani cardDetails tipi şu şekilde genişletilmiş olur:
// type cardDetails = {
//     cardnumber: string
//     cardDate: string
//     cvv: number
// }
