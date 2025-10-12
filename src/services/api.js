export async function fetchTableData() {
  try {
    const res = await fetch(
      'https://cors-anywhere.herokuapp.com/https://backend.jotish.in/backend_dev/gettabledata.php',
      {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username: 'test', password: '123456' }),
      }
    );

    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    const json = await res.json();

    if (Array.isArray(json)) return json;
    if (json && Array.isArray(json.data)) return json.data;
    if (json && Array.isArray(json.records)) return json.records;

    const arr = Object.values(json).find(v => Array.isArray(v));
    return Array.isArray(arr) ? arr : [];
  } catch (err) {
    console.error('Error fetching data:', err);
    return [];
  }
}