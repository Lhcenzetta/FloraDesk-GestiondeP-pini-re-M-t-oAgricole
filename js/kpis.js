import { plants } from "./refreshstockage.js"

const Reference = document.querySelector("#Reference")
const quantity = document.querySelector("#quantity")
const chiffre = document.querySelector("#chiffre")
function referce(plants) {
    let reference = 0;
    plants.forEach(element => {
        if (element.quantity > 0) reference++
    });
    return reference
}
function calcul(plants) {
    return plants.reduce((acc, plt) => {
        return acc + plt.quantity 
    },0)
}

function chiffreAffaire(plants) {
    return plants.reduce((acc, plt) => {
        return acc + plt.quantity * plt.price 
    }, 0)
}

export function kps() {
    console.log(calcul(plants))
    quantity.textContent = calcul(plants)
    chiffre.textContent = chiffreAffaire(plants) + " DH"
    Reference.textContent = referce(plants) 
}