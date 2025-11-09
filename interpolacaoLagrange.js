function interpolacaoLagrange(x, y, xi) {
    let n = x.length;
    let resultado = 0;
    
    for (let i = 0; i < n; i++) {
        let termo = y[i];
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                termo *= (xi - x[j]) / (x[i] - x[j]);
            }
        }
        resultado += termo;
    }
    return resultado;
}

// Dados de teste para interpolação
const pontosX = [0, 1, 2, 3, 4];
const pontosY = [1, 2.5, 3.5, 4.8, 6.2];
const pontoInterpolacao = 1.5;

// Execução do teste
const resultadoLagrange = interpolacaoLagrange(pontosX, pontosY, pontoInterpolacao);
console.log("Interpolação de Lagrange em x =", pontoInterpolacao, ":", resultadoLagrange);