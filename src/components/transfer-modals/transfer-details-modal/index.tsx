import { yupResolver } from "@hookform/resolvers/yup";

import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Col, Form, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { FaRegCalendar } from "react-icons/fa";
import styled from "styled-components";

import axios from "axios";
import ApproveButton from "components/approveButton";
import ContainerFluid from "components/containers/container-fluid";
import { DatePicker } from "components/datepicker";
import FileUpload from "components/file-upload";
import RefuseButton from "components/refuseButton";
import SideModal from "components/side-modal";
import TransferInfos from "components/transfer-modals/transfer-infos";
import { destinyKeys, finalityKeys } from "services/constants";
import New_api from "services/NewApi";

import { updateTransferSchema } from "./schema";

const originKeys = {
  ticket: "Ticket",
  "a&b": "A&B",
};

const categoryKeys = {
  advance: "Adiantamento",
  transfer: "Transferência",
};

interface Props {
  show: boolean;
  transfer: any;
  onClose: () => void;
  onRefuse: (data: any, error: any, transactionInfos?: any) => void;
  onApprove: (data: any, error: any, transactionInfos?: any) => void;
  currency: string;
  currencySymbol: string;
  defaultEventOrgInfo: any;
  statusList: any[];
  transactionStatus: any;
  handleTransactionStatus: (status: string, transferInfos: any) => void;
  statusOptionsListBuilder: (status: string) => void;
  setSelectedTransfer: (transfer: any) => void;
}

