import { formatCurrency } from "./currencies"

describe("Currencies", () => {
  it("Should parse to brl if no options is passed", () => {
    const result = formatCurrency(-2);
    expect(result).toBe("-R$ 2,00");
  });
  it("Should parse to 0 currency if no value is passed", () => {
    const result = formatCurrency();
    expect(result).toBe("R$ 0,00");
  });
  it("Should parse to 0 in usd if no value is passed but, passed options", () => {
    const result = formatCurrency(undefined, {
      currency: "USD",
      language: "en-US",
    });
    expect(result).toBe("$0.00");
  });
  it("Should parse to usd if currency is passed", () => {
    const result = formatCurrency(5, { currency: "USD", language: "en-US" });
    expect(result).toBe("$5.00");
  });
  it("Should parse to negative value if it is passed", () => {
    const result = formatCurrency(-5, { currency: "USD", language: "en-US" });
    expect(result).toBe("-$5.00");
  });
});
