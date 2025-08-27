export const applyErrorClass = (errors, name) => {
  return errors[name] ? "is-invalid" : "";
};