export default function TransferDetailsModal({
  show,
  transfer,
  onClose,
  onRefuse,
  onApprove,
  currency,
  currencySymbol,
  defaultEventOrgInfo,
  statusList,
  transactionStatus,
  handleTransactionStatus,
  statusOptionsListBuilder,
  setSelectedTransfer,
}: Props) {
  const { t } = useTranslation("transfers");

  const [transactionInfos, setTransactionInfos] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [justificationArchive, setJustificationArchive] = useState(null);
  const [customTransfer, setCustomTransfer] = useState<any>(null);
  const {
    reset,
    watch,
    register,
    setValue,
    handleSubmit,
    setFocus,
    formState: { errors },
    clearErrors,
  } = useForm({
    mode: "all",
    defaultValues: {
      status: "",
      receipt: "",
      refuse_reason: "",
      last_updated_status: new Date(),
      origin: transfer?.origin || "",
      destiny: transfer?.destiny || "",
      category: transfer?.category || "",
      finality: transfer?.finality || "",
    },
    resolver: yupResolver(updateTransferSchema),
  });

  const status = watch("status");
  const lastUpdatedStatus = watch("last_updated_status");

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  const handleFormSubmit = (form) => {
    setLoading(true);
    if (form.status === "approve") {
      const data = {
        action: form.status,
        receipt_link: form.receipt,
        last_updated_status: form.last_updated_status,
        origin: form.origin,
        category: form.category,
        finality: form.finality,
        destiny: form.destiny,
        transfer_transaction_status_id:
          transactionInfos?.transfer_transaction_status_id,
      };
      New_api.put(`transfers/${customTransfer?.id ?? ""}/approve`, data)
        .then((result) => onApprove(result.data, null, transactionInfos))
        .catch((error) => onApprove(null, error))
        .finally(() => setLoading(false));
    } else {
      const data = {
        action: "disapprove",
        refunse_reason: form.refuse_reason,
        last_updated_status: form.last_updated_status,
        origin: form.origin,
        category: form.category,
        finality: form.finality,
        destiny: form.destiny,
        transfer_transaction_status_id:
          transactionInfos?.transfer_transaction_status_id,
      };

      New_api.put(`transfers/${customTransfer?.id ?? ""}/disapprove`, data)
        .then((result) => onRefuse(result.data, null, transactionInfos))
        .catch((error) => onRefuse(null, error))
        .finally(() => setLoading(false));
    }
  };

  const handleApproveOrRefuse = (status, infos) => {
    const paid = t("transfers:badges.paid").toUpperCase();
    const denied = t("transfers:badges.denied").toUpperCase();
    const requested = t("transfers:badges.requested").toUpperCase();

    if (status === paid) {
      setValue("status", "approve");
      setTransactionInfos(infos);
    } else if (status === denied) {
      setValue("status", "refuse");
      setTransactionInfos(infos);
    } else {
      if (status === requested) {
        setSelectedTransfer((prevState) => ({
          ...prevState,
          refunse_reason: null,
          receipt_link: null,
        }));
      }
      setValue("status", "");
    }
  };

  useEffect(() => {
    reset({
      status: "",
      receipt: "",
      refuse_reason: "",
      last_updated_status: new Date(),
      origin: "",
      category: "",
      finality: "",
    });
  }, [show, reset]);

  useEffect(() => {
    setCustomTransfer(transfer);

    if (transfer) {
      reset({
        origin: transfer.origin || "",
        category: transfer.category,
        finality: transfer.finality,
      });
    }

    if (transfer?.justification_document_link) {
      const justificationFile = async () => {
        try {
          const { headers } = await axios.get(
            transfer?.justification_document_link
          );
          setJustificationArchive({
            type: `Arquivo-${headers["content-type"].split("/").pop()}`,
            size: `${(Number(headers["content-length"]) / 1024).toFixed(2)} KB`,
          });
        } catch (error) {
          console.error(error);
        }
      };

      justificationFile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transfer]);

  useEffect(() => {
    if (status === "refuse") {
      setFocus("refuse_reason");
    } else if (status === "approve") {
      setFocus("receipt");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  return (
    <SideModal
      show={show}
      title={t("transfers:detailsModal.title")}
      containerClassName="min-vh-100"
      onClose={handleClose}
    >
      {customTransfer && (
        <ContainerFluid className="d-flex flex-column flex-grow-1 justify-content-between">
          <TransferInfos
            currency={currency}
            defaultEventOrgInfo={defaultEventOrgInfo}
            justificationArchive={justificationArchive}
            transactionStatus={transactionStatus}
            handleTransactionStatus={handleTransactionStatus}
            handleApproveOrRefuse={handleApproveOrRefuse}
            statusList={statusList}
            currencySymbol={currencySymbol}
            transfer={customTransfer}
            onClose={handleClose}
            onEditTransfer={setCustomTransfer}
            statusOptionsListBuilder={statusOptionsListBuilder}
          />

          {status && (
            <Form
              className="d-flex flex-column flex-grow-1"
              onSubmit={handleSubmit(handleFormSubmit)}
            >
              <Form.Row>
                <Form.Group as={Col} md="12">
                  <FormLabel>
                    {status === "approve"
                      ? t("transfers:form.aprovalDate")
                      : t("transfers:form.refuseDate")}
                  </FormLabel>

                  <DatePicker
                    showTimeInput
                    placeholderText="Selecione a data e hora"
                    todayButton
                    name="last_updated_status"
                    value={lastUpdatedStatus}
                    maxDate={new Date()}
                    onChange={(date) => setValue("last_updated_status", date)}
                    rightIconChild={
                      <CalendarIcon
                        className={
                          errors.last_updated_status?.message
                            ? "text-danger"
                            : ""
                        }
                      />
                    }
                  />
                  {errors.last_updated_status?.message && (
                    <div className="invalid-feedback d-block">
                      {errors.last_updated_status.message}
                    </div>
                  )}
                </Form.Group>
              </Form.Row>

              <Form.Row>
                <Form.Group as={Col} md={6}>
                  <Form.Label>{t("transfers:form.category")}</Form.Label>
                  <Form.Control
                    as="select"
                    defaultValue={
                      transfer && transfer.category
                        ? Object.keys(categoryKeys).find(
                            (cat) =>
                              cat.toLowerCase() ===
                              transfer.category.toLowerCase()
                          )
                        : ""
                    }
                    onBlur={() => clearErrors("category")}
                    onChange={(cat) => setValue("category", cat.target.value)}
                    isInvalid={!!errors.category?.message}
                  >
                    <option value="" disabled>
                      {t("transfers:form.selectCategory")}
                    </option>
                    {Object.keys(categoryKeys).map((key) => (
                      <option
                        key={key}
                        value={key}
                        selected={key === (transfer?.category || null)}
                      >
                        {categoryKeys[key]}
                      </option>
                    ))}
                  </Form.Control>
                  <Form.Control.Feedback type="invalid">
                    {t(errors.category?.message?.toString())}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group as={Col} md={6}>
                  <Form.Label>{t("transfers:form.origin")}</Form.Label>
                  <Form.Control
                    as="select"
                    defaultValue={
                      transfer && transfer.origin
                        ? Object.keys(originKeys).find(
                            (cat) =>
                              cat.toLowerCase() ===
                              transfer.origin.toLowerCase()
                          )
                        : ""
                    }
                    onBlur={() => clearErrors("origin")}
                    onChange={(val) => setValue("origin", val.target.value)}
                    isInvalid={!!errors.origin?.message}
                  >
                    <option value="" disabled>
                      {t("transfers:form.selectOrigin")}
                    </option>
                    {Object.keys(originKeys).map((key) => (
                      <option
                        key={key}
                        value={key}
                        selected={key === (transfer?.origin || null)}
                      >
                        {originKeys[key]}
                      </option>
                    ))}
                  </Form.Control>
                  <Form.Control.Feedback type="invalid">
                    {t(errors.origin?.message?.toString())}
                  </Form.Control.Feedback>
                </Form.Group>
              </Form.Row>

              <Form.Row>
                <Form.Group as={Col} md={6}>
                  <Form.Label>{t("transfers:form.finality")}</Form.Label>
                  <Form.Control
                    as="select"
                    {...register("finality")}
                    isInvalid={!!errors.finality?.message}
                    defaultValue={
                      transfer && transfer.finality
                        ? Object.keys(finalityKeys).find(
                            (finality) =>
                              finality.toLowerCase() ===
                              transfer.finality.toLowerCase()
                          )
                        : ""
                    }
                    onBlur={() => clearErrors("finality")}
                    onChange={(finality) =>
                      setValue("finality", finality.target.value)
                    }
                  >
                    <option value="" disabled>
                      {t("transfers:form.selectFinality")}
                    </option>
                    {Object.keys(finalityKeys).map((key) => (
                      <option key={key} value={key}>
                        {finalityKeys[key]}
                      </option>
                    ))}
                  </Form.Control>
                  <Form.Control.Feedback type="invalid">
                    {t(errors.finality?.message?.toString())}
                  </Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} md={6}>
                  <Form.Label>{t("transfers:form.destination")}</Form.Label>
                  <Form.Control
                    as="select"
                    {...register("destiny")}
                    isInvalid={!!errors.destiny?.message}
                    defaultValue={
                      transfer && transfer.destiny
                        ? Object.keys(destinyKeys).find(
                            (destiny) =>
                              destiny.toLowerCase() ===
                              transfer.destiny.toLowerCase()
                          )
                        : ""
                    }
                    onBlur={() => clearErrors("destiny")}
                    onChange={(destiny) =>
                      setValue("destiny", destiny.target.value)
                    }
                  >
                    <option value="" disabled>
                      {t("transfers:form.selectDestination")}
                    </option>
                    {Object.keys(destinyKeys).map((key) => (
                      <option key={key} value={key}>
                        {destinyKeys[key]}
                      </option>
                    ))}
                  </Form.Control>
                  <Form.Control.Feedback type="invalid">
                    {t(errors.destiny?.message?.toString())}
                  </Form.Control.Feedback>
                </Form.Group>
              </Form.Row>

              <Form.Row>
                {status === "approve" && (
                  <Form.Group as={Col} md="8">
                    <FormLabel>{t("transfers:form.receipt")}</FormLabel>

                    <FileUpload
                      id="receipt"
                      url=""
                      title={t("transfers:form.fileUpload.title")}
                      label={t("transfers:form.fileUpload.label")}
                      accept="image/jpeg,image/gif,image/png,application/pdf,image/x-eps"
                      buttonTitle={t("transfers:form.fileUpload.buttonTitle")}
                      description={t("transfers:form.fileUpload.description")}
                      containerClassName="mt-2"
                      fileTitle={t("transfers:form.fileUpload.fileTitle")}
                      uploadFolder="transferencias"
                      error={!!errors.receipt?.message}
                      onBlur={() => clearErrors("receipt")}
                      onChange={(url) => setValue("receipt", url)}
                      onLoading={setUploading}
                      register={register}
                    />

                    {errors.receipt?.message && (
                      <div className="invalid-feedback d-block">
                        {t(errors.receipt.message)}
                      </div>
                    )}

                    <Form.Control.Feedback type="invalid">
                      {errors.refuse_reason?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                )}

                {status === "refuse" && (
                  <Form.Group as={Col} md="12">
                    <FormLabel>{t("transfers:form.refuse_reason")}</FormLabel>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      placeholder={t("transfers:form.refuse_placeholder")}
                      {...register("refuse_reason")}
                      isInvalid={!!errors.refuse_reason?.message}
                    />

                    <Form.Control.Feedback type="invalid">
                      {t(errors.refuse_reason?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                )}
              </Form.Row>

              <Row className="justify-content-center align-items-end flex-grow-1 pb-4 pt-2">
                <Col md="6" className="col-12 mt-3">
                  {status === "approve" && (
                    <ApproveButton
                      type="submit"
                      disabled={uploading || loading}
                      title={
                        loading ? t("transfers:form.sendingTransfer") : null
                      }
                    />
                  )}
                  {status === "refuse" && (
                    <RefuseButton
                      type="submit"
                      disabled={uploading || loading}
                      title={
                        loading ? t("transfers:form.sendingTransfer") : null
                      }
                    />
                  )}
                </Col>
              </Row>
            </Form>
          )}
        </ContainerFluid>
      )}
    </SideModal>
  );
}

//------ Styled Components -----//
const FormLabel = styled(Form.Label)`
  color: #8fa5b2 !important;
  font-weight: 400 !important;
  font-size: 13px !important;
`;

const CalendarIcon = styled(FaRegCalendar)`
  /* position: absolute; */
  /* right: 19px; */
  color: #98afbc;
  font-size: 1.1rem;
`;
