import { objectToCamel } from "ts-case-convert";

export function camelConverter<T extends object>(data: T | T[]) {
  if (Array.isArray(data)) {
    return data.map((val) => objectToCamel(val));
  } else {
    return objectToCamel(data);
  }
}
