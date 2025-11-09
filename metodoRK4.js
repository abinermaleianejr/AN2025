function metodoRK4(f, x0, y0, h, xFinal) {
    let x = x0;
    let y = y0;
    const resultados = [{x: x, y: y}];
    
    while (x < xFinal) {
        const k1 = h * f(x, y);
        const k2 = h * f(x + h/2, y + k1/2);
        const k3 = h * f(x + h/2, y + k2/2);
        const k4 = h * f(x + h, y + k3);
        
        y = y + (k1 + 2*k2 + 2*k3 + k4) / 6;
        x = x + h;
        
        resultados.push({x: x, y: y});
    }
    
    return resultados;
}

// Equação diferencial de teste
function edoExemplo(x, y) {
    return x - y + 2;
}

// Solução analítica para comparação
function solucaoAnalitica(x) {
    return x + 1 + Math.exp(-x);
}

// Execução do teste
const solucaoRK4 = metodoRK4(edoExemplo, 0, 2, 0.1, 1);

console.log("Solução RK4:");
solucaoRK4.forEach(ponto => {
    const erro = Math.abs(ponto.y - solucaoAnalitica(ponto.x));
    console.log(`x=${ponto.x.toFixed(1)}, y=${ponto.y.toFixed(6)}, erro=${erro.toFixed(6)}`);
});