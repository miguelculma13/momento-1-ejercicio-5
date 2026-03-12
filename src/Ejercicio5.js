
let gladiador1 = prompt("Nombre del Gladiador 1:");
let hp1 = Number(prompt(`Puntos de Vida (HP) de ${gladiador1}:`));

let gladiador2 = prompt("Nombre del Gladiador 2:");
let hp2 = Number(prompt(`Puntos de Vida (HP) de ${gladiador2}:`));

let turno = 1;
let totalTurnos = 0;


while (hp1 > 0 && hp2 > 0) {
    totalTurnos++;

    
    let atacante, defensor, hpDefensor, hpAtacante;
    if (turno % 2 !== 0) {
        atacante = gladiador1;
        defensor = gladiador2;
        hpDefensor = hp2;
        hpAtacante = hp1;
    } else {
        atacante = gladiador2;
        defensor = gladiador1;
        hpDefensor = hp1;
        hpAtacante = hp2;
    }

    let golpe;
    while (true) {
        golpe = Number(prompt(`${atacante}, ingrese la fuerza del golpe (1-20):`));
        if (!isNaN(golpe) && golpe >= 1 && golpe <= 20) break;
        alert("Número inválido. Debe ser entre 1 y 20.");
    }


    let narrativa = "";
    if (golpe === 1) {
       
        hpAtacante -= 5;
        narrativa = `${atacante} falla críticamente y pierde 5 puntos de vida por torpeza.`;
    } else if (golpe === 20) {
      
        hpDefensor -= 40;
        narrativa = `${atacante} realiza un GOLPE CRÍTICO! ${defensor} pierde 40 puntos de vida.`;
    } else {
     
        hpDefensor -= golpe;
        narrativa = `${atacante} ataca con fuerza ${golpe}. ${defensor} le quedan ${hpDefensor > 0 ? hpDefensor : 0} puntos de vida.`;
    }

    if (turno % 2 !== 0) {
        hp1 = hpAtacante;
        hp2 = hpDefensor;
    } else {
        hp2 = hpAtacante;
        hp1 = hpDefensor;
    }

    console.log(`Turno ${totalTurnos}: ${narrativa}`);

    turno++;
}


let ganador = hp1 > 0 ? gladiador1 : gladiador2;
console.log(`\n¡El combate ha terminado!`);
console.log(`El gran campeón es ${ganador}.`);
console.log(`El combate duró ${totalTurnos} turnos.`);