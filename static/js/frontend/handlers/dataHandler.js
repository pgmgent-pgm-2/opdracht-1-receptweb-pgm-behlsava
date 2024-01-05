export {fetchData, getDataByQuery, postData};
import { API_URL } from "../main.js";

const data = await fetchData(API_URL);

async function fetchData(url) {
  const response = await fetch(url, {
    method: "GET",
    // headers: {
    //   "Content-Type": "application/json",
    // },
  });
  const data = await response.json();
  return data;
}

async function getDataByQuery(url, query, limit) {
  try {
    const response = await fetch(`${url}/?query=${query}&limit=${limit}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      const data = await response.json();
      renderData(this.$recipeList, data);
    } else {
      throw new Error(`
        Something went wrong.
        Errorcode: ${response.status}
        `);
    }
  } catch (error) {
    console.error(error.message);
  }
}

async function postData(recipe, url) {
  try {
    const response = await fetch(`${url}`, {
      method: "POST",
      body: JSON.stringify(recipe),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.status === 200) {
      const data = await response.json();
      alert(`Recipe added: ${data}`);
      // code om te schrijven naar recipes.json
    } else {
      throw new Error(`
        Something went wrong.
        Errorcode: ${response.status}
        `);
    }
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log(data);
  }
}