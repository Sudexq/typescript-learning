enum SeatChoice {
    AISLE = "aisle",
    MIDDLE = 3,
    WINDOW,
    FOURTH
}

const hcSeat = SeatChoice.AISLE

// Bu bir enum tanımıdır. Enum'lar, sabit değerleri gruplamak için kullanılır. Özellikle seçenekler arasında seçim yapılacak durumlarda çok kullanışlıdır.

// Detaylı açıklama:
// AISLE = "aisle"

// Bu enum elemanına "aisle" string değeri atanmış.
// MIDDLE = 3

// Bu enum elemanına 3 sayısal değeri atanmış.
// WINDOW

// Burada bir değer verilmemiş ama TypeScript otomatik olarak bir önceki değeri (3) baz alır ve WINDOW = 4 olur.
// FOURTH

// Aynı şekilde otomatik artış devam eder: FOURTH = 5

console.log(SeatChoice.AISLE)   // "aisle"
console.log(SeatChoice.MIDDLE)  // 3
console.log(SeatChoice.WINDOW)  // 4
console.log(SeatChoice.FOURTH)  // 5

// Enum’lar:

// Kodun okunabilirliğini artırır.
// Sabit değerleri gruplayarak hata riskini azaltır.
// Özellikle form seçimleri, durum tanımları, roller gibi yerlerde çok kullanışlıdır.
