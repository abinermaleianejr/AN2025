function derivadaTresPontos(f, x, h) {
    return (-3*f(x) + 4*f(x + h) - f(x + 2*h)) / (2*h);
}

// Integração Numérica - Regra de Simpson
function regraSimpson(f, a, b, n) {
    if (n % 2 !== 0) throw new Error("n deve ser par");
    
    const h = (b - a) / n;
    let soma = f(a) + f(b);
    
    for (let i = 1; i < n; i++) {
        const x = a + i * h;
        if (i % 2 === 0) {
            soma += 2 * f(x);
        } else {
            soma += 4 * f(x);
        }
    }
    
    return (h / 3) * soma;
}

// Função de teste
function funcaoTeste(x) {
    return Math.sin(x) + Math.cos(2*x);
}

// Execução dos testes
const derivada = derivadaTresPontos(funcaoTeste, 1.5, 0.001);
const integral = regraSimpson(funcaoTeste, 0, Math.PI, 100);

console.log("Derivada em x=1.5:", derivada);
console.log("Integral no intervalo [0, pi]:", integral);