import { faInfoCircle, faTimesCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ButtonDashed from "components/buttonDashed";
import { MyDropzone } from "components/dropzone";
import PhoneNumber from "components/input-phone-number";
import OrganizationsInput from "components/organizations-input";
import SponsorCard from "components/sponsorCard";
import React, { useEffect, useState } from "react";
import { Button, InputGroup } from "react-bootstrap";
import { isValidPhoneNumber } from "react-phone-number-input/max";
import Swal from "sweetalert2";
// Providers
import { channels, currencies, isWhitelabel } from "services/constants";
import New_api from "services/NewApi";
import { UtilsHelper } from "services/utils";
import { ValidationsHelper } from "services/validations";

import AddCircle from "../../../../../../assets/icons/addCircle.svg?react";
import DollarIcon from "../../../../../../assets/icons/dollar-coin-solid.svg?react";
import Landscape from "../../../../../../assets/icons/landscapeIcon.svg?react";
import RecycleBin from "../../../../../../assets/icons/RecycleBin.svg?react";
// Components
import EventCreateHeader from "../../event-create-header";
import SponsorsModal from "./sponsorsModal";

import ControlledEventAddress from "components/controlled-event-location";
import { ErrorTransalation } from "components/error-transalation";
import { GroupHeader } from "components/GroupHeader";
import { Select } from "components/select";
import { useSwal } from "hooks/swal";
import { slugify } from "mask";
import "react-google-places-autocomplete/dist/assets/index.css";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { applyErrorClass } from "utils/apply-error-class";
import { useCreateEvent } from "../../event-create-context";
import { fieldWithoutRef } from "../../field-helper";
import { loadCategories, loadSubcategories } from "./services";
import "./styles.css";

const currenciesOptions = currencies.map(({ formatted, value }, index) => ({
  id: index,
  label: formatted,
  value,
}));

export function validateStep1(data, agreeNoImage) {
  const validContact = "Preencha Contato de suporte ao cliente válido";
  if (!agreeNoImage) {
    return false;
  }
  if (data.event.name.length < 2) {
    toast.error("Digite um nome para o evento.");
    return false;
  }

  if (!data.event.organization_id) {
    toast.error("Favor escolher uma organização.");
    return false;
  }
  if (data.event.categories[0].mainCategory === 0) {
    toast.error("Selecione uma categoria");
    return false;
  }

  if (
    (data.event.categories[0].mainCategory !== 0 &&
      data.event.categories[0].sub.length === 0) ||
    (data.event.categories[1].mainCategory !== 0 &&
      data.event.categories[1].sub.length === 0)
  ) {
    toast.error("Selecione uma subcategoria");
    return false;
  }

  if (data.location.formatted_address === "" && data.event.is_online === 0) {
    toast.error("Selecione um local.");
    return false;
  }
  if (!data.event.link_other && data.event.is_online === 1) {
    toast.error("Favor informar o link de transmissão.");
    return false;
  }
  if (
    data.event.link_other &&
    !ValidationsHelper.isWebLinkValid(data.event.link_other)
  ) {
    toast.error("Favor informar um link de transmissão válido.");
    return false;
  }

  if (!data.dates.start_date || !data.dates.end_date) {
    toast.error("Selecione as datas.");
    return false;
  }

  if (!data.dates.start_hour || !data.dates.end_hour) {
    toast.error("Favor selecionar os horários de início e fim do evento.");
    return false;
  }
  if (!data.dates.sails_limit) {
    toast.error("Favor informar a data limite para vendas.");
    return false;
  }
  if (!data.dates.sails_limit_hour) {
    toast.error(
      "Favor selecionar o horário de encerramento das vendas do evento."
    );
    return false;
  }

  if (!data.event.communication_channel_type) {
    toast.error("Favor selecionar o tipo de contato.");
    return false;
  }
  if (!data.event.communication_channel) {
    toast.error("Preencha Contato de suporte ao cliente.");
    return false;
  }

  if (
    data.event.communication_channel_type === "telephone" &&
    !isValidPhoneNumber(data.event.communication_channel)
  ) {
    toast.error(validContact);
    return false;
  }
  if (
    data.event.communication_channel_type === "email" &&
    !ValidationsHelper.isEmailValid(data.event.communication_channel)
  ) {
    toast.error(validContact);
    return false;
  }
  if (
    data.event.communication_channel_type === "social_media" &&
    !ValidationsHelper.isWebLinkValid(data.event.communication_channel)
  ) {
    toast.error(validContact);
    return false;
  }

  if (!data.event.categories) {
    toast.error("Favor inserir uma categoria");
    return false;
  }

  if (
    data.event.categories[0].mainCategory ===
    data.event.categories[1].mainCategory
  ) {
    toast.error("Favor inserir duas categorias diferentes");
    return false;
  }

  return true;
}

const BasicInformation = (props) => {
  const { formState, navigate, setValidationStore, setFormState, useForm } =
    useCreateEvent();

  const swal = useSwal();

  const [availableSubCategories, setAvailableSubcategories] = useState({
    primary: [],
    secondary: [],
  });

  const isOnlineValue = useForm.watch("basic_info.is_online");
  const isOnline = isOnlineValue === "true" || isOnlineValue === true;
  const [availableCategories, setAvailableCategories] = useState([]);

  const {
    formState: { errors },
    resetField,
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    clearErrors,
    watch,
  } = useForm;

  useEffect(() => {
    loadCategories().then(([error, data]) => {
      if (data) {
        setAvailableCategories(
          data.map((category) => ({ value: category.id, label: category.name }))
        );
      }
    });
  }, []);

  const [eventFormData, setEventFormData] = useState({
    primaryCategorySelected: null,
    primarySubCategoriesSelected: [],
    secondaryCategorySelected: null,
    secondarySubcategoriesSelected: [],
    sponsors: [],
  });

  const { t } = useTranslation();
  const communicationType = watch("basic_info.communication_channel_type");

  useEffect(() => {
    if (Object.keys(errors ?? {}).length > 0) {
      setValidationStore((prev) => ({ ...prev, basicInfo: false }));
      navigate("basicInfo");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errors]);
  const handleAddNewCategory = () => {
    const values = getValues();
    if (
      !!values.basic_info.primary_category?.value &&
      values.basic_info.primary_sub_categories?.length > 0
    ) {
      setFormState((prev) => ({ ...prev, hasNewCategory: true }));
    } else {
      toast.error(
        "Favor adicionar uma categoria com subcategoria antes de criar outra."
      );
    }
  };
  const [stepData, setStepData] = useState({
    event: props.event,
    location: props.location,
    dates: props.dates,
    sponsors: props.sponsors,
  });

  const [status, setStatus] = useState("modal-hidden");

  const [selectedFile] = useState();
  const [selectedThumb] = useState();

  const handleSelectImage = (e, key) => {
    const blob = new Blob([e]);
    const objectUrl = URL.createObjectURL(blob);
    setFormState((prev) => ({
      ...prev,
      [key]: { file: e, previewUrl: objectUrl },
    }));
  };

  const handleDeleteImage = (key) => {
    setFormState((prev) => ({ ...prev, [key]: undefined }));
  };

  useEffect(() => {
    New_api.get("settings/locale").then(({ data: { timezone, currency } }) => {
      setStepData((prevState) => ({
        ...prevState,
        event: {
          ...prevState.event,
          timezone,
          currency,
        },
      }));
    });
  }, []);

  useEffect(() => {
    if (!props.stepCheck) {
      return;
    } else if (props.stepCheck && (!selectedFile || !selectedThumb)) {
      Swal.fire({
        title: "Atenção!",
        icon: "warning",
        showCancelButton: true,
        animation: false,
        text: "Seu evento esta sem imagem de divulgação!",
        confirmButtonText: "Inserir mais tarde",
        cancelButtonText: "Cancelar",
      }).then((result) => {
        if (result.value) {
          props.callBack(stepData, true);
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          props.callBack(stepData, false);
        }

        props.callBack(stepData, false);
      });
    } else {
      props.callBack(stepData, true);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.stepCheck]);

  // Listener para adição de tags
  const pushTag = (e) => {
    if (e.key === "Enter") {
      let tags = stepData.event.tags;
      let currentTag = e.target.value.trim().toLowerCase();
      let index = stepData.event.tags.indexOf(currentTag);
      // Caso a tag seja repetida acende a tag já existente por 2seg
      if (index > -1) {
        let tag = document.getElementById(`tag-${index}`);
        tag.className = "event-tag c3";
        setTimeout(() => {
          tag.className = "event-tag";
        }, 2000);
      } else {
        // Caso contrário adiciona à lista de tags e reseta o input
        if (currentTag.length) {
          tags.push(currentTag);
          setStepData({
            ...stepData,
            event: {
              ...stepData.event,
              tags: tags,
            },
          });
        }
        e.target.value = "";
      }
    }
  };

  const handleSponsorsModal = (status) => {
    if (formState.sponsors?.length < 10) {
      setStatus(status);
    } else {
      Swal.fire({
        title: "Limite de parceiros",
        text: "Existe limite de 10 parceiros. Para adicionar novo parceiro terá que excluir um da listagem.",
        confirmButtonText: "Fechar",
        confirmButtonColor: "#5B4299",
        icon: "warning",
      });
    }
  };

  const sponsorAdd = (newSponsor) => {
    setFormState((prev) => ({
      ...prev,
      sponsors: [
        ...prev.sponsors,
        { order: prev.sponsors.length + 1, ...newSponsor },
      ],
    }));
  };

  const sponsorRemove = (_, sponsorName) => {
    swal.warn({
      text: `Você tem certeza que deseja remover ${sponsorName} da lista de parceiros?`,
      showCancelButton: true,
      confirmButtonText: "Excluir",
      cancelButtonText: "Não",
      onConfirm: () => {
        setFormState((prev) => ({
          ...prev,
          sponsors: prev.sponsors.filter((sp) => sp.name !== sponsorName),
        }));
        swal.success({ text: "Exclusão feita com sucesso!" });
      },
    });
  };

  /**
   *
   * @param {import("../../../types").BasicFields} values
   * @returns
   */
  const onSubmit = async (values) => {
    // if (!basicInfoStore?.images?.banner || !basicInfoStore?.images?.thumb) {
    //   const { isConfirmed } = await swal.warn({
    //     text: "Seu evento esta sem imagem de divulgação!",
    //     confirmButtonText: "Inserir mais tarde",
    //     cancelButtonText: "Cancelar",
    //   });
    //   if (!isConfirmed) {
    //     return;
    //   }
    // }
    // setBasicInfoStore((prev) => ({ ...prev, ...basicInfoMapper(values) }));
    // setValidationStore((prev) => ({ ...prev, basicInfo: true }));
    // navigate("description");
  };

  const handleChangeCategories = async (value, isPrimary = false) => {
    if (isPrimary) {
      setEventFormData((prev) => ({
        ...prev,
        primaryCategorySelected: value.value,
      }));
      const [error, data] = await loadSubcategories(value.value);
      if (error) {
        return;
      }
      setEventFormData((prev) => ({
        ...prev,
        primarySubCategoriesSelected: [],
      }));
      resetField("primary_sub_categories");
      setAvailableSubcategories((prev) => ({
        ...prev,
        primary: data.map((sub) => ({
          value: sub.id,
          label: sub.name,
        })),
      }));
    } else {
      setEventFormData((prev) => ({
        ...prev,
        secondaryCategorySelected: value.value,
      }));
      const [error, data] = await loadSubcategories(value.value);
      if (error) {
        return;
      }
      setAvailableSubcategories((prev) => ({
        ...prev,
        secondary: data.map((sub) => ({
          value: sub.id,
          label: sub.name,
        })),
      }));
    }
  };
  return (
    <React.Fragment>
      <form id="form-basic-info" onSubmit={handleSubmit(onSubmit)}>
        <div className="event-step" id="create-event-1">
          <EventCreateHeader
            text={t("events:createEvent:basicDataDescription")}
          />

          <div className="col-12 pl-0">
            <div className="card mt-0">
              <div className="card-body">
                <GroupHeader
                  title={t("events:createEvent:basicInformation")}
                  tclass="t t-bold"
                  dclass="card-description-black mt-2"
                  description={t(
                    "events:createEvent:basicInformationDescription"
                  )}
                />
                <hr className="hr my-4" />
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label className="form-label">
                      {t("events:createEvent:eventName")}
                    </label>
                    <input
                      className={`form-control inputs ${errors?.basic_info?.event_name?.message && "is-invalid"
                        }`}
                      placeholder={t("events:createEvent:eventName")}
                      {...register("basic_info.event_name")}
                      onKeyUp={(e) => {
                        setValue("basic_info.slug", slugify(e.target.value));
                        clearErrors("basic_info.slug");
                      }}
                      onChange={() => {
                        clearErrors([
                          "basic_info.event_name",
                          "basic_info.slug",
                        ]);
                      }}
                    />
                    {!!errors.basic_info?.event_name?.message && (
                      <small className="text-danger">
                        <ErrorTransalation
                          error={errors.basic_info?.event_name?.message}
                        />
                      </small>
                    )}
                  </div>
                  <div className="form-group col-md-6">
                    <label className="form-label">Slug</label>
                    <span className="tips">
                      <FontAwesomeIcon icon={faInfoCircle} />
                      <div className="tips-content">
                        {t("events:createEvent:salesPage")}
                      </div>
                    </span>
                    <div className="input-group">
                      <div className="input-group-prepend">
                        <span
                          className="input-group-text inputs text-small"
                          id="inputTags"
                        >
                          {import.meta.env.VITE_LINK_EMPRESA}/eventos/
                        </span>
                      </div>
                      <div className="input-wrapper ">
                        <input
                          className={`form-control inputs ${!!errors.basic_info?.slug?.message && "is-invalid"
                            }`}
                          placeholder={t("events:createEvent:eventSlug")}
                          {...register("basic_info.slug")}
                          onChange={() => {
                            clearErrors("basic_info.slug");
                          }}
                        />
                        {!!errors.basic_info?.slug?.message && (
                          <small className="text-danger error-message">
                            <ErrorTransalation
                              error={errors.basic_info?.slug?.message}
                            />
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-4 col-12">
                    <div>
                      <label className="form-label">
                        {t("events:createEvent:vinculatedOrg")}
                      </label>
                      <div className="position-relative">
                        <Controller
                          control={control}
                          name="basic_info.organization"
                          render={({ field }) => {
                            return (
                              <OrganizationsInput
                                callBack={() => {
                                  clearErrors("basic_info.organization");
                                }}
                                field={field}
                                error={
                                  errors?.basic_info?.organization?.message
                                }
                              />
                            );
                          }}
                        />
                        {!!errors.basic_info?.organization?.message && (
                          <small className="text-danger error-message">
                            <ErrorTransalation
                              error={errors.basic_info?.organization?.message}
                            />
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-4 col-12">
                    <div>
                      <label className="form-label">
                        {t("events:createEvent:ageGroup")}
                      </label>
                      <input
                        className="form-control"
                        defaultValue={stepData.event.age_range}
                        type="number"
                        {...register("basic_info.age_range")}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          if (value < 0) {
                            setValue("basic_info.age_range", 0);
                            return;
                          } else if (value > 100) {
                            setValue("basic_info.age_range", 100);
                            return;
                          }
                          setValue("basic_info.age_range", value);
                        }}
                      />
                    </div>
                  </div>
                  <div className="form-group col-md-4 col-12">
                    <label className="form-label">
                      {t("events:createEvent:coin")}
                    </label>
                    <InputGroup>
                      <InputGroup.Prepend>
                        <InputGroup.Text>
                          <DollarIcon />
                        </InputGroup.Text>
                      </InputGroup.Prepend>
                      <Controller
                        control={control}
                        name="basic_info.currency"
                        render={({ field }) => {
                          return (
                            <Select
                              className="col p-0"
                              options={currenciesOptions}
                              error={errors?.basic_info?.currency?.message}
                              placeholder={t("events:createEvent:coin")}
                              {...fieldWithoutRef(field)}
                              styles={{
                                control: () => ({
                                  borderRadius: "0 0.375rem 0.375rem 0",
                                }),
                              }}
                              errorClassName="error-message"
                              onChange={(e) => {
                                clearErrors("basic_info.currency");
                                field.onChange(e);
                              }}
                            />
                          );
                        }}
                      />
                    </InputGroup>
                  </div>
                  <div className="form-group col-md-12 col-12">
                    <GroupHeader
                      description={t(
                        "events:createEvent:privateBoxDescription"
                      )}
                      dclass="card-description-black mt-2"
                    />

                    <div className="form-check form-check-inline">
                      <div className="form-check form-check-inline">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          {...register("basic_info.is_private")}
                        />
                        <label className="form-check-label" htmlFor="public">
                          {t(
                            "events:eventEdit:salesSettings:visibility:privateText"
                          )}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-row mt-4">
                  <div className="form-group col">
                    <GroupHeader
                      title={t("events:createEvent:categorization")}
                      tclass="t t-mid"
                      description={t(
                        "events:createEvent:categorizationDescription"
                      )}
                      dclass="card-description-black mt-2"
                      hr
                    />
                    <div className="form-row">
                      <div className="form-group col-md-6">
                        <label className="form-label">
                          {t("events:createEvent:selectCategory")}
                        </label>
                        <Controller
                          name="basic_info.primary_category"
                          control={control}
                          render={({ field }) => {
                            const { ref, ...rest } = field;
                            return (
                              <Select
                                {...rest}
                                label={t("events:createEvent:selectCategory")}
                                placeholder={t(
                                  "events:createEvent:selectCategories"
                                )}
                                options={availableCategories}
                                onChange={(e) => {
                                  handleChangeCategories(e, true);
                                  field.onChange(e);
                                  clearErrors("basic_info.primary_category");
                                }}
                                error={
                                  errors?.basic_info?.primary_category?.message
                                }
                              />
                            );
                          }}
                        />
                      </div>
                      <div className="form-group col-md-6">
                        <label className="form-label">
                          {t("events:createEvent:selectSubcategory")}
                        </label>
                        <Controller
                          name="basic_info.primary_sub_categories"
                          control={control}
                          render={({ field }) => {
                            return (
                              <Select
                                {...fieldWithoutRef(field)}
                                error={
                                  errors?.basic_info?.primary_sub_categories
                                    ?.message
                                }
                                label={t(
                                  "events:createEvent:selectSubcategory"
                                )}
                                placeholder={t(
                                  "events:createEvent:selectSubCategories"
                                )}
                                options={availableSubCategories.primary}
                                isMulti
                                isDisabled={
                                  !eventFormData.primaryCategorySelected
                                }
                                onChange={(value) => {
                                  if (value.length > 3) {
                                    Swal.fire({
                                      title: "Ops!",
                                      icon: "error",
                                      text: "Máximo de 3 subcategorias",
                                      confirmButtonText: "Ok",
                                    });
                                    return;
                                  }
                                  field.onChange(value);
                                  clearErrors(
                                    "basic_info.primary_sub_categories"
                                  );
                                }}
                              />
                            );
                          }}
                        />
                      </div>
                    </div>
                    {formState.hasNewCategory &&
                      !!eventFormData.primaryCategorySelected && (
                        <div className="form-row">
                          <div className="form-group col-md-6">
                            <label className="form-label">
                              {t("events:createEvent:selectCategory")}
                            </label>
                            <Controller
                              name="basic_info.secondary_category"
                              control={control}
                              render={({ field }) => {
                                return (
                                  <Select
                                    {...fieldWithoutRef(field)}
                                    error={
                                      errors?.basic_info?.secondary_category
                                        ?.message
                                    }
                                    label={t(
                                      "events:createEvent:selectCategory"
                                    )}
                                    placeholder={t(
                                      "events:createEvent:selectCategories"
                                    )}
                                    options={availableCategories.filter(
                                      (cat) =>
                                        cat.value !==
                                        eventFormData.primaryCategorySelected
                                    )}
                                    onChange={(e) => {
                                      handleChangeCategories(e);
                                      field.onChange(e);
                                      clearErrors(
                                        "basic_info.secondary_category"
                                      );
                                    }}
                                  />
                                );
                              }}
                            />
                          </div>
                          <div className="form-group col-md-5">
                            <label className="form-label">
                              {t("events:createEvent:selectSubcategory")}
                            </label>
                            <Controller
                              name="basic_info.secondary_sub_categories"
                              control={control}
                              render={({ field }) => {
                                return (
                                  <Select
                                    {...fieldWithoutRef(field)}
                                    label={t(
                                      "events:createEvent:selectSubcategory"
                                    )}
                                    placeholder={t(
                                      "events:createEvent:selectSubCategories"
                                    )}
                                    error={
                                      errors?.basic_info
                                        ?.secondary_sub_categories?.message
                                    }
                                    options={availableSubCategories.secondary}
                                    isMulti
                                    onChange={(value) => {
                                      if (value.length > 3) {
                                        Swal.fire({
                                          title: "Ops!",
                                          icon: "error",
                                          text: "Máximo de 3 subcategorias",
                                          confirmButtonText: "Ok",
                                        });
                                        return;
                                      }
                                      field.onChange(value);
                                      clearErrors(
                                        "basic_info.secondary_sub_categories"
                                      );
                                    }}
                                  />
                                );
                              }}
                            />
                          </div>
                          <div
                            className="form-group col-md-1"
                            style={{ height: "2.5rem" }}
                          >
                            <label className="form-label remove">Remover</label>
                            <Button
                              variant="outline-primary trash-icon"
                              block
                              onClick={() =>
                                setFormState((prev) => ({
                                  ...prev,
                                  hasNewCategory: false,
                                }))
                              }
                            >
                              <img
                                src={RecycleBin}
                                alt="Delete category icon"
                                className="align-items-center justify-content-center recycle-bin"
                              ></img>
                            </Button>
                          </div>
                        </div>
                      )}
                    {!formState.hasNewCategory && (
                      <div className="col mt-2">
                        <ButtonDashed
                          onClick={handleAddNewCategory}
                          svg={AddCircle}
                          text="Adicionar nova categoria"
                          type="button"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="d-none form-row">
                  <div className="col-md-12 mb-3">
                    <div className="input-group">
                      <div className="input-group-prepend">
                        <span
                          className="input-group-text inputs"
                          id="inputTags"
                        >
                          Tags
                        </span>
                      </div>
                      <input
                        type="text"
                        placeholder={t("events:createEvent:tagsDescription")}
                        className="form-control inputs"
                        id="tags"
                        onKeyUp={pushTag}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-row event-tags">
                  {stepData.event.tags.length > 0 &&
                    stepData.event.tags.map((tag, i) => (
                      <span
                        id={`tag-${i}`}
                        key={`tag-${i}`}
                        className="event-tag"
                      >
                        {tag}{" "}
                        <FontAwesomeIcon
                          className="ml-2"
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            let tags = stepData.event.tags;
                            tags.splice(i, 1);
                            setStepData({
                              ...stepData,
                              event: {
                                ...stepData.event,
                                tags: tags,
                              },
                            });
                          }}
                          icon={faTimesCircle}
                        />
                      </span>
                    ))}
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <div className="form-row">
                  <div className="col">
                    <GroupHeader
                      title={t("events:createEvent:eventImages")}
                      tclass="t t-bold"
                      description={
                        isWhitelabel
                          ? t("events:createEvent:eventImagesDescriptionWL")
                          : t("events:createEvent:eventImagesDescription")
                      }
                      clickableText={
                        !isWhitelabel &&
                        t("events:createEvent:seeHowToCreateImages")
                      }
                      isWhitelabel={isWhitelabel}
                      dclass="card-description-black mt-2"
                      hr
                    />
                    <div className="form-row dropzone">
                      <div className="col-12 col-md-8">
                        <MyDropzone
                          callback={(e) =>
                            handleSelectImage(e, "verticalBanner")
                          }
                          aria-describedby="inputGroupFileAddon01"
                          id="event-banner"
                          deleteCallback={() =>
                            handleDeleteImage("verticalBanner")
                          }
                          title={{
                            text: isWhitelabel
                              ? "Banner"
                              : t("events:createEvent:coverTitle"),
                            class: isWhitelabel ? "t t-img" : "title-banner",
                          }}
                          preview={formState.verticalBanner?.previewUrl}
                          isWhitelabel={isWhitelabel}
                          description={{
                            text: isWhitelabel
                              ? t("events:createEvent:bannerDescriptionWL")
                              : t("events:createEvent:bannerDescription"),
                            class: isWhitelabel ? "d d-img" : "d d-txt",
                          }}
                        />
                      </div>
                      {isWhitelabel ? (
                        <div className="col-12 col-md-3">
                          <MyDropzone
                            callback={(e) => handleSelectImage(e, "thumb")}
                            aria-describedby="inputGroupFileAddon01"
                            title={{ text: "Thumb", class: "t t-img" }}
                            id="event-thumb"
                            deleteCallback={() => handleDeleteImage("thumb")}
                            isWhitelabel={isWhitelabel}
                            description={{
                              text: t("events:createEvent:thumbDescription"),
                              class: "d d-img",
                            }}
                            preview={formState.thumb?.previewUrl}
                          />
                        </div>
                      ) : null}
                    </div>
                    {!isWhitelabel && (
                      <div className="file-info">
                        <div className="icon-wrapper">
                          <Landscape />
                          <span className="font-weight-bold accepted-formats">
                            {t("events:createEvent:acceptedFormats")}
                          </span>
                          <span>
                            {t("events:createEvent:acceptedFormats2")}
                          </span>
                          <span className="separator"> | </span>
                          <span className="font-weight-bold">
                            {t("events:createEvent:maximumSize")}
                          </span>
                          <span>{t("events:createEvent:maximumSize2")}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="card mt-3">
              <div className="card-body">
                <GroupHeader
                  title={t("events:createEvent:eventLocation")}
                  tclass="t t-bold"
                  description={t("events:createEvent:eventLocationDescription")}
                  dclass="card-description-black mt-2"
                  hr
                />

                <div className="form-row col">
                  <GroupHeader
                    description={t(
                      "events:createEvent:eventModalityDescription"
                    )}
                    dclass="card-description-black mt-2"
                  />
                </div>
                <div className="form-row col">
                  <div className="form-group form-check form-check-inline">
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        value={false}
                        id="inlineRadio1"
                        checked={isOnline === false || isOnline === "false"}
                        {...register("basic_info.is_online")}
                        onChange={() => {
                          setValue("basic_info.is_online", false);
                          setFormState((prev) => ({
                            ...prev,
                            isOnline: false,
                          }));
                        }}
                      ></input>
                      <label
                        className="form-check-label"
                        htmlFor="inlineRadio1"
                      >
                        {t("events:createEvent:inPerson")}
                      </label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        value={true}
                        id="inlineRadio2"
                        {...register("basic_info.is_online")}
                        checked={isOnline === true || isOnline === "true"}
                        onChange={() => {
                          setValue("basic_info.is_online", true);
                          setFormState((prev) => ({ ...prev, isOnline: true }));
                        }}
                      ></input>
                      <label
                        className="form-check-label"
                        htmlFor="inlineRadio2"
                      >
                        Online
                      </label>
                    </div>
                  </div>
                </div>

                <hr className="form-row"></hr>
                {isOnline ? (
                  <div className="form-row col pb-2">
                    <div className="form-group col-md-6">
                      <label className="form-label">
                        {t("events:createEvent:transmissionLink")}
                      </label>
                      <input
                        className={`form-control inputs ${applyErrorClass(
                          errors,
                          "link_other"
                        )}`}
                        placeholder="https://www.exemplo.com"
                        {...register("basic_info.link_other")}
                        onChange={() => {
                          clearErrors("basic_info.link_other");
                        }}
                      />
                      {errors.basic_info?.link_other?.message && (
                        <small className="text-danger">
                          <ErrorTransalation
                            error={errors.basic_info?.link_other?.message}
                          />
                        </small>
                      )}
                    </div>
                  </div>
                ) : (
                  <ControlledEventAddress
                    register={register}
                    control={control}
                    errors={errors.basic_info}
                    setValue={setValue}
                    clearErrors={clearErrors}
                    getValues={getValues}
                  />
                )}
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <GroupHeader
                  title={t("events:createEvent:clientSupport")}
                  tclass="t t-bold"
                  description={t("events:createEvent:clientSupportDescription")}
                  dclass="card-description-black mt-2"
                  hr
                />
                <div className="form-row mt-3">
                  <div className="form-group col-md-6">
                    <label className="form-label">
                      {t("events:createEvent:contactType")}
                    </label>
                    <Controller
                      control={control}
                      name="basic_info.communication_channel_type"
                      render={({ field }) => {
                        return (
                          <Select
                            {...fieldWithoutRef(field)}
                            options={channels}
                            components={{
                              IndicatorSeparator: () => null,
                            }}
                            placeholder={t("events:createEvent:select")}
                            error={
                              errors.basic_info?.communication_channel_type
                                ?.message
                            }
                            onChange={(e) => {
                              clearErrors(
                                "basic_info.communication_channel_type"
                              );
                              field.onChange(e);
                            }}
                          />
                        );
                      }}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label className="form-label">
                      {t("events:createEvent:contact")}
                    </label>
                    {communicationType?.value === "telephone" ? (
                      <Controller
                        control={control}
                        name="basic_info.communication_channel"
                        render={({ field }) => {
                          return (
                            <PhoneNumber
                              defaultCountry="BR"
                              placeholder={t(
                                "events:createEvent:telephoneNumber"
                              )}
                              {...field}
                              onChange={(value) => {
                                field.onChange(value);
                                clearErrors("basic_info.communication_channel");
                              }}
                            />
                          );
                        }}
                      />
                    ) : (
                      <>
                        <input
                          className="form-control inputs"
                          style={{ marginBottom: 0 }}
                          disabled={
                            !communicationType?.value &&
                            communicationType?.value !== "telephone"
                          }
                          placeholder={UtilsHelper.typeChannelPlaceholderSelect(
                            communicationType?.value
                          )}
                          {...register("basic_info.communication_channel")}
                          onChange={() => {
                            clearErrors("basic_info.communication_channel");
                          }}
                        />
                      </>
                    )}
                    {!!errors.basic_info?.communication_channel && (
                      <small className="text-danger">
                        <ErrorTransalation
                          error={
                            errors.basic_info?.communication_channel?.message
                          }
                        />
                      </small>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="card mt-3 p-4">
              <GroupHeader
                title={t("events:createEvent:partners")}
                tclass="t t-bold"
                description={t("events:createEvent:partnersDescription")}
                dclass="card-description-black mt-2"
                hr
              />
              <div className="button-sponsors-container">
                <ButtonDashed
                  onClick={() => handleSponsorsModal("modal-show")}
                  svg={AddCircle}
                  text={t("events:createEvent:addPartners")}
                  type="button"
                />
                <div className="sponsor-list-container">
                  {formState.sponsors.map((sponsor) => (
                    <div key={sponsor.id} className="pt-4 px-3">
                      <SponsorCard
                        hasTrashCan
                        sponsor={sponsor}
                        onClickTrash={sponsorRemove}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
      <SponsorsModal
        status={status}
        sponsorsList={formState.sponsors ?? []}
        onClose={handleSponsorsModal}
        callback={sponsorAdd}
      />
    </React.Fragment>
  );
};

export default BasicInformation;
