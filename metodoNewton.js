function metodoNewton(f, df, x0, tolerancia, maxIteracoes) {
    let x = x0;
    let iteracao = 0;
    let erro = tolerancia + 1;
    
    while (erro > tolerancia && iteracao < maxIteracoes) {
        const xNovo = x - f(x) / df(x);
        erro = Math.abs(xNovo - x);
        x = xNovo;
        iteracao++;
    }
    
    return {
        raiz: x,
        iteracoes: iteracao,
        erro: erro
    };
}

// Derivadas das funções de teste
function df1(x) { return 3*x**2 - 2; }
function df2(x) { return -Math.exp(-x) - 1; }

// Execução dos testes
const resultadoNewton1 = metodoNewton(f1, df1, 2.5, 1e-6, 100);
const resultadoNewton2 = metodoNewton(f2, df2, 0.5, 1e-6, 100);

console.log("Newton - f1:", resultadoNewton1);
console.log("Newton - f2:", resultadoNewton2);