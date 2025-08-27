import { omit } from "./omit";

describe("omit", () => {
  it("should omit the keys from the object", () => {
    const obj = { first: "firstValue", second: "secondValue", third: "thirdValue" } as Record<string, any>;
    const keys = ["first", "third"];
    const result = omit(obj, keys);
    expect(result).toEqual({ second: "secondValue" });
  });
});