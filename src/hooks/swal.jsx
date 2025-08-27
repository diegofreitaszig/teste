import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

/**
 * @typedef {import("sweetalert2").SweetAlertResult } SweetAlertResult
 */

/**
 * @typedef {Object} CallbackOptions
 * @property {Function} onConfirm
 * @property {Function} onCancel
 */

/**
 * Displays a success alert using SweetAlert2.
 * @param {SweetAlertResult} res - The options for the alert.
 * @param {CallbackOptions} options - The options for the alert.
 */
const callback = (res, options) => {
  if (res.isConfirmed && options.onConfirm) {
    options.onConfirm();
    return {
      isConfirmed: true,
      isDismissed: false,
    };
  }
  if (res.isDismissed && options.onCancel) {
    options.onCancel();
    return {
      isDismissed: true,
      isConfirmed: false,
    };
  }
  return {
    isConfirmed: res.isConfirmed,
    isDismissed: res.isDismissed,
  };
};

/**
 * @typedef {import("sweetalert2").SweetAlertOptions & {
 *   onConfirm?: Function;
 *   onCancel?: Function;
 * }} SwalOptions
 *
 */
export const useSwal = () => {
  const { t } = useTranslation("global");

  /**
   * Displays a success alert using SweetAlert2.
   * @param {SwalOptions} options - The options for the alert.
   */
  const success = async (options) => {
    return Swal.fire({
      ...options,
      icon: "success",
      title: options.title ? options.title : t("alerts.success"),
      text: options.text ? options.text : t("alerts.success"),
      showCancelButton: options.cancelButtonText
        ? true
        : options.showCancelButton,
    }).then((res) => callback(res, options));
  };

  /**
   * Displays a error alert using SweetAlert2.
   * @param {SwalOptions} options - The options for the alert.
   */
  const error = async (options) => {
    return Swal.fire({
      ...options,
      icon: "error",
      title: options.title ? options.title : t("alerts.error"),
      text: options.text ? options.text : t("alerts.error"),
      showCancelButton: options.cancelButtonText
        ? true
        : options.showCancelButton,
    }).then((res) => callback(res, options));
  };

  /**
   * Displays a warn alert using SweetAlert2.
   * @param {SwalOptions} options - The options for the alert.
   */
  const warn = async (options) => {
    return Swal.fire({
      ...options,
      icon: "warning",
      title: options.title ? options.title : t("alerts.warning"),
      text: options.text ? options.text : t("alerts.warning"),
      showCancelButton: options.cancelButtonText
        ? true
        : options.showCancelButton,
    }).then((res) => callback(res, options));
  };

  return {
    success,
    error,
    warn,
  };
};
