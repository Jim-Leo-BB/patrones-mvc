// model.js
const API_URL = 'https://jsonplaceholder.typicode.com/users';

export async function fetchUsers() {
  try {
    const resp = await fetch(API_URL, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (err) {
    throw err;
  }
}
