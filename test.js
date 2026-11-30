async function name() {
    const response = await fetch("https://6af4a53655a1de7dcf04573c.mockapi.io/api/v1/candidats")
    console.log(await response.json())
}
name()