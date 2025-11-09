function eliminacaoGauss(A, b) {
    let n = A.length;
    
    // Fase de eliminação
    for (let i = 0; i < n; i++) {
        // Pivotagem parcial
        let maxLinha = i;
        for (let j = i + 1; j < n; j++) {
            if (Math.abs(A[j][i]) > Math.abs(A[maxLinha][i])) {
                maxLinha = j;
            }
        }
        [A[i], A[maxLinha]] = [A[maxLinha], A[i]];
        [b[i], b[maxLinha]] = [b[maxLinha], b[i]];
        
        // Eliminação
        for (let j = i + 1; j < n; j++) {
            const fator = A[j][i] / A[i][i];
            for (let k = i; k < n; k++) {
                A[j][k] -= fator * A[i][k];
            }
            b[j] -= fator * b[i];
        }
    }
    
    // Substituição retroativa
    let x = new Array(n);
    for (let i = n - 1; i >= 0; i--) {
        x[i] = b[i];
        for (let j = i + 1; j < n; j++) {
            x[i] -= A[i][j] * x[j];
        }
        x[i] /= A[i][i];
    }
    return x;
}

// Dados de teste para sistema linear
const matrizA = [
    [4, 1, 1],
    [1, 3, 2],
    [2, 1, 5]
];
const vetorB = [7, 4, 1];

// Execução do teste
const solucaoGauss = eliminacaoGauss(matrizA, vetorB);
console.log("Solução do sistema (Gauss):", solucaoGauss);