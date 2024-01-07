const fsp = require("fs/promises");

function getIDFromRequestParameter(request, response) {
  const { id } = request.params;
  if (!id) {
    return;
  }
  return id;
}

async function parseDataFromJSONFile(path, request, response) {
  try {
    const data = await fsp.readFile(path, "utf-8");
    if (!data) {
      throw new Error('Could not find any data.');
    }
    return JSON.parse(data);
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function writeParsedDataToJSONFile(data, path, request, response) {
  try {
    if (!data) {
      throw new Error('Could not write to file.');
    }
    await fsp.writeFile(path, JSON.stringify(data, null, 2));
  } catch (error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

async function findObjectInJSONFile(id, path, request, response) {
  try {
    if(!id) {
      throw new Error('ID is undefined.');
    }
    const parsedData = await parseDataFromJSONFile(path, request, response);
    return parsedData.find(item => item.id === id);
  } catch(error) {
    response.status(500).json({
      message: error.message,
    });
  }
  
}

async function findObjectIndexInJSONFile(id, path, request, response) {
  try {
    if(!id) {
      throw new Error('ID is undefined.');
    }
    const parsedData = await parseDataFromJSONFile(path, request, response);
    return parsedData.findIndex(item => item.id === id);
  } catch(error) {
    response.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
  getIDFromRequestParameter,
  parseDataFromJSONFile,
  writeParsedDataToJSONFile,
  findObjectInJSONFile,
  findObjectIndexInJSONFile
};
