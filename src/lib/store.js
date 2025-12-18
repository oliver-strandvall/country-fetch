export async function getProducts() {
    // include flags and region so we can render flags and filter by region
    const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,region")
    const data = await res.json()
    return data
}