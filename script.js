const data = require('./dados.json')

// História 1

console.log('O número total de repasses é de: ' + data.length)

// História 2

//a) número de repasses com sucesso

const repassesSucesso = data.filter(item => item.status === 'sucesso')
console.log('Número de repasses bem-sucedidos: ' + repassesSucesso)

