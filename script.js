function carregar(){
    fetch('dados.json')
    .then(response => response.json())
    .then(imprimir => {
        document.getElementById('destino').innerText =
        'Nome:' + imprimir.nome + '|' + imprimir.idade + '|' + imprimir.cidade + '|'
    })
}