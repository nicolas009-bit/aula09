//meus Pokemon

// 6 pokemon em um time(time perfeitos)

//
// let pokemon1 = "groudon"
// let pokemon2 = "ceruledge"
// let pokemon3 = "rayquaza"
// let pokemon4 = "gengar"
// let pokemon5 = "greninja"
// let pokemon6 = "garchomp"



// let tipoPokemon1 = "terrestre"
// let tipoPokemon2 = "fogo"
// let tipoPokemon3 = "dragao"
// let tipoPokemon4 = "fantasma"
// let tipoPokemon5 = "agua"
// let tipoPokemon6 = "dragao"


let pokemon1 = {
//chave(como vou nomear essa propriedade): valor
    nome: "Groudon",
    tipo: "terrestre",
    habilidade: " Seca",
    ataque: 150,
    defesa: 140,
}
let pokemon2 = {
//chave(como vou nomear essa propriedade): valor
    nome: "ceruledge",
    tipo: "fogo",
    habilidade: "Flash Fire",
    ataque: 125,
    defesa: 80,
    apresentacao: function () {
        //comando this -> ele é uma referencia a ele mesmo
        return `Dados Pokemon \nNome: ${this.nome} \nTipo: ${this.tipo} \nHabilidade ${this.habilidade} `
    }
}


//pokemon 1 
// console.log(pokemon1.nome);
// console.log(pokemon1.tipo);
// console.log(pokemon1.habilidade);
// console.log(pokemon1.ataque);
// console.log(pokemon1.defesa);

// //pokemon 2
// console.log(pokemon2.nome);
// console.log(pokemon2.tipo);
// console.log(pokemon2.habilidade);
// console.log(pokemon2.ataque);
// console.log(pokemon2.defesa);

// console.log(pokemon2.apresentacao());




































let carroFavorito = {
    nome: "Mclaren P1",
    cavalos: "916cv",
    motor: "V8 Biturbo + motor elétrico",
    zeroaCem: "2.8 segundos",
    velocidadeMax: "350km/h(limitada eletronicamente)",
    apresentacao: function(){
        return `A ${this.nome} tem ${this.cavalos} e tem os motores ${this.motor} faz um 0 a 100 km/h em ${this.zeroaCem} e sua velocidade maxima é ${this.velocidadeMax}`
    }

    
}

// console.log(carroFavorito.apresentacao());


