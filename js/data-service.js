export async function fetchData (url) {
    try {
        const response = await fetch(url);
        if (response.ok) {
            return response.json();
        }
    } catch (error) {
        console.error("Error fetching Json data");
        return null;
    }
}