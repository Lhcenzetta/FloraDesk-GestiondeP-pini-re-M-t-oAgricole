export const key = "Plants-data"
export const plants = JSON.parse(localStorage.getItem(key) || "[]")
export function refresh(plants) {
    localStorage.setItem(key, JSON.stringify(plants));
}

export function charger(key) {
    return JSON.parse(localStorage.getItem(key) || "[]")
}

export function Injectstorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}