export const fieldWithoutRef = <T extends Record<string, any> & { ref: any }>(
  field: T
): Omit<T, "ref"> => {
  const { ref, ...rest } = field;
  return rest;
};
