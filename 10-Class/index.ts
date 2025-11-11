// class User {
//     public email: string
//     private name: string
//     readonly city: string = "Jaipur"
//     constructor(email: string, name: string){
//         this.email = email;
//         this.name = name

//     }
// }
class User {

    protected _courseCount = 1 // Bu değişken sadece bu sınıf ve alt sınıflar tarafından erişilebilir.

    readonly city: string = "Jaipur" // Sadece okunabilir. Değeri sonradan değiştirilemez.

    constructor(
        public email: string,
        public name: string,
        // private userId: string
    ) { } // Nesne oluşturulurken email ve name parametreleri alınır ve otomatik olarak public olarak tanımlanır.

    private deleteToken() {
        console.log("Token deleted");

    }

    get getAppleEmail(): string {
        return `apple${this.email}`
    }

    get courseCount(): number {
        return this._courseCount
    }

    set courseCount(courseNum) {
        if (courseNum <= 1) {
            throw new Error("Course count should be more than 1")
        }
        this._courseCount = courseNum
    }
}

class SubUser extends User {
    isFamily: boolean = true
    changeCourseCount() {
        this._courseCount = 4
    }
}

const hitesh = new User("h@h.com", "hitesh")
// hitesh.name

// hitesh.deleteToken()