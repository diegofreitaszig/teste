import { faCheckCircle, faCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useRef, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import * as yup from "yup";

import Drawer from "components/v2/Drawer";

import { useOnClickOutside } from "App";
import api from "services/api";
import { useTranslation } from "react-i18next";
import New_api from "services/NewApi";

import "./styles.css";

const ModalComissarios = ({ status, event_id, comissario, callback }) => {
  const { t } = useTranslation("tickets");

  // Click outside
  let ref = useRef();
  useOnClickOutside(ref, () => {
    if (status === "modal-show") {
      close(false);
    }
  });

  const validationSchema = yup.object().shape({
    first_name: yup.string().required(t("promoters.errorMessage.first_name")),
    email: yup
      .string()
      .email(t("promoters.errorMessage.invalidEmail"))
      .required(t("promoters.errorMessage.email")),
    code: yup.string().required(t("promoters.errorMessage.code")),
  });

  const [data, setData] = useState({
    cash_sale: 0,
    cash_sale_qty: "",
    code: "",
    discount: "",
    discount_id: "",
    email: "",
    event_id: event_id,
    first_name: "",
    id: "",
    last_name: "",
    sales: "",
    visualitions: "",
  });

  const [discountOptions, setDiscountOptions] = useState([]);
  const [unlimited, setUnlimited] = useState(false);
  const [fullname, setFullName] = useState("");

  const updateData = (e) => {
    if (e.target.name === "cash_sale_qty") {
      const re = /^[0-9\b]+$/;
      if (e.target.value === "" || re.test(e.target.value)) {
        setData({
          ...data,
          [e.target.name]: e.target.value,
        });
      }
    } else {
      setData({
        ...data,
        [e.target.name]: e.target.value,
      });
    }
  };

  const updateDiscount = (e) => {
    setData({
      ...data,
      discount_id: e.value,
    });
  };

  useEffect(() => {
    if (comissario) {
      setData(comissario);
      if (comissario.cash_sale === 1 && comissario.cash_sale_qty === 0) {
        setUnlimited(true);
      }
    }

    if (status === "modal-show") {
      api
        .get(`discount/get-by-event/${event_id}`)
        .then((res) => {
          let { descontos } = res.data;
          let discountOptions = [
            {
              text: t("promoters.noDiscountApplied"),
              value: "",
            },
          ];
          descontos.forEach((val) => {
            let discount = {};
            discount.text = `${val.code} [${val.type ? "" : "R$"}${val.value}${
              val.type ? "%" : ""
            }]`;
            discount.value = val.id;
            discountOptions.push(discount);
          });
          setDiscountOptions(discountOptions);
        })
        .catch(() => {
          Swal.fire({
            title: "Ops!",
            icon: "error",
            text: t("global:errors.internalServerError"),
            confirmButtonText: t("global:confirmButtonText"),
          });
        });
    }
    // eslint-disable-next-line
  }, [comissario, status, event_id]);

  function close(reload) {
    callback("modal-hidden", reload);
    setTimeout(() => {
      setUnlimited(false);
      setData({
        cash_sale: 0,
        cash_sale_qty: "",
        code: "",
        discount: "",
        discount_id: "",
        email: "",
        event_id: event_id,
        first_name: "",
        id: "",
        last_name: "",
        sales: "",
        visualitions: "",
      });
    }, 1000);
  }

  async function saveData() {
    let steward = { ...data };
    if (!steward.id) {
      delete steward["id"];
    }
    if (unlimited) {
      steward.cash_sale_qty = 0;
    }

    steward.cash_sale = steward.cash_sale === 0 ? false : true;

    if (steward.discount_id === "") {
      steward.discount_id = null;
    }

    delete steward["sales"];
    delete steward["visualitions"];
    delete steward["discount"];

    let last_name = "";
    const hasLastName = steward.first_name.split(" ");
    if (hasLastName.length > 0) {
      const [first_name, ...rest] = hasLastName;
      rest.forEach((name) => {
        last_name = last_name + ` ${name}`;
      });

      steward.last_name = last_name.trim();
      steward.first_name = first_name.trim();
    }

    let values = { steward };

    try {
      await validationSchema.validate({
        first_name: data.first_name,
        email: data.email,
        code: data.code,
      });

      if (!steward.id) {
        New_api.post(`events/${event_id}/stewards`, values)
          .then(() => {
            toast.success(t("promoters.registeredCommissioner"));
            close(true);
          })
          .catch(() => {
            toast.error("promoters.error");
          });
      } else {
        New_api.put(`stewards/${steward.id}`, values)
          .then(() => {
            toast.success(t("promoters.registeredCommissioner"));
            close(true);
          })
          .catch(() => {
            toast.error(t("promoters.error"));
          });
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  function slugify(text, ampersand = "e") {
    let originalText = text;
    const a = "àáäâãèéëêìíïîòóöôùúüûñçßÿỳýœæŕśńṕẃǵǹḿǘẍźḧ";
    const b = "aaaaaeeeeiiiioooouuuuncsyyyoarsnpwgnmuxzh";
    const p = new RegExp(a.split("").join("|"), "g");

    text = text
      .toString()
      .toLowerCase()
      .replace(/[\s_]+/g, "-")
      .replace(p, (c) => b.charAt(a.indexOf(c)))
      .replace(/&/g, `-${ampersand}-`)
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-")
      .replace(/^-+|-+$/g, "");

    setData({
      ...data,
      code: text,
      first_name: originalText,
      last_name: "",
    });
  }

  function onlineSale() {
    setData({
      ...data,
      cash_sale: data.cash_sale === 0 ? 1 : 0,
    });
  }

  useEffect(() => {
    if (data.last_name.length > 0) {
      setFullName(`${data.first_name} ${data.last_name}`);
    } else {
      setFullName(data.first_name);
    }
  }, [data]);

  return (
    <Drawer
      open={status === "modal-show"}
      onClose={() => close(false)}
      className="commissioned-drawer"
    >
      <div className="side-modal side-modal--commissioned-drawer">
        <div className="card-header">
          <h4 className="card-header-title">
            {comissario ? t("promoters.edit") : t("promoters.register")}{" "}
            {t("promoters.promoterAdvertiser")}
          </h4>
          <button
            type="button"
            className="close"
            data-dismiss="modal"
            aria-label="Close"
            onClick={() => close(false)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="card-body">
          <div className="form-row">
            <div className="col-md-6">
              <label>{t("promoters.name")}</label>
              <input
                className="form-control"
                name="first_name"
                placeholder={t("promoters.name")}
                value={fullname}
                onChange={(e) => {
                  slugify(e.target.value);
                }}
              />
            </div>
            <div className="col-md-6">
              <label>{t("promoters.email")}</label>
              <input
                className="form-control"
                type="email"
                placeholder={t("promoters.exampleMail")}
                name="email"
                value={data.email}
                onChange={updateData}
                disabled={!!comissario}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="col-md-6">
              <label>{t("promoters.code")}</label>
              <input
                className="form-control"
                name="code"
                placeholder={t("promoters.name")}
                value={data.code}
                onChange={updateData}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="discount">{t("promoters.discounts")}</label>
              <Select
                name="discount"
                value={
                  data.discount_id
                    ? { value: data.discount_id, label: "" }
                    : null
                }
                options={
                  discountOptions.length > 0 &&
                  discountOptions.map((item) => ({
                    value: item.value,
                    label: item.text,
                  }))
                }
                onChange={updateDiscount}
                getOptionLabel={(option) =>
                  discountOptions.find((item) => item.value === option.value)
                    ?.text
                }
                placeholder={t("promoters.discount")}
              />
            </div>
          </div>
          <div
            className={`custom-input-option ${
              data.cash_sale === 1 ? "active" : ""
            } mt-4`}
            onClick={onlineSale}
          >
            {data.cash_sale === 1 ? (
              <FontAwesomeIcon icon={faCheckCircle} />
            ) : (
              <FontAwesomeIcon icon={faCircle} />
            )}
            &nbsp;{t("promoters.cashSale")}
          </div>
          {data.cash_sale === 1 && (
            <div className="fadeIn">
              <div className="row">
                <div className="col-md-6">
                  <label>{t("promoters.availableQuantity")}</label>
                  <input
                    className="form-control"
                    name="cash_sale_qty"
                    value={data.cash_sale_qty}
                    placeholder="Ex: 200"
                    onChange={updateData}
                    disabled={unlimited}
                  />
                </div>
                <div className="col-md-6 pt-4 unlimited-checkbox">
                  <div
                    className={`custom-input-option ${
                      unlimited ? "active" : ""
                    }`}
                    onClick={() => setUnlimited(!unlimited)}
                  >
                    {unlimited ? (
                      <FontAwesomeIcon icon={faCheckCircle} />
                    ) : (
                      <FontAwesomeIcon icon={faCircle} />
                    )}{" "}
                    {t("promoters.unlimited")}
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="box-button">
            <button
              className="btn btn-primary col-md-4 c3 mr-3"
              onClick={saveData}
            >
              {comissario && event_id
                ? t("promoters.save")
                : t("promoters.register")}
            </button>
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default ModalComissarios;
