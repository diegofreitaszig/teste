import { capitalizeEachFirstWord } from "./str-format";

describe("CapitalizeEachFirstWord", () => {
  it("should capitalize each first word", () => {
    expect(capitalizeEachFirstWord("hello world")).toBe("Hello World");
  });

	it("Should not capitalize numbers", () => {
		expect(capitalizeEachFirstWord("hello 123 world")).toBe("Hello 123 World");
		expect(capitalizeEachFirstWord("123 world")).toBe("123 World");
	})
});
