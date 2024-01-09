export { getParamsString };

function getParamsString(url) {
  const urlObj = new URL(url);
  return urlObj.searchParams.toString();
}