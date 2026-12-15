/**
 * Parses a string to a JSON object. If item is already an object (or array)
 * then it will be returned as is.
 * @param objectToParse - string, object, or array
 * @returns - parsed object
 */
export default function parse(objectToParse) {
  let parsed =
    typeof objectToParse === 'string'
      ? JSON.parse(objectToParse)
      : objectToParse;
  return parsed;
}
