export {fetchData, postData};

async function fetchData(url) {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });
  const data = await response.json();
  return data;
}

async function postData(data, url) {
  try {
    const response = await fetch(`${url}`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.status === 200) {
      const data = await response.json();
      console.log(`Recipe added: ${data}`);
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