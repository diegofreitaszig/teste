export const switchStyles = {
  indicatorSeparator: () => ({
    display: "none",
  }),
  control: (control, state) => ({
    ...control,
    borderRadius: "8px",
    border: "1px solid #D3D2D9",
    cursor: "pointer",
    padding: "0.1rem",
    color: "#171719",
    fontWeight: "400",
    boxShadow: "none",
    ...(state.isFocused && {
      boxShadow: "0px 4px 16px 0px rgba(0, 0, 0, 0.08)",
    }),
  }),
  dropdownIndicator: (dropdownIndicator) => ({
    ...dropdownIndicator,
    color: "#525059",
  }),
  singleValue: (singleValue) => ({
    ...singleValue,
    color: "#171719",
  }),
  placeholder: (defaultStyles) => ({
    ...defaultStyles,
    color: "#767380",
    fontWeight: "400",
  }),
};

export const v2SwitchStyles = (isDisabled: boolean) => ({
  ...switchStyles,
  control: (base, state) => ({
    ...base,
    border: "1px solid #ced4da",
    borderColor: state.isFocused ? "#00a5e3" : "#ced4da",
    boxShadow: state.isFocused
      ? "inset 0 1px 1px rgba(241, 38, 38, 0.075), 0 0 8px rgba(0, 162, 255, 0.473)"
      : base.boxShadow,
    "&:hover": {
      borderColor: "#00a5e3",
    },
    height: "40px",
    backgroundColor: isDisabled ? "#e9ecef" : "#fff",
    borderRadius: "8px !important",
  }),
  placeholder: (defaultStyles) => ({
    ...defaultStyles,
    color: "#767380",
    fontWeight: "400",
  }),
});
