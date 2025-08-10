function alturaMaxima(alturas) {
    let saltoMax = 0;
    for (let i = 0; i < alturas.length - 1; i++) { 
        saltoMax = Math.max(saltoMax, Math.abs(alturas[i+1] - alturas[i])); 
        //math max ayuda a escoger el numero mas grande (que es el que necesitamos)
        //math abs convierte positivo  anegativo
    }
    return saltoMax;
}

console.log(alturaMaxima([2, 5, 4, 6, 8])); // 3
console.log(alturaMaxima([1, 3, 7, 10]));   // 4