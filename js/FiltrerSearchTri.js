export function FilterSearchTri(data, searchword, selectedcategory, sort) {

    let result = data.filter(plant => {
        return selectedcategory === "" || plant.category === selectedcategory;
    });

    result = result.filter(plant => {
        return plant.name.toLowerCase().includes(searchword.toLowerCase()) || plant.scientificName.toLowerCase().includes(searchword.toLowerCase());
    });

    switch (sort) {
        case "asc":
            result.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case "desc":
            result.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case "quantity-croi":
            result.sort((a, b) => a.quantity - b.quantity);
            break;
        case "quantity-dcroi":
            result.sort((a, b) => b.quantity - a.quantity);
            break;
        case "price-cr":
            result.sort((a, b) => a.price - b.price);
            break;
        case "price-dec":
            result.sort((a, b) => b.price - a.price);
            break;
    }
    return result;
}