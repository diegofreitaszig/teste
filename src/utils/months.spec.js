import { monthName } from "./months";

describe("MonthNames", () => {
  it("Should return the month name in pt-BR", () => {
    const result = monthName(new Date(2023, 0, 2),{format: 'short'});
    expect(result).toBe("jan");
  });
  it("Should return the month name in en-US", () => {
    const result = monthName(new Date(2023, 0, 2),{format: 'short', locale: 'en-US'});
    expect(result).toBe("Jan");
  });
});
