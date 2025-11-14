// ============================================
// BLOQUE 1 – EJERCICIOS INDIVIDUALES
// ============================================

console.log("===== BLOQUE 1 =====");

// 1. Serie Fibonacci
let n = 8;
let a = 0, b = 1;
console.log("Fibonacci:");
console.log(a);
console.log(b);
for (let i = 3; i <= n; i++) {
    let c = a + b;
    console.log(c);
    a = b;
    b = c;
}

// 2. Divisores de un número
console.log("\nDivisores de 12:");
let num = 12;
for (let i = 1; i <= num; i++) {
    if (num % i === 0) console.log(i);
}

// 3. Suma de divisores
console.log("\nSuma de divisores de 12:");
let suma = 0;
for (let i = 1; i <= num; i++) {
    if (num % i === 0) suma += i;
}
console.log(suma);

// 4. Número perfecto
console.log("\nVerificar si 6 es perfecto:");
let n4 = 6;
let suma4 = 0;
for (let i = 1; i < n4; i++) {
    if (n4 % i === 0) suma4 += i;
}
console.log(suma4 === n4 ? "6 es perfecto" : "6 no es perfecto");

// 5. Número primo
console.log("\nVerificar si 11 es primo:");
let n5 = 11;
let primo = true;
for (let i = 2; i < n5; i++) {
    if (n5 % i === 0) primo = false;
}
console.log(primo ? "11 es primo" : "11 no es primo");

// 6. Invertir un número
console.log("\nInvertir 1234:");
let n6 = 1234;
let invertido = 0;
let temp = n6;
while (temp > 0) {
    let dig = temp % 10;
    invertido = invertido * 10 + dig;
    temp = Math.floor(temp / 10);
}
console.log(invertido);

// 7. Contar dígitos
console.log("\nContar dígitos de 9876:");
let n7 = 9876;
let cont = 0;
let aux = n7;
while (aux > 0) {
    aux = Math.floor(aux / 10);
    cont++;
}
console.log(cont);

// 8. Factorial
console.log("\nFactorial de 5:");
let n8 = 5;
let fact = 1;
for (let i = 1; i <= n8; i++) fact *= i;
console.log(fact);

// 9. Sumas sucesivas
console.log("\nSumas sucesivas: 3 repetido 4 veces");
let numero = 3;
let veces = 4;
let resultado = 0;
for (let i = 1; i <= veces; i++) resultado += numero;
console.log(resultado);

// 10. Restas sucesivas
console.log("\nRestas sucesivas: 15 restando 4");
let numeroR = 15;
let resta = 4;
while (numeroR > 0) numeroR -= resta;
console.log("Resultado final:", numeroR);


// ============================================
// BLOQUE 2 – LISTAS
// ============================================

console.log("\n===== BLOQUE 2 =====");

// 1. Fibonacci en lista
let listaFib = [5, 8, 10];
console.log("\nFibonacci en lista:");
for (let n of listaFib) {
    let a = 0, b = 1;
    console.log(`Fibonacci (${n}):`);
    console.log(a);
    console.log(b);
    for (let i = 3; i <= n; i++) {
        let c = a + b;
        console.log(c);
        a = b;
        b = c;
    }
    console.log("-----------");
}

// 2. Divisores de varios números
console.log("\nDivisores en lista:");
let numsDiv = [6, 10, 15];
for (let n of numsDiv) {
    console.log(`Divisores de ${n}:`);
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) console.log(i);
    }
}

// 3. Suma de divisores en lista
console.log("\nSuma de divisores en lista:");
let listaSuma = [6, 12, 28];
for (let n of listaSuma) {
    let suma = 0;
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) suma += i;
    }
    console.log(`${n} → ${suma}`);
}

// 4. Números perfectos
console.log("\nNúmeros perfectos en lista:");
let listaPerfectos = [6, 10, 28, 30];
for (let n of listaPerfectos) {
    let suma = 0;
    for (let i = 1; i < n; i++) {
        if (n % i === 0) suma += i;
    }
    if (suma === n) console.log(n, "es perfecto");
}

// 5. Números primos en lista
console.log("\nNúmeros primos en lista:");
let listaPrimos = [5, 6, 7, 8, 11];
for (let n of listaPrimos) {
    let primo = true;
    for (let i = 2; i < n; i++) {
        if (n % i === 0) primo = false;
    }
    if (primo) console.log(n, "es primo");
}

// 6. Invertir varios números
console.log("\nInvertir números en lista:");
let listaInvertir = [123, 456, 780];
for (let n of listaInvertir) {
    let aux = n;
    let inv = 0;
    while (aux > 0) {
        let dig = aux % 10;
        inv = inv * 10 + dig;
        aux = Math.floor(aux / 10);
    }
    console.log(n, "→", inv);
}

// 7. Contar dígitos en lista
console.log("\nContar dígitos en lista:");
let listaDigitos = [45, 678, 12345];
for (let n of listaDigitos) {
    let aux = n;
    let cont = 0;
    while (aux > 0) {
        aux = Math.floor(aux / 10);
        cont++;
    }
    console.log(n, "→", cont);
}

// 8. Factoriales en lista
console.log("\nFactoriales en lista:");
let listaFact = [3, 4, 5];
for (let n of listaFact) {
    let fact = 1;
    for (let i = 1; i <= n; i++) fact *= i;
    console.log(`${n}! = ${fact}`);
}

// 9. Sumas sucesivas en lista
console.log("\nSumas sucesivas en lista:");
let numsSuma = [2, 3, 4];
let rep = 4;
for (let n of numsSuma) {
    let total = 0;
    for (let i = 1; i <= rep; i++) total += n;
    console.log(`${n} × ${rep} = ${total}`);
}

// 10. Restas sucesivas en lista
console.log("\nRestas sucesivas en lista:");
let numsResta = [15, 22, 30];
let valor = 4;
for (let n of numsResta) {
    let aux = n;
    while (aux > valor) {
        aux -= valor;
    }
    console.log(`${n} → ${aux}`);
}
