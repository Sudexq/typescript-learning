function addTwo(num: number) {
    return num + 2;
}

function getUpper(val: string) {
    return val.toUpperCase();
}

function signUpUser(name: string, email: string, isPaid: boolean) { }

let loginUser = (name: string, email: string, isPaid: boolean = false) => { }

addTwo(5);
//addTwo("5")  --> olmaz 

getUpper("sude");
// getUpper(4)  --> olmaz

signUpUser("Sude", "Sude@gma.com", false);
//signUpUser(5, 5, 5) --> olmaz

loginUser("sude", "Sude@gma.com")
//normalde 3 argüman bekler ama 3. ye değer verdiğimiz için gerek duymuyoruz

export { }