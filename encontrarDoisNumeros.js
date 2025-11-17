const carteira2 = [5, 25, 50, 100, 200]
const carteira3 = [1, 2, 3, 147, 148, 149]
const carteira4 = [75]
const carteira5 = [150]
const carteira6 = []

// n1 + n2 = valorBuscado
// arrayDeNumeros[i] = n2
// n1 ??? = complemento

function encontrarDoisNumeros(arrayDeNumeros, valorBuscado) {
  const numerosQueJaPassaram = new Set()

  for (let i = 0; i < arrayDeNumeros.length; i++) {
    const complemento = valorBuscado - arrayDeNumeros[i]

    if (numerosQueJaPassaram.has(complemento)) {
      return {
        Encontrado: Boolean(complemento + arrayDeNumeros[i]),
        'Valor Buscado': valorBuscado,
        'Indice do Primeiro Valor': arrayDeNumeros.indexOf(complemento),
        'Indice do Segundo Valor': arrayDeNumeros.indexOf(arrayDeNumeros[i]),
      }
    }

    numerosQueJaPassaram.add(arrayDeNumeros[i])
  }

  return false
}

console.log(encontrarDoisNumeros(carteira1, 150))
console.log(encontrarDoisNumeros(carteira2, 150))
console.log(encontrarDoisNumeros(carteira3, 150))
console.log(encontrarDoisNumeros(carteira4, 150))
console.log(encontrarDoisNumeros(carteira5, 150))
console.log(encontrarDoisNumeros(carteira6, 150))
