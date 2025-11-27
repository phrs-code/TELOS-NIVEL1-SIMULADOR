const data = require('./dados.json')

// História 1

console.log('O número total de repasses é de: ' + data.length)

console.log('-------------------------------')
// História 2

//1.a) número de repasses com sucesso

const repassesSucesso = data.filter(item => item.status === 'sucesso').length
console.log('Número de repasses bem-sucedidos: ' + repassesSucesso)
console.log('-------------------------------')
//1.b) número de repasses com sucesso por órgão

const repassesSucessoPorOrgao = data
        .filter(item => item.status === 'sucesso')
        .reduce((accumulator, item) =>{
            accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
            return accumulator
        }, {})
console.log('Número de repasses bem-sucedidos por órgão:')
console.log(repassesSucessoPorOrgao)
console.log('-------------------------------')
//1.c) valor total de repasses bem-sucedidos

const valorRepassesSucesso = data
       .filter(item => item.status === 'sucesso').reduce((accumulator, item) => accumulator + item.valor, 0)

console.log('Valor total de repasses bem-sucedidos: R$' + valorRepassesSucesso)
console.log('-------------------------------')

//1.d) valor total de repasses bem-sucedidos por órgão

const valorPorgao = data
       .filter(item => item.status === 'sucesso')
       .reduce((accumulator, item) => {
            accumulator[item.orgao] = (accumulator[item.orgao] || 0) + Number(item.valor || 0)
            return accumulator
       }, {})

Object.entries(valorPorgao).forEach(([orgao, total]) =>{
    console.log(`${orgao}: R$ ${total}`)
})
console.log('-------------------------------')

//2.a) total de repasses com falha

const repassesFalha = data.filter(item => item.status === 'falha').length
console.log('O número de repasses com falha: ' + repassesFalha)
console.log('-------------------------------')

//2.b) total de repasses com falha por órgão

const repassesFalhaPorOrgao = data
        .filter(item => item.status === 'falha')
        .reduce((accumulator, item) => {
            accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
            return accumulator
        }, {})

console.log('Número de repasses que falharam por órgão:')
console.log(repassesFalhaPorOrgao)
console.log('-------------------------------')
//2.c) quantidade total de repasses por motivo

const repassesFalhaPorMotivo = data
        .filter(item => item.status === 'falha')
        .reduce((accumulator, item) =>{
            accumulator[item.motivo] = (accumulator[item.motivo] || 0) + 1
            return accumulator
        }, {})

console.log('Número de repasses que falharam por motivo:')
console.log(repassesFalhaPorMotivo)
console.log('-------------------------------')
//2.d) valor total de repasses falhos

const valorRepassesFalhas = data
       .filter(item => item.status === 'falha').reduce((accumulator, item) => accumulator + item.valor, 0)

console.log('Valor total de repasses por falha: ' + valorRepassesFalhas)
console.log('-------------------------------')
//2.e) valor total de repasses falhos por motivo
console.log('Valor de repasses por motivo: ')
const ValorFalhaPmotivo = data
        .filter(item => item.status === 'falha')
        .reduce((accumulator, item) => { accumulator[item.motivo] = (accumulator[item.motivo] || 0) + Number(item.valor || 0)
            return accumulator
        },{})

Object.entries(ValorFalhaPmotivo).forEach(([motivo, valor]) => {
    console.log(`${motivo}: R$ ${valor}`)
})
console.log('-------------------------------')
// História 3
// preparação
const repassesOrdem = [...data].sort((a, b) => a.valor - b.valor)
const maiorRepasse = repassesOrdem[repassesOrdem.length - 1]
const menorRepasse = repassesOrdem[0]

const menorValor = repassesOrdem[0].valor
const maiorValor = repassesOrdem[repassesOrdem.length -1].valor

const menoresRepasses = data.filter(item => item.valor === menorValor)
const maioresRepasses = data.filter(item => item.valor === maiorValor)

//3.a) Repasse com maior valor

console.log('Maior repasse:')
maioresRepasses.sort((a,b) => b-a)
maioresRepasses.forEach(item => {
    console.log(`${item.orgao} / Data: ${item.data} / Valor: ${item.valor} / Status: ${item.status}`)
})
console.log('-------------------------------')
//3.b) Repasse com menor valor

console.log('Menor valor:')
menoresRepasses.forEach(item => {
    console.log(`${item.orgao} / Data: ${item.data} / Valor: ${item.valor} / Status: ${item.status}`)
})
console.log('-------------------------------')
//3.c) Dia com mais repasses

const diasComRepasse = {}
data.forEach(item => {
    diasComRepasse[item.data] =(diasComRepasse[item.data] || 0) + 1
})

const diaComMaisRepasses = Object.keys(diasComRepasse).reduce((accumulator, item) => diasComRepasse[accumulator] > diasComRepasse[item] ? accumulator : item)
console.log(`dia com mais repasse: ${diaComMaisRepasses}: ${diasComRepasse[diaComMaisRepasses]} repasses`)
console.log('-------------------------------')
//3.d) Órgão com mais repasses

