export const omit = <T extends Record<string, any>, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> => {
  return Object.keys(obj).reduce((acc, key) => {
    if (!keys.includes(key as K)) {
      (acc as any)[key] = obj[key];
    }
    return acc;
  }, {} as Omit<T, K>);
};

