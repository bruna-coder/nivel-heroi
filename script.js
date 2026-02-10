let nomeHeroi = "Guerreiro";
let nivelHeroi = "Ferro";
let xp = 0;

while (xp <= 10000) {
    xp += 750;
    console.log("Você ganhou 750 pontos de XP por concluir essa missão!");

    if (xp < 1000) {
        nivelHeroi = "Ferro";
    } else if (xp < 2000) {
        nivelHeroi = "Bronze";
    } else if (xp < 5000) {
        nivelHeroi = "Prata";
    } else if (xp < 7000) {
        nivelHeroi = "Ouro";
    } else if (xp < 8000) {
        nivelHeroi = "Platina";
    } else if (xp < 9000) {
        nivelHeroi = "Ascendente";
    } else if (xp < 10000) {
        nivelHeroi = "Imortal";
    } else {
        nivelHeroi = "Radiante";
    }
    console.log(`${nomeHeroi} está no nível ${nivelHeroi}. Continue sua jornada para subir de nível.`);
}

console.log(`Fim da jornada! ${nomeHeroi} alcançou o nível ${nivelHeroi} com ${xp} XP.`);
