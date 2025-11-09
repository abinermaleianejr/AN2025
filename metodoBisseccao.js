function metodoBisseccao(f, a, b, tolerancia, maxIteracoes) {
    if (f(a) * f(b) >= 0) {
        throw new Error("A função deve ter sinais opostos em a e b");
    }
    
    let iteracao = 0;
    let c = a;
    
    while ((b - a) / 2 > tolerancia && iteracao < maxIteracoes) {
        c = (a + b) / 2;
        
        if (f(c) === 0) {
            break;
        } else if (f(c) * f(a) < 0) {
            b = c;
        } else {
            a = c;
        }
        iteracao++;
    }
    
    return {
        raiz: c,
        iteracoes: iteracao,
        erro: (b - a) / 2
    };
}

// Funções de teste para raízes
function f1(x) { return x**3 - 2*x - 5; }
function f2(x) { return Math.exp(-x) - x; }

// Execução dos testes
const resultadoBisseccao1 = metodoBisseccao(f1, 2, 3, 1e-6, 100);
const resultadoBisseccao2 = metodoBisseccao(f2, 0, 1, 1e-6, 100);

console.log("Bissecção - f1:", resultadoBisseccao1);
console.log("Bissecção - f2:", resultadoBisseccao2);