const repassesPorgao = data.reduce((accumulator, item) => {
    accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
    return accumulator
}, {})

const orgaoComMaisRepasse = Object.keys(repassesPorgao).reduce((accumulator, item) =>
    repassesPorgao[accumulator] > repassesPorgao[item] ? accumulator : item
)

console.log(`Órgão com mais repasse: ${orgaoComMaisRepasse}: ${repassesPorgao[orgaoComMaisRepasse]} repasses`)
console.log('-------------------------------')
//3.e) Órgão com mais repasses com sucesso

const repassesSucessoPorgao = data
    .filter(item => item.status === 'sucesso').reduce((accumulator, item) => {
        accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
        return accumulator
    }, {})

const orgaoCMaisRepassesSucesso = Object.keys(repassesSucessoPorgao).reduce((accumulator, item) =>
    repassesSucessoPorgao[accumulator] > repassesSucessoPorgao[item] ? accumulator : item
)

console.log(`Órgão com mais repasses com sucesso: ${orgaoCMaisRepassesSucesso}: ${repassesSucessoPorgao[orgaoCMaisRepassesSucesso]} repasses`)
console.log('-------------------------------')
//3.f) Órgão com mais repasses com falha

const repassesFalhaPorgao = data
    .filter(item => item.status === 'falha').reduce((accumulator, item) => {
        accumulator[item.orgao] = (accumulator[item.orgao] || 0) + 1
        return accumulator
    }, {})

const orgaoCMaisRepassesFalha = Object.keys(repassesFalhaPorgao).reduce((accumulator, item) =>
    repassesFalhaPorgao[accumulator] > repassesFalhaPorgao[item] ? accumulator : item
)

console.log(`Órgão com mais repasses com falha: ${orgaoCMaisRepassesFalha}: ${repassesFalhaPorgao[orgaoCMaisRepassesFalha]} repasses`)
console.log('-------------------------------')
//3.g) Motivo com mais repasses falhos

const motivosFalha = {}
data.filter(item => item.status === 'falha' && item.motivo).forEach(item => {
    motivosFalha[item.motivo] = (motivosFalha[item.motivo] || 0) + 1
})

const motivoComMaisFalhas = Object.keys(motivosFalha).reduce((accumulator, item) =>
    motivosFalha[accumulator] > motivosFalha[item] ? accumulator : item
)

console.log(`Maior motivo de falhas de repasse: ${motivoComMaisFalhas}: ${motivosFalha[motivoComMaisFalhas]} repasses`)
console.log('-------------------------------')
// História 4

const orgaoSeparado = 'Polícia Militar'
console.log('Órgão selecionado para análise: ' + orgaoSeparado)

const orgaoSelecionado = data.filter(item => item.orgao === orgaoSeparado)
if(orgaoSelecionado.length > 0){
    orgaoSelecionado.forEach( item => {
        console.log(`Órgão: ${item.orgao} // Data: ${item.data} // Status: ${item.status} // Motivo: ${item.motivo || 'N/A'} // Valor: R$ ${item.valor}`)
    })
}else{
    console.log('ERRO! Nenhuma transação encontrada para o órgão: ' + orgaoSeparado)
}    
console.log('-------------------------------')
// História 5

const motivosInvalidos = 
[
    "nao informado",
    "n/a",
    "indisponivel",
    "sem motivo"
]

const invalidas = data.filter(item => {
    const erro = item.status === 'falha'

    const motivoIsolado = String(item.motivo || "").toLowerCase().trim()

    const motivoInvalido = motivoIsolado === "" ||motivosInvalidos.includes(motivoIsolado)
    return erro && motivoInvalido
})

console.log('Dados inválidos encontrados: ' + invalidas.length)
console.log('-------------------------------')

if (invalidas.length > 0){
    console.log('Foram encontradas falhas sem motivo declarado:')
    invalidas.forEach(item => {
        console.log(`Órgão: ${item.orgao} // Data: ${item.data} // Valor: R$ ${item.valor}`)
    })
}else{
    console.log('Não foram encontradas nenhuma falha sem motivo.')
}
console.log('-------------------------------')

// História 6

const RepassesInvalidos = data.filter(item => {
     return item.status === 'falha' && (!item.motivo || item.motivo.trim() === "")
})

const infosValidas = data.filter(item => {
    return !(item.status === 'falha' && (!item.motivo || item.motivo.trim() === ""))
})

console.log('repasses inválidos que removidos: ' + RepassesInvalidos.length)
console.log('Repasses válidos: ' + infosValidas.length)

const validoSucesso = infosValidas.filter(item => item.status === 'sucesso').length
const validoFalha = infosValidas.filter(item => item.status === 'falha').length

console.log('-------------------------------')
console.log('Repasses válidos e bem-sucedidos: ' + validoSucesso)
console.log('Repasses válidos que falharam: ' + validoFalha)
console.log('Número total de repasses com dados válidos: ' + infosValidas.length)