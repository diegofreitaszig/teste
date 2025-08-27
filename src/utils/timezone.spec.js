import { formatTime } from "./timezone";

describe("FormatTime", () => {
  it("should convert date to string in yyyy-MM-dd format", () => {
    const result = formatTime(new Date(2023, 0, 2));
    expect(result).toBe("2023-01-02");
  });
  it("should convert date to string in yyyy-MM-dd format with targetTz", () => {
    const result = formatTime(new Date(2023, 0, 2), {
      targetTz: "America/New_York",
    });
		
    expect(result).toBe("2023-01-01");
  });

  
});
