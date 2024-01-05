const fsp = require("fs/promises");
const path = require("path");
const recipeFilePath = path.join("static", "data", "recipes.json");
const { v4: generateUUID } = require("uuid");

async function getIDFromRequestParameter(request, response) {
  return { id } = await request.params;
}

async function parseDataFromJSONFile(request, response) {
  try {
    const data = await fsp.readFile(recipeFilePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function writeParsedDataToJSONFile(data, path, request, response) {
  try {
    await fsp.writeFile(path, JSON.stringify(data, null, 2));
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function retrieveDataFromJSONFile(request, response) {
  try {
    const parsedData = await parseDataFromJSONFile(request, response);
    return response.json(parsedData);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function retrieveObjectFromJSONFileByID(request, response) {
  try {
    const matchingItem = await findObjectInJSONFile(request, response);

    if (matchingItem) {
      return response.json(matchingItem);
    } else {
      throw new Error('No item was found.');
    }
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function findObjectInJSONFile(request, response) {
  const parsedData = await parseDataFromJSONFile();
  const {id} = await getIDFromRequestParameter(request, response);
  return parsedData.find(item => item.id === id);
}

async function findObjectIndexInJSONFile(request, response) {
  const parsedData = await parseDataFromJSONFile();
  const {id} = await getIDFromRequestParameter(request, response);
  return parsedData.findIndex(item => item.id === id);
}

async function addObjectToJSONFile(request, response) {
  try {
    const parsedData = await parseDataFromJSONFile();
    const matchingItem = await findObjectInJSONFile(request, response);
    if (!matchingItem) {
      parsedData.push({
        id: generateUUID(),
        ...request.body,
      });
    } else {
      throw new Error("Could not add item to database.");
    }

    writeParsedDataToJSONFile(parsedData, recipeFilePath, request, response);
    response.send(`New recipe added: ${request.body.title}`);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function editObjectInJSONFile(request, response) {
  try {
    const parsedData = await parseDataFromJSONFile();
    let matchingIndex = await findObjectIndexInJSONFile(request, response);
    let matchingItem = await findObjectInJSONFile(request, response);

    switch (request.method) {
      case "PUT":
        if (matchingIndex === -1) {
          parsedData.push({
            id: generateUUID(),
            ...request.body,
          });
          response.send(`Added new recipe: ${request.body.title}`);
        } else {
          parsedData.splice(matchingIndex, 1, {
            id: getIDFromRequestParameter(request, response),
            ...request.body,
          });
          response.send(`Updated recipe: ${request.body.title}`);
        }
        break;
      case "PATCH":
        if (matchingIndex === -1) {
          throw new Error('Could not find recipe.');
        } else {
          parsedData.splice(matchingIndex, 1, {
            id: matchingItem.id,
            ...request.body,
          });
          response.send(`Updated recipe: ${request.body.title}`);
        }
        break;
    }

    writeParsedDataToJSONFile(parsedData, recipeFilePath, request, response);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function removeObjectInJSONFile(request, response) {
  try {
    const parsedData = await parseDataFromJSONFile();
    let matchingIndex = await findObjectIndexInJSONFile(request, response);

    if (matchingIndex === -1) {
      throw new Error("Could not find recipe.");
    } else {
      parsedData.splice(matchingIndex, 1);
    }

    writeParsedDataToJSONFile(parsedData, recipeFilePath, request, response);
    response.send(`Removed recipe.}`);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
  retrieveDataFromJSONFile,
  retrieveObjectFromJSONFileByID,
  addObjectToJSONFile,
  editObjectInJSONFile,
  removeObjectInJSONFile
};
