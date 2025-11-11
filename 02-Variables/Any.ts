// DON't USE ANY

let hero;
//hero nun belirli bir türü yok bu yüzden sonradan değiştirilebilir ama bu karışıklığa yol açar

function getHero() {
    return false;
}

hero = getHero();

export { }

// Using any disables TypeScript's type checking.

// Instead, consider these alternatives:

// Use type annotations
// Create interfaces for complex objects
// Use type guards for runtime type checking
// Enable noImplicitAny in your tsconfig.json
