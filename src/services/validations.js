import { isValidPhoneNumber } from 'libphonenumber-js';
export class ValidationsHelper {
  static isCpfValid = (document) => {
    if (typeof document !== "string") {
      return false;
    }

    const cpf = document.replace(/[\s.-]*/gim, "");

    if (
      !cpf ||
      cpf.length !== 11 ||
      cpf === "00000000000" ||
      cpf === "11111111111" ||
      cpf === "22222222222" ||
      cpf === "33333333333" ||
      cpf === "44444444444" ||
      cpf === "55555555555" ||
      cpf === "66666666666" ||
      cpf === "77777777777" ||
      cpf === "88888888888" ||
      cpf === "99999999999"
    ) {
      return false;
    }

    let sum = 0;
    let rest;

    for (let i = 1; i <= 9; i++) {
      sum = sum + parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }

    rest = (sum * 10) % 11;

    if (rest === 10 || rest === 11) {
      rest = 0;
    }

    if (rest !== parseInt(cpf.substring(9, 10))) {
      return false;
    }

    sum = 0;

    for (let i = 1; i <= 10; i++) {
      sum = sum + parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }

    rest = (sum * 10) % 11;

    if (rest === 10 || rest === 11) {
      rest = 0;
    }

    if (rest !== parseInt(cpf.substring(10, 11))) {
      return false;
    }

    return true;
  };

  static isCnpjValid = (document) => {
    const cnpj = document.replace(/[^\d]+/g, "");

    if (
      cnpj === "" ||
      cnpj.length !== 14 ||
      cnpj === "00000000000000" ||
      cnpj === "11111111111111" ||
      cnpj === "22222222222222" ||
      cnpj === "33333333333333" ||
      cnpj === "44444444444444" ||
      cnpj === "55555555555555" ||
      cnpj === "66666666666666" ||
      cnpj === "77777777777777" ||
      cnpj === "88888888888888" ||
      cnpj === "99999999999999"
    ) {
      return false;
    }

    // Valida DVs
    let size = cnpj.length - 2;
    let numbers = cnpj.substring(0, size);
    let digits = cnpj.substring(size);
    let sum = 0;
    let pos = size - 7;

    for (let i = size; i >= 1; i--) {
      sum += Number(numbers.charAt(size - i)) * pos--;
      if (pos < 2) pos = 9;
    }

    let resultado = sum % 11 < 2 ? 0 : 11 - (sum % 11);

    if (resultado !== Number(digits.charAt(0))) {
      return false;
    }

    size = size + 1;
    numbers = cnpj.substring(0, size);
    sum = 0;
    pos = size - 7;

    for (let i = size; i >= 1; i--) {
      sum += Number(numbers.charAt(size - i)) * pos--;
      if (pos < 2) pos = 9;
    }

    resultado = sum % 11 < 2 ? 0 : 11 - (sum % 11);

    if (resultado !== Number(digits.charAt(1))) {
      return false;
    }

    return true;
  };

  static isPhoneValid = (number) => {
    const brazilianMobilePhoneNumber = /^\+55[1-9][1-9]9\d{8}$/;

    if (brazilianMobilePhoneNumber.test(number)) {
      return true;
    }

    return false;
  };

  static isEmailValid = (email) => {
    const isEmailValid = /^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/;

    return isEmailValid.test(email);
  };

  static isWebLinkValid = (url) => {
    const webLinkPattern =
      /^(https?):\/\/[^\s/$.?#].[^\s]*$|^www\.[^\s/$.?#]+\.[^\s]{2,}(?:\/[^\s]*)?$/i;

    return webLinkPattern.test(url);
  };

  static isPhoneNumberValid = (phoneNumber) => {
    const numberToValidate = phoneNumber.startsWith('+') ? phoneNumber : `+${phoneNumber}`;

    if (numberToValidate.length < 10) {
      return false;
    }

    if (!isValidPhoneNumber(numberToValidate)) {
      return false;
    }

    if (numberToValidate.startsWith('+55')) {
      if (numberToValidate.length !== 14) {
        return false;
      }

      if (!ValidationsHelper.isPhoneValid(numberToValidate)) {
        return false;
      }
    }

    return true;
  };
}
