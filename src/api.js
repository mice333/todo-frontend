const BASE_URL = "https://dummyjson.com/todos?limit=5";

export async function fetchAllTodos() {
  const response = await fetch(BASE_URL);
  const data = await response.json();
  return data;
}
