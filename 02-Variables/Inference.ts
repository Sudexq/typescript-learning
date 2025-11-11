//variable ın türünü belirtmeden anlaması kendisi
//TypeScript can automatically determine (infer) the type of a variable based on its initial value

// TypeScript infers 'string'
let username = "alice";

// TypeScript infers 'number'
let score = 100;

// TypeScript infers 'boolean[]'
let flags = [true, false, true];

// TypeScript infers return type as 'number'
function add(a: number, b: number) {
    return a + b;
}
