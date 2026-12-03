export function generateWeatherAdvice(data) {
    const temperature = data.temperature
    const wind = data.wind
    const precipitation = data.precipitation
    const rainProbability = data.rainProbability
    if (temperature >= 35) {
        return "Forte chaleur : surveiller l'hydratation des plantes et éviter l'arrosage aux heures les plus chaudes."
    }
    if (rainProbability >= 60) {
        return "Risque de pluie élevé : réduire ou reporter l'arrosage extérieur."
    }

    if (wind >= 30) {
        return "Vent fort : protéger les plantes fragiles et vérifier les installations."
    }
    if (temperature <= 5) {
        return "Température basse : protéger les plantes sensibles contre le froid."
    }
    if (precipitation > 0) {
        return "Des précipitations sont en cours : surveiller l'humidité du sol avant d'arroser."
    }
    return "Conditions météo favorables : continuer l'entretien habituel et surveiller les plantes."
}