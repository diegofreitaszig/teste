// The style swap logic is based on sending the React select custom style to the component
const user = JSON.parse(localStorage.getItem("user"));

const lightStyle = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "#F5F5F7",
    boxShadow: "none",
    height: "30px",
    minHeight: "30px",
    border: state.isFocused ? "0.5px solid #767380" : "none",
    "&:hover": {
      borderColor: state.isFocused ? "#767380" : "none",
    },
  }),
  dropdownIndicator: (provided) =>
    user.is_admin
      ? {
          ...provided,
          color: "#767380",
          "&:hover": {
            color: "#767380",
          },
          padding: "5px 8px 8px 8px",
        }
      : {
          display: "none",
        },
  indicatorSeparator: (provided, state) =>
    user.is_admin
      ? {
          ...provided,
          marginTop: "0px",
          height: "90%",
          backgroundColor: "#767380",
        }
      : {
          display: "none",
        },
  valueContainer: (provided) => ({
    ...provided,
    paddingTop: "0px",
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "#2F2E33",
    fontWeight: "500",
    fontSize: "0.75rem",
    marginBottom: "3px",
  }),
};

const successStyle = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "#CEF2E5",
    boxShadow: "none",
    height: "30px",
    minHeight: "30px",
    border: state.isFocused ? "0.5px solid #00C67F" : "none",
    "&:hover": {
      borderColor: state.isFocused ? "#00C67F" : "none",
    },
  }),
  indicatorSeparator: (provided, state) =>
    user.is_admin
      ? {
          ...provided,
          marginTop: "0px",
          height: "90%",
          backgroundColor: "#00C67F",
        }
      : {
          display: "none",
        },
  dropdownIndicator: (provided) =>
    user.is_admin
      ? {
          ...provided,
          color: "#00422A",
          "&:hover": {
            color: "#00422A",
          },
          padding: "5px 8px 8px 8px",
        }
      : {
          display: "none",
        },
  singleValue: (provided) => ({
    ...provided,
    color: "#00422A",
    fontWeight: "500",
    fontSize: "0.75rem",
    marginBottom: "3px",
  }),
};

const approvedStyle = {
  control: (provided, state) => ({
    ...provided,
    color: "#0050C3",
    backgroundColor: "#C8E6FA",
    boxShadow: "none",
    height: "30px",
    minHeight: "30px",
    border: state.isFocused ? "0.5px solid #0050C3" : "none",
    "&:hover": {
      borderColor: state.isFocused ? "#0050C3" : "none",
    },
  }),
  indicatorSeparator: (provided, state) =>
    user.is_admin
      ? {
          ...provided,
          marginTop: "0px",
          height: "90%",
          backgroundColor: "#0050C3",
        }
      : {
          display: "none",
        },
  dropdownIndicator: (provided) =>
    user.is_admin
      ? {
          ...provided,
          color: "#0050C3",
          "&:hover": {
            color: "#0050C3",
          },
          padding: "5px 8px 8px 8px",
        }
      : {
          display: "none",
        },
  singleValue: (provided) => ({
    ...provided,
    color: "#0050C3",
    fontWeight: "500",
    fontSize: "0.75rem",
    marginBottom: "3px",
  }),
};

const requestedStyle = {
  control: (provided, state) => ({
    ...provided,
    color: "#600EA3",
    backgroundColor: "#F3ECF8",
    boxShadow: "none",
    height: "30px",
    minHeight: "30px",
    border: state.isFocused ? "0.5px solid #600EA3" : "none",
    "&:hover": {
      borderColor: state.isFocused ? "#600EA3" : "none",
    },
  }),
  indicatorSeparator: (provided, state) =>
    user.is_admin
      ? {
          ...provided,
          marginTop: "0px",
          height: "90%",
          backgroundColor: "#600EA3",
        }
      : {
          display: "none",
        },
  dropdownIndicator: (provided) =>
    user.is_admin
      ? {
          ...provided,
          color: "#600EA3",
          "&:hover": {
            color: "#600EA3",
          },
          padding: "5px 8px 8px 8px",
        }
      : {
          display: "none",
        },
  singleValue: (provided) => ({
    ...provided,
    color: "#600EA3",
    fontWeight: "500",
    fontSize: "0.75rem",
    marginBottom: "3px",
  }),
};

export const stylesByStatus = {
  SOLICITADO: requestedStyle,
  "EM ANÁLISE": {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "#FFF4D9",
      boxShadow: "none",
      height: "30px",
      minHeight: "30px",
      border: state.isFocused ? "0.5px solid #F3AF00" : "none",
      "&:hover": {
        borderColor: state.isFocused ? "#F3AF00" : "none",
      },
    }),
    dropdownIndicator: (provided) =>
      user.is_admin
        ? {
            ...provided,
            color: "#F3AF00",
            "&:hover": {
              color: "#F3AF00",
            },
            padding: "5px 8px 8px 8px",
          }
        : {
            display: "none",
          },
    indicatorSeparator: (provided, state) =>
      user.is_admin
        ? {
            ...provided,
            marginTop: "0px",
            height: "90%",
            backgroundColor: "#F3AF00",
          }
        : {
            display: "none",
          },

    singleValue: (provided) => ({
      ...provided,
      color: "#694C00",
      fontWeight: "500",
      fontSize: "0.75rem",
      marginBottom: "3px",
    }),
  },
  APROVADO: approvedStyle,
  PAGO: successStyle,
  CANCELADO: lightStyle,
  RECUSADO: {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "#FFE1D7",
      boxShadow: "none",
      height: "30px",
      minHeight: "30px",
      border: state.isFocused ? "0.5px solid #F53C5A" : "none",
      "&:hover": {
        borderColor: state.isFocused ? "#F53C5A" : "none",
      },
    }),
    dropdownIndicator: (provided) =>
      user.is_admin
        ? {
            ...provided,
            color: "#F53C5A",
            "&:hover": {
              color: "#F53C5A",
            },
            padding: "5px 8px 8px 8px",
          }
        : {
            display: "none",
          },
    indicatorSeparator: (provided, state) =>
      user.is_admin
        ? {
            ...provided,
            marginTop: "0px",
            height: "90%",
            backgroundColor: "#F53C5A",
          }
        : {
            display: "none",
          },
    singleValue: (provided) => ({
      ...provided,
      color: "#730A46",
      fontWeight: "500",
      fontSize: "0.75rem",
      marginBottom: "3px",
    }),
  },
};
