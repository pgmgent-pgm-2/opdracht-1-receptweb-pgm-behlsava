export {getParamsString};

function getParamsString(url) {
  const {searchParams} = url;
  return searchParams.toString();
}