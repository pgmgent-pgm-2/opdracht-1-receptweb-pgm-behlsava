const fsp = require("fs/promises");
const path = require("path");
const recipeFilePath = path.join("static", "data", "recipes.json");
const { v4: generateUUID } = require("uuid");

async function getIDFromRequestParameter(request, response) {
  return { id } = request.params;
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
    const data = await parseDataFromJSONFile(request, response);
    return response.json(data);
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

    if (matchingItem === null || matchingItem === undefined) {
      throw new Error("Could not find recipe.");
    } else {
      matchingItem = {
        ...request.body
      };
      parsedData.splice(matchingIndex, 1, matchingItem);
    }

    writeParsedDataToJSONFile(parsedData, recipeFilePath, request, response);
    response.send(`Updated recipe: ${request.body.title}`);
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
  addObjectToJSONFile,
  editObjectInJSONFile,
  removeObjectInJSONFile
};
