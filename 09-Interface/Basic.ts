interface User {
    readonly dbId: number
    email: string,
    userId: number,
    googleId?: string
    // startTrail: () => string
    startTrail(): string
    getCoupon(couponname: string, value: number): number
}
// Bu User arayüzü (interface), bir kullanıcı nesnesinin sahip olması gereken özellikleri ve metotları tanımlar:

// readonly dbId: Sadece okunabilir. Sonradan değiştirilemez.
// email: string türünde e-posta adresi.
// userId: kullanıcı ID’si.
// googleId?: opsiyonel bir özellik. Tanımlanmasa da olur.
// startTrail(): geriye string dönen bir fonksiyon.
// getCoupon(couponname: string, value: number): kupon adı ve indirim değeri alır, number döner.

interface User {
    githubToken: string
}
// TypeScript’te aynı isimde birden fazla interface tanımı yapılabilir. Bunlar otomatik olarak birleşir.

interface Admin extends User {
    role: "admin" | "ta" | "learner"
}
// Admin arayüzü, User arayüzünden miras alır.
// Yani Admin, User'ın tüm özelliklerine sahiptir artı role özelliğine.

const hitesh: Admin = {
    dbId: 22, email: "h@h.com", userId: 2211,
    role: "admin",
    githubToken: "github",
    startTrail: () => {
        return "trail started"
    },
    getCoupon: (name: "hitesh10", off: 10) => {
        return 10
    }
}
// Bu nesne Admin tipine uygun şekilde tanımlanmış:

// Tüm User özellikleri var.
// role özelliği "admin" olarak atanmış.

hitesh.email = "h@hc.com"
// hitesh.dbId = 33

// email değiştirilebilir çünkü readonly değil.
// dbId değiştirilemez çünkü readonly olarak tanımlanmış. TypeScript hata verir.