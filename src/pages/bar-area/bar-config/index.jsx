/* zslint-disable*/
import React, { useState, useEffect } from "react";
import PageHeader from "components/page-header";
import Api from "../../../services/api";
import Swal from "sweetalert2";
//import axios from "axios";
import "./styles.css";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfoCircle, faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import { faTimesCircle } from "@fortawesome/free-regular-svg-icons";
import PaymentButtons from "components/paymentbuttons/index.jsx";
import moment from "moment";
import ImageFileUpload from "components/image-file-upload/index.jsx";
import NumberFormat from "react-number-format";
import { DatePicker } from "components/datepicker";
import Card from "components/card/index.jsx";
import CollaboratorModal from "components/collaborator-modal/index.jsx";
import Loading from "components/loading/index.jsx";
import GooglePlacesAutocomplete from "react-google-places-autocomplete/dist/GooglePlacesAutocomplete";
import OrganizationsInput from "components/organizations-input/index.jsx";
import { useTranslation } from "react-i18next";
import { useLanguageSettings } from "hooks/language-settings.js";

const AVAILABLE_POS_MODES = ["common", "aeb", "pos"];
const user = JSON.parse(localStorage.getItem("user"));

const BarConfig = () => {
  const { t } = useTranslation();
  const { currencyInputFormatter } = useLanguageSettings();
  const urlParams = new URLSearchParams(window.location.search);
  const event_id = urlParams.get("event_id");
  const [establishmentId, setEstablishmentId] = useState();
  const [nome, setName] = useState("");
  const [type, setType] = useState("");
  const [slug, setSlug] = useState("");
  const [printTicketType, setPrintTicketType] = useState();
  const [enableQrCode, setEnableQrCode] = useState();
  const [interestRate, setInterestRate] = useState(2.5);
  const [maxInstallments, setMaxInstallments] = useState(1);
  const [printCashlessReceipt, setPrintCashlessReceipt] = useState();
  const [printImage, setPrintImage] = useState();
  const [posTypePayments, setPosTypePayments] = useState([]);
  const [posTypePaymentsUser, setPosTypePaymentsUser] = useState([]);
  const [posTypes, setPosTypes] = useState([]);
  const [onlineTypes, setOnlineTypes] = useState([]);
  const [insertPaymentUser, setInsertPaymentUser] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [organizationId, setOrganizationId] = useState("");
  const [card_value, setCardvalue] = useState(0);
  const [loadingPrintImage, setLoadingPrintImage] = useState(false);
  const [click, setClick] = useState(false);
  const [infoCard, setInfoCard] = useState([]);
  const [collaborators, setCollaborators] = useState([]);
  const [showCollaboratorModal, setShowCollaboratorModal] = useState(false);
  const [organizationName, setOrganizationName] = useState();
  const [enableTip, setEnableTip] = useState();
  const [tax, setTax] = useState(0);
  const [gmapsLoaded, setGmapsLoaded] = useState(false);
  const [location, setLocation] = useState({
    locationName: "",
    address: "",
    number: "",
    complement: "",
  });

  const [activeCheck, SetActiveCheck] = useState({
    name: "",
    document: "",
    telephone: "",
  });

  const errorMensage = (message) => {
    Swal.fire({
      type: "error",
      title: "Oops...",
      text: message,
    });
  };

  const registerEsta = () => {
    var form_data = new FormData();

    if (!location.address) {
      errorMensage("O endereço é obrigatório.");
      return;
    }
    if (!location.locationName) {
      errorMensage("O nome fantasia do endereço é obrigatório.");
      return;
    }

    if (!nome) {
      errorMensage("Nome do Bar é obrigatório.");
      return;
    }

    if (!type) {
      errorMensage("O tipo de Bar é obrigatório.");
      return;
    }

    if (!organizationId) {
      errorMensage("A organização do estabelecimento é obrigatória.");
      return;
    }

    if (posTypes.length === 0) {
      errorMensage(
        "Escolha pelo menos uma forma de recebimento para o Bar, é obrigatório!"
      );
      return;
    }

    if (printImage) {
      form_data.append("ab_print_image", printImage);
    }

    form_data.append("nome", nome);
    form_data.append("type", type);
    form_data.append("slug", slug);
    form_data.append("ab_print_ticket_type", printTicketType || "");
    form_data.append("ab_print_qrcode", enableQrCode);
    form_data.append("ab_print_cashless_receipt", printCashlessReceipt);
    form_data.append("ab_max_installments", maxInstallments);
    form_data.append("ab_interest_rate", (interestRate || 0) * 100);
    form_data.append("posTypes", posTypes);
    form_data.append("inputsCashless", infoCard);
    form_data.append("ab_enable_tips", enableTip);
    form_data.append("ab_tax", (tax || 0) * 100);
    form_data.append("location_name", location.locationName);
    form_data.append("number", location.number);
    form_data.append("complement", location.complement);
    form_data.append("formatted_address", location.address);

    form_data.append(
      "card_value",
      card_value
        ? card_value.replace(".", "").replace(",", "").replace("R$", "") / 100
        : 0
    );
    form_data.append("organization_id", organizationId);
    form_data.append(
      "start_date",
      moment(startDate).format("YYYY-MM-DD HH:mm:ss")
    );

    if (establishmentId) {
      document.getElementById("loading").classList.remove("esconde");
      form_data.append("id", establishmentId);
      Api.post("establishment/edit", form_data, {
        headers: {
          "content-type": "multipart/form-data",
        },
      })
        .then((res) => {
          document.getElementById("loading").classList.add("esconde");
          if (res.data.message === "Slug em uso!") {
            toast.error(res.data.message);
          } else {
            Swal.fire({
              title: "Sucesso",
              icon: "success",
              text: "Evento atualizado com sucesso!",
              confirmButtonText: "Ok",
            }).then(() => {
              window.location.href = `/bar/dashboard?event_id=${establishmentId}`;
            });
          }
        })
        .catch(() => {
          document.getElementById("loading").classList.add("esconde");
          Swal.fire({
            title: "Ops!",
            icon: "error",
            text: "Ocorreu um erro interno, por favor tente novamente",
            confirmButtonText: "Ok",
          });
        });
    } else {
      document.getElementById("loading").classList.remove("esconde");
      Api.post("establishment", form_data, {
        headers: {
          "content-type": "multipart/form-data",
        },
      })
        .then((res) => {
          document.getElementById("loading").classList.add("esconde");
          if (res.data.message === "Slug em uso!") {
            toast.error(res.data.message);
          } else {
            Swal.fire({
              title: "Sucesso",
              icon: "success",
              text: "Estabelecimento criado com sucesso!",
              confirmButtonText: "Ok",
            }).then(() => {
              window.location.href = `/bar/dashboard?event_id=${establishmentId}`;
            });
          }
        })
        .catch(() => {
          document.getElementById("loading").classList.add("esconde");
          Swal.fire({
            title: "Ops!",
            icon: "error",
            text: "Ocorreu um erro interno, por favor tente novamente",
            confirmButtonText: "Ok",
          });
        });
    }
  };

  const handleCollaboratorSuccess = () => {
    Swal.fire({
      title: "Sucesso",
      icon: "success",
      text: "Colaborador atrelado com sucesso!",
      confirmButtonText: "Ok",
    });
    loadCollaborators(event_id);
    setShowCollaboratorModal(false);
  };

  const handleCollaboratorError = (error) => {
    Swal.fire({
      title: "Erro",
      icon: "error",
      text:
        error.message || "Ocorreu um erro ao adicionar o colaborador ao evento",
      confirmButtonText: "Ok",
    });

    setShowCollaboratorModal(false);
  };

  const inserirFormaPagamentoUsurario = () => {
    setClick(true);

    if (insertPaymentUser.length < 2) {
      errorMensage(
        "Insira um nome com no mínimo 2 caracteres para a forma de pagamento!"
      );
      setClick(false);
      return;
    }
    let newPayUser = {
      name: insertPaymentUser,
      cost: null,
      mode: "aeb",
      raw_method: "cash",
      user_id: user.id,
      event_id: establishmentId,
    };

    Api.post("type_payments/insertUserAndAdmin", newPayUser)
      .then((res) => {
        setClick(false);
        toast.success(res.data.message);
        setInsertPaymentUser("");
        carregaFormasPagamento();
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });
  };

  const deletePaymentUser = (idPayment) => {
    Swal.fire({
      title: "Você tem certeza que deseja excluir?",
      text: "Caso a forma de pagamento já esteja em uso, não será possível excluir!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, Excluir!",
      cancelButtonText: "Não",
    }).then((result) => {
      if (result.value) {
        Api.post("type_payments/delete/" + idPayment)
          .then((res) => {
            toast.success(res.data.message);
            carregaFormasPagamento();
          })
          .catch(() => {
            Swal.fire({
              title: "Ops!",
              icon: "error",
              text: "Ocorreu um erro interno, por favor tente novamente",
              confirmButtonText: "Ok",
            });
          });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
      }
    });
  };

  const carregaFormasPagamento = () => {
    Api.get("type_payments")
      .then((res) => {
        setPosTypePayments(
          res.data.filter((item) => AVAILABLE_POS_MODES.includes(item.mode))
        );
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });

    Api.get("type_payments/showUserAdmin/" + event_id)
      .then((res) => {
        setPosTypePaymentsUser(
          res.data.filter(
            (item) => item.user_id && AVAILABLE_POS_MODES.includes(item.mode)
          )
        );
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });
  };

  const handlePaymentType = (typeId, mode) => {
    let items = mode === "online" ? onlineTypes : posTypes;
    const index = items.findIndex((id) => typeId === id);

    if (index !== -1) {
      items.splice(index, 1);
    } else {
      items.push(typeId);
    }

    if (mode === "online") {
      setOnlineTypes([...items]);
    } else {
      setPosTypes([...items]);
    }
  };

  const updateCurrency = (e) => {
    setCardvalue(currencyInputFormatter(e.target.value));
  };

  const handleUploadFile = (fileData) => {
    setLoadingPrintImage(true);

    let formData = new FormData();
    formData.append("image", fileData);

    Api.post("uploads?local=estabelecimentos", formData, {
      headers: { "content-type": "multipart/form-data" },
    })
      .then((res) => setPrintImage(res.data.url))
      .catch(
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente!",
          confirmButtonText: "Ok",
        })
      )
      .finally(() => setLoadingPrintImage(false));
  };

  const selectedInfosCard = (type) => {
    const arrayTypes = infoCard;
    const index = arrayTypes.find((item) => type === item);
    if (index) {
      arrayTypes.splice(arrayTypes.indexOf(type), 1);
      setInfoCard(arrayTypes);
    } else {
      arrayTypes.push(type);
      setInfoCard(arrayTypes);
    }
  };

  const loadCollaborators = (eventId) => {
    Api.get(`collaborators`, { params: { event_id: eventId } })
      .then((res) => setCollaborators(res.data))
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        }).then(() => {
          window.location.pathname = "/events";
        });
      });
  };
  const handleRemoveCollaborator = (collaboratorId) => {
    Swal.fire({
      title: "Deletar",
      icon: "warning",
      text: "Deseja realmente remover este colaborador?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#95aac9",
      confirmButtonText: "Sim",
      cancelButtonText: "Não",
    }).then((result) => {
      if (result.value) {
        Api.delete(`collaborators/${collaboratorId}`)
          .then(() => {
            Swal.fire({
              title: "Sucesso",
              icon: "success",
              text: "Colaborador removido com sucesso.",
              confirmButtonText: "Ok",
            });

            loadCollaborators(event_id);
          })
          .catch(() => {
            Swal.fire({
              title: "Erro",
              icon: "error",
              text: "Ocorreu um erro ao remover o colaborador do evento.",
              confirmButtonText: "Ok",
            });
          });
      }
    });
  };
  const initMap = () => {
    setGmapsLoaded({
      gmapsLoaded: true,
    });
  };
  useEffect(() => {
    window.initMap = initMap();
    const gmapScriptEl = document.createElement(`script`);
    gmapScriptEl.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyCGpw6QCOspt7qdLnpwWV9Aw3lypy246uU&libraries=places&callback=initMap`;
    document
      .querySelector(`body`)
      .insertAdjacentElement(`beforeend`, gmapScriptEl);
    // load collaborators from api
    carregaFormasPagamento();

    if (event_id) {
      loadCollaborators(event_id);
      setEstablishmentId(event_id);

      Api.get(`dash/getInfoPainelAB/${event_id}`)
        .then((res) => {
          let bar = res.data.barEstabelecimento;

          if (
            parseInt(bar.user_id) === parseInt(user.id) ||
            user.is_admin ||
            bar.organizations.user_id
          ) {
            let paymentsTypes = res.data.paymentsTypes;
            if (res.data.inputs && res.data.inputs.length > 0) {
              let fields = res.data.inputs.map((item) => item.name);
              const nameCheck = fields.includes("Nome");
              const documentCheck = fields.includes("CPF");
              const telephoneCheck = fields.includes("Telefone");
              setInfoCard(fields);
              SetActiveCheck({
                name: nameCheck ? "active" : "",
                document: documentCheck ? "active" : "",
                telephone: telephoneCheck ? "active" : "",
              });
            }
            setLocation({
              locationName: bar.locations[0]?.name || "",
              address: bar.locations[0]?.formatted_address || "",
              number: bar.locations[0]?.number || "",
              complement: bar.locations[0]?.complement || "",
            });
            setName(bar.name);
            setSlug(bar.slug);
            setType(bar.type);
            setPrintImage(bar.ab_print_image);
            setPrintTicketType(bar.ab_print_ticket_type);
            setEnableQrCode(bar.ab_print_qrcode);
            setPrintCashlessReceipt(bar.ab_print_cashless_receipt);
            setMaxInstallments(bar.ab_max_installments);
            setInterestRate((bar.ab_interest_rate || 0) / 100);
            setCardvalue(
              bar.card_value.toLocaleString("pt-br", {
                style: "currency",
                currency: "BRL",
              })
            );
            setStartDate(new Date(bar.start_date));
            setEnableTip(bar.ab_enable_tips);
            setTax((bar.ab_tax || 0) / 100);
            setPosTypes(
              paymentsTypes
                .filter((item) => AVAILABLE_POS_MODES.includes(item.mode))
                .map((item) => item.type_payment_id)
            );
            setOrganizationId(bar.organization_id);

            if (bar.organizations) {
              setOrganizationName({
                label: bar.organizations.name,
                value: bar.organization_id,
              });
            } else {
              setOrganizationName(null);
            }
          } else {
            Swal.fire({
              title: "Ops!",
              icon: "error",
              text: "Você não tem permissão para editar este evento!",
              confirmButtonText: "Ok",
            }).then(() => {
              window.location.pathname = "/events";
            });
          }
        })
        .catch(() => {
          Swal.fire({
            title: "Ops!",
            icon: "error",
            text: "Erro ao carregar informações do evento! Você não tem permissão para editar!",
            confirmButtonText: "Ok",
          }).then(() => {
            window.location.pathname = "/establishments";
          });
        })
        .finally(() =>
          document.getElementById("loading").classList.add("esconde")
        );
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (type === "ticket") {
      setCardvalue(0);
    }
  }, [type]);

  const organizationSelected = (organization_id) => {
    setOrganizationId(organization_id || organizationId);
  };

  const address = (data) => {
    setLocation({
      ...location,
      [data.target.name]: data.target.value,
    });
  };

  return (
    <>
      <PageHeader
        title="Configuração A&B"
        text={
          establishmentId ? "Editar Painel A&B" : "Cadastrar novo Painel A&B"
        }
      ></PageHeader>
      <Loading title="aguarde..." />

      <div
        id="register-establishment"
        className="container-fluid mt-4"
        style={{ paddingBottom: "60px" }}
      >
        <div className="col-12">
          <div className="card">
            <div className="card-header container-register-user">
              <h4 className="card-header-title">1. Dados básicos</h4>
            </div>

            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <label>Nome</label>
                  <input
                    type="text"
                    placeholder="Nome do estabelecimento"
                    className="form-control"
                    name="name"
                    value={nome || ""}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <DatePicker
                    leftIcon
                    label={t("components:datepicker.startDate")}
                    labelClassName={"none"}
                    value={startDate}
                    showTimeSelect
                    minDate={new Date()}
                    onChange={(value) => setStartDate(value)}
                    placeholderText={t("components:datepicker.startDate")}
                  />
                </div>
              </div>
              <div className="row pt-3">
                <div className="col-md-3">
                  <label>Nome do endereço</label>
                  <input
                    type="text"
                    placeholder="Nome do endereço"
                    className="form-control"
                    name="locationName"
                    value={location.locationName || ""}
                    onChange={address}
                  />
                </div>
                <div className="col-md-5">
                  <label>Endereço</label>
                  {gmapsLoaded && (
                    <GooglePlacesAutocomplete
                      initialValue={location.address}
                      required={true}
                      inputClassName="form-control"
                      placeholder="Buscar endereço"
                      onSelect={({ description }) => {
                        setLocation({
                          ...location,
                          address: description,
                        });
                      }}
                      autocompletionRequest={{
                        componentRestrictions: {
                          country: ["br"],
                        },
                      }}
                    />
                  )}
                </div>
                <div className="col-md-2">
                  <label>Número</label>
                  <input
                    type="text"
                    placeholder="Número"
                    className="form-control"
                    name="number"
                    value={location.number !== null ? location.number : ""}
                    onChange={address}
                  />
                </div>
                <div className="col-md-2">
                  <label>Complemento</label>
                  <input
                    type="text"
                    placeholder="Complemento"
                    className="form-control"
                    name="complement"
                    value={
                      location.complement !== null ? location.complement : ""
                    }
                    onChange={address}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-header">
              <h4 className="card-header-title">
                2. Formas de pagamento
                <span className="tips">
                  <FontAwesomeIcon icon={faInfoCircle} />
                  <div className="tips-content">
                    Formas de pagamento padrão.
                  </div>
                </span>
              </h4>
            </div>

            <div className="card-body">
              <div className="custom-input custom-checkbox row mb-2">
                {posTypePayments.map((item, i) => (
                  <div
                    key={item.id}
                    className="col-6 col-sm-4 col-lg-3 col-xl-2 mb-2"
                  >
                    <div
                      className={
                        posTypes.includes(item.id)
                          ? "btnClass active"
                          : "btnClass"
                      }
                      onClick={() => handlePaymentType(item.id, "pos")}
                    >
                      <PaymentButtons
                        method={item.raw_method}
                        name={item.name}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <hr></hr>
              <h4 className="card-header-title">
                Formas de pagamento personalizadas
              </h4>

              <div className="custom-input custom-checkbox row mt-4 mb-2">
                {posTypePaymentsUser.map((item) => (
                  <div
                    key={item.id}
                    className="col-6 col-sm-4 col-lg-3 col-xl-2 mb-2 btnGroup"
                  >
                    <div
                      className={
                        posTypes.includes(item.id)
                          ? "btnClass active"
                          : "btnClass"
                      }
                      onClick={() => handlePaymentType(item.id, "pos")}
                    >
                      <PaymentButtons
                        method={item.raw_method}
                        name={item.name + " (dinheiro) "}
                      />
                    </div>
                    <FontAwesomeIcon
                      icon={faTimesCircle}
                      className="payment-delete"
                      onClick={() => deletePaymentUser(item.id)}
                    />
                  </div>
                ))}
              </div>

              <hr></hr>
              <h4 className="card-header-title">
                Cadastrar forma de pagamento personalizada
              </h4>

              <div className="row mt-4">
                <div className="col-md-8 mb-2">
                  <input
                    type="text"
                    placeholder="Insira o nome da sua forma de pagamento"
                    className="form-control"
                    name="UserPay"
                    value={insertPaymentUser || ""}
                    onChange={(event) =>
                      setInsertPaymentUser(event.target.value)
                    }
                    disabled={click}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        inserirFormaPagamentoUsurario();
                      }
                    }}
                  />
                </div>

                <div className="col-md-4 mb-2">
                  <button
                    disabled={click}
                    className="btn btn-secondary"
                    onClick={inserirFormaPagamentoUsurario}
                  >
                    cadastrar
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-header container-register-user">
              <h4 className="card-header-title">3. Configurações A/B</h4>
            </div>

            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <label>Tipo</label>
                  <select
                    required
                    className="form-control"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option value="">Escolha tipo</option>
                    <option value="ticket">Ticket</option>
                    <option value="cashless-pre">Cashless Pré-Pago</option>
                    <option value="cashless-pos">Cashless Pós-Pago</option>
                  </select>
                </div>

                <div className="col-md-6 mb-2">
                  <ImageFileUpload
                    id="printImage"
                    image={printImage}
                    label="Logo de impressão (preto e branco)"
                    loading={loadingPrintImage}
                    onChange={(image, base64, file) => {
                      handleUploadFile(file);
                    }}
                    placeholder="Selecione uma imagem"
                  />
                  <span className="upload-desc text-small">
                    A dimensão recomendada é de 240 x 240
                  </span>
                </div>
              </div>
              {type === "" ? (
                ""
              ) : type === "ticket" ? (
                <div className="col-12">
                  <div className="row mt-3">
                    <div className="col-md-6">
                      <label>Imprimir QRCode no ticket?</label>
                      {enableQrCode !== undefined && (
                        <div className="custom-control custom-switch col-md-6">
                          <input
                            id="enableQrCode"
                            type="checkbox"
                            className="custom-control-input"
                            name="enableQrCode"
                            defaultChecked={enableQrCode}
                            onChange={() =>
                              setEnableQrCode(enableQrCode ? 0 : 1)
                            }
                          ></input>
                          <label
                            className="custom-control-label"
                            htmlFor="enableQrCode"
                          ></label>
                        </div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label>Tipo de impressão do ticket</label>
                      <select
                        required={type === "ticket"}
                        className="form-control"
                        value={printTicketType || ""}
                        onChange={(e) => setPrintTicketType(e.target.value)}
                      >
                        <option value="">Escolha tipo de impressão</option>
                        <option value="simple">Simples</option>
                        <option value="grouped">Agrupada</option>
                      </select>
                    </div>
                  </div>
                  <div className="row mt-3">
                    <div className="col-md-6">
                      <label>Habilitar gorjeta?</label>
                      {enableTip !== undefined && (
                        <div className="custom-control custom-switch col-md-6">
                          <input
                            id="enableTip"
                            type="checkbox"
                            className="custom-control-input"
                            name="enableTip"
                            defaultChecked={enableTip}
                            onChange={() => setEnableTip(enableTip ? 0 : 1)}
                          ></input>
                          <label
                            className="custom-control-label"
                            htmlFor="enableTip"
                          ></label>
                        </div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label>Imposto sobre o pedido</label>

                      <NumberFormat
                        suffix="%"
                        decimalScale={1}
                        allowNegative={false}
                        fixedDecimalScale={true}
                        value={tax}
                        className="form-control"
                        onValueChange={({ floatValue }) => setTax(floatValue)}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="row mt-3">
                  <div className="col-md-6">
                    <div className="row">
                      <div className="col-md-6">
                        <label>Imprimir recibo cashless?</label>
                        {printCashlessReceipt !== undefined && (
                          <div className="custom-control custom-switch">
                            <input
                              id="printCashlessReceipt"
                              type="checkbox"
                              className="custom-control-input"
                              name="printCashlessReceipt"
                              defaultChecked={printCashlessReceipt}
                              onChange={() =>
                                setPrintCashlessReceipt(
                                  printCashlessReceipt ? 0 : 1
                                )
                              }
                            />
                            <label
                              className="custom-control-label"
                              htmlFor="printCashlessReceipt"
                            />
                          </div>
                        )}
                      </div>
                      <div className="col-md-6">
                        <span>Informações solicitadas no cartão</span>
                        <div className="row mb-2">
                          <div
                            className={`col mt-1 btnClass ${activeCheck.name}`}
                            onClick={() => {
                              selectedInfosCard("Nome");
                              if (activeCheck.name === "active") {
                                SetActiveCheck({
                                  ...activeCheck,
                                  name: "",
                                });
                              } else {
                                SetActiveCheck({
                                  ...activeCheck,
                                  name: "active",
                                });
                              }
                            }}
                          >
                            <PaymentButtons method="Nome" name="Nome" />
                          </div>
                          <div
                            className={`col mt-1 btnClass ${activeCheck.document}`}
                            onClick={() => {
                              selectedInfosCard("CPF");
                              if (activeCheck.document === "active") {
                                SetActiveCheck({
                                  ...activeCheck,
                                  document: "",
                                });
                              } else {
                                SetActiveCheck({
                                  ...activeCheck,
                                  document: "active",
                                });
                              }
                            }}
                          >
                            <PaymentButtons method="CPF" name="CPF" />
                          </div>
                          <div
                            className={`col mt-1 btnClass ${activeCheck.telephone}`}
                            onClick={() => {
                              selectedInfosCard("Telefone");
                              if (activeCheck.telephone === "active") {
                                SetActiveCheck({
                                  ...activeCheck,
                                  telephone: "",
                                });
                              } else {
                                SetActiveCheck({
                                  ...activeCheck,
                                  telephone: "active",
                                });
                              }
                            }}
                          >
                            <PaymentButtons method="Telefone" name="Telefone" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label>Custo Cartão Cashless</label>
                    <input
                      value={card_value || ""}
                      name="cost"
                      placeholder="R$ 00.00"
                      className="form-control"
                      onChange={(e) => updateCurrency(e)}
                    />
                  </div>
                </div>
              )}
              <div className="row mt-3">
                <div className="form-group col-md-4">
                  <label>Organização</label>
                  <OrganizationsInput
                    defaultValue={organizationName}
                    menuPlacement="top"
                    callBack={organizationSelected}
                  />
                </div>
                <div className="col-md-4 mb-2">
                  <label>Parcelamento máximo (cartão de crédito)</label>
                  <NumberFormat
                    allowNegative={false}
                    value={maxInstallments}
                    className="form-control"
                  />
                </div>
                <div className="col-md-4 mb-2">
                  <label>Taxa de juros do parcelamento (a.m.)</label>

                  <NumberFormat
                    suffix="%"
                    decimalScale={1}
                    allowNegative={false}
                    fixedDecimalScale={true}
                    value={interestRate}
                    className="form-control"
                    onValueChange={({ floatValue }) =>
                      setInterestRate(floatValue)
                    }
                    disabled={user.is_admin ? false : true}
                  />
                </div>
              </div>
            </div>
          </div>
          {establishmentId && (
            <Card header="4.Colaboradores vinculados" className="mt-4">
              <div className="card-body">
                <div className="row justify-content-end">
                  <div className="col-md-3">
                    <button
                      onClick={() => setShowCollaboratorModal(true)}
                      className="btn btn-outline-primary w-100"
                    >
                      Adicionar colaborador
                    </button>
                  </div>
                </div>
                <div className="row">
                  <div className="card-body">
                    {collaborators.length === 0 /*&& !loadingCollaborators*/ ? (
                      <div class="text-center">
                        <h6 className="mb-0 mt-2">
                          Nenhum colaborador foi adicionado.
                        </h6>
                      </div>
                    ) : (
                      <>
                        <div className="mt-2 mb-2 row justify-content-between">
                          <div className="col-6 col-md-5">
                            <h6>Nome</h6>
                          </div>
                          <div className="col-md-5 hidden-mobile">
                            <h6>Email</h6>
                          </div>
                          <div className="col-6 col-md-2 text-right">
                            <h6>Ações</h6>
                          </div>
                        </div>

                        {collaborators.map((collaborator) => (
                          <div
                            key={collaborator.id}
                            className="producer-row row"
                          >
                            <div className="col-lg-5 col-10 producer-info">
                              <b>
                                {collaborator.first_name +
                                  " " +
                                  collaborator.last_name}
                              </b>
                            </div>
                            <div className="col-5 hidden-mobile">
                              {collaborator.email}
                            </div>
                            <div className="col-2">
                              <div className="row d-flex justify-content-end mr-2">
                                <button
                                  className="btn-table"
                                  data-tip="Deletar colaborador"
                                  onClick={() =>
                                    handleRemoveCollaborator(collaborator.id)
                                  }
                                >
                                  <FontAwesomeIcon icon={faTrashAlt} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
        <div className="box-button">
          <button
            className="btn btn-primary col-md-3 c3"
            onClick={registerEsta}
          >
            {establishmentId ? "Salvar" : "Cadastrar"}
          </button>
        </div>
      </div>
      {establishmentId && (
        <CollaboratorModal
          show={showCollaboratorModal}
          eventId={establishmentId}
          onClose={() => setShowCollaboratorModal(false)}
          onSuccess={handleCollaboratorSuccess}
          onError={handleCollaboratorError}
        />
      )}
    </>
  );
};

export default BarConfig;
