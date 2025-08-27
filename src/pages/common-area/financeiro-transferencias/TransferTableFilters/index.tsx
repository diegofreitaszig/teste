import React, { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";

import Input from "components/v2/Input";
import NewSelect from "components/newSelect";
import ButtonContained from "components/buttonContained";

import { transferDestiny } from "services/constants";

import New_api from "services/NewApi";

import Download2 from "assets/icons/download2.svg?react";
import Search from "assets/icons/Search.svg?react";

import "./styles.css";

interface Props {
  eventId: string;
  exportInXlxsParams: {
    by_search: string;
    by_status: any[];
    by_destiny: string;
  };
  filterRecipientOrEvent: (e: React.ChangeEvent<HTMLInputElement>) => void;
  filterStatus: (e: any[]) => void;
  filterDestiny: (e: string) => void;
  originalStatusList: any[];
}

const TransferTableFilters = ({
  eventId,
  exportInXlxsParams,
  filterRecipientOrEvent,
  filterStatus,
  filterDestiny,
  originalStatusList,
}: Props) => {
  const { t } = useTranslation("transfers");

  const { control } = useForm();

  const exportInXlxs = async () => {
    const response = await New_api.get(
      `/transfers/xlsx${eventId ? `?eventId=${eventId}` : ""}`,
      {
        responseType: "blob",
        params: exportInXlxsParams,
      }
    );

    const href = URL.createObjectURL(response.data);
    const link = document.createElement("a");
    link.href = href;
    link.setAttribute("download", "transferências.xlsx");
    document.body.appendChild(link);
    link.click();
    URL.revokeObjectURL(href);
    document.body.removeChild(link);
  };

  const transferDestinySelection = Object.keys(transferDestiny).map((key) => ({
    value: key,
    label: transferDestiny[key],
  }));

  return (
    <div className="transfer-transactions-filters">
      <Input
        name="searchRecipientOrEvent"
        icon={<Search width={20} height={20} />}
        className="transfer-transactions-input-filter"
        type="text"
        onChange={(e) => filterRecipientOrEvent(e)}
        placeholder={`${t("transfers:inputs.searchPlaceholder")} ${
          !eventId ? t("transfers:inputs.searchPlaceholder2") : ""
        }`}
        control={control}
      />

      <div className="filters-selects">
        <NewSelect
          className="w-100 font-weight-bold"
          classNamePrefix="select"
          placeholder={t("transfers:inputs.selectPlaceholder")}
          options={originalStatusList}
          onChange={filterStatus}
          isMulti
          label={undefined}
        />
      </div>
      <div className="filters-selects">
        <NewSelect
          className="w-100 font-weight-bold"
          classNamePrefix="select"
          placeholder={t("transfers:inputs.selectPlaceholder2")}
          isClearable
          options={transferDestinySelection}
          onChange={filterDestiny}
          label={undefined}
        />
      </div>

      <ButtonContained
        wrapperClassname="export-button"
        className="secondary-outlined select-transfers"
        onClick={() => exportInXlxs()}
        content={
          <Fragment>
            <Download2 stroke="#0050C3" />
            {t("transfers:inputs.exportPlaceholder")}
          </Fragment>
        }
      />
    </div>
  );
};

export default TransferTableFilters;
