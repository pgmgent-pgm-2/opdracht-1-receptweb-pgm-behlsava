const {
  getIDFromRequestParameter,
  parseDataFromJSONFile,
  writeParsedDataToJSONFile,
  findObjectInJSONFile,
  findObjectIndexInJSONFile,
} = require("../utils/helpers");
const path = require("path");
const recipeFilePath = path.join("static", "data", "recipes.json");
const { v4: generateUUID } = require("uuid");

// function that gets first 100 recipes and filters if given a query parameter
async function getRecipes(request, response) {
  try {
    // read JSON file and parse to array of objects
    const parsedData = await parseDataFromJSONFile(
      recipeFilePath,
      request,
      response
    );
    // get first 100 items of array
    const slicedData = parsedData.slice(0, 100);
    let filteredData = [];
    // filter based on query parameters
    if (request.query.search) {
      filteredData = slicedData.filter((item) =>
        Object.values(item)
          .toString()
          .toLowerCase()
          .includes(request.query.search)
      );
      return response.json(filteredData);
    }
    return response.json(slicedData);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

// function that looks for an item based on id in path parameter
async function getRecipeByID(request, response) {
  try {
    const id = getIDFromRequestParameter(request, response);
    const matchingItem = await findObjectInJSONFile(
      id,
      recipeFilePath,
      request,
      response
    );
    if (!matchingItem) {
      throw new Error("No item was found.");
    }
    return response.json(matchingItem);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

// function that checks if an id is already in database and adds item if it is not
async function addRecipe(request, response) {
  try {
    const parsedData = await parseDataFromJSONFile(
      recipeFilePath,
      request,
      response
    );
    const id = request.body.id;
    if (id) {
      const filteredID = await parsedData.find((item) => item.id === id);
      if (filteredID) {
        throw new Error(`Item with ID ${id} already in database.`);
      } else {
        parsedData.push({
          ...request.body,
        });
      }
    } else {
      parsedData.push({
        id: generateUUID(),
        ...request.body,
      });
    }
    writeParsedDataToJSONFile(parsedData, recipeFilePath, request, response);
    response.send(`New recipe added: ${request.body.title}`);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function editRecipe(request, response) {
  try {
    const id = getIDFromRequestParameter(request, response);
    const parsedData = await parseDataFromJSONFile(
      recipeFilePath,
      request,
      response
    );
    const matchingIndex = await findObjectIndexInJSONFile(
      id,
      recipeFilePath,
      request,
      response
    );
    const matchingItem = await findObjectInJSONFile(
      id,
      recipeFilePath,
      request,
      response
    );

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
            id: id,
            ...request.body,
          });
          response.send(`Updated recipe: ${request.body.title}`);
        }
        break;
      case "PATCH":
        if (matchingIndex === -1) {
          throw new Error("Could not find recipe.");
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

async function removeRecipe(request, response) {
  try {
    const id = getIDFromRequestParameter(request, response);
    const parsedData = await parseDataFromJSONFile(
      recipeFilePath,
      request,
      response
    );
    const matchingIndex = await findObjectIndexInJSONFile(
      id,
      recipeFilePath,
      request,
      response
    );

    if (matchingIndex === -1) {
      throw new Error("Could not find recipe.");
    }
    parsedData.splice(matchingIndex, 1);

    writeParsedDataToJSONFile(parsedData, recipeFilePath, request, response);
    response.send(`Removed recipe.}`);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
  getRecipes,
  getRecipeByID,
  addRecipe,
  editRecipe,
  removeRecipe,
};
