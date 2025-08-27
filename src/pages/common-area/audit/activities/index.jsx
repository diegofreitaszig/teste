import PageHeader from "components/v2/PageHeader";
import { NewTable, NewTableData, NewTableRow } from "components/newTable";
import React, { Fragment, useState, useEffect } from "react";
import Packages from "assets/icons/packages.svg?react";
import Avatar from "react-avatar";
import New_api from "services/NewApi";
import "./styles.css";
import { useTranslation } from "react-i18next";
import ButtonContained from "components/buttonContained";
import Download2 from "../../../../assets/icons/download2.svg?react";

const COLUMNS = [
  { name: "activities:columns.realizedBy", className: "realizedBy" },
  { name: "activities:columns.activity", className: "activity" },
  { name: "activities:columns.date", className: "date" },
  { name: "activities:columns.permission", className: "permission" },
  { name: "activities:columns.event", className: "event" },
  { name: "activities:columns.organization", className: "organization" },
];

export function AuditActivities() {
  const { t, i18n } = useTranslation("activities");
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [reload, setReload] = useState(false);
  const [paginationConfig, setPaginationConfig] = useState({
    currentPage: 1,
    firstPage: 1,
    lastPage: 1,
    perPage: 25,
    total: 0,
  });

  const getActivitiesData = async () => {
    setIsLoading(true);
    try {
      const { data } = await New_api.get("/audit/activities", {
        params: {
          page: paginationConfig.currentPage,
          per_page: paginationConfig.perPage,
        },
      });

      setActivities(data.data);
      setPaginationConfig(data.meta);
    } catch (error) {
      console.error("Error fetching activities data:", error);
    } finally {
      setIsLoading(false);
      setReload(false);
    }
  };

  useEffect(() => {
    getActivitiesData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reload]);

  const exportInXlxs = async () => {
    const response = await New_api.get(
      "/audit/activities/activities-audits-report.xlsx",
      {
        responseType: "blob",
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

  return (
    <Fragment>
      <PageHeader
        title={t("title")}
        subtitle={t("subtitle")}
        className="bg-white mb-3"
      />

      {activities.length < 1 ? (
        <div
          className="d-flex flex-column justify-content-center align-items-center"
          style={{ marginTop: "80px" }}
        >
          <Packages />
          <h3 className="no-activities-title mb-0">{t("noTitle")}</h3>
          <p className="no-activities-subtitle">{t("noSubtitle")}</p>
        </div>
      ) : (
        <div>
          <div className="d-flex col-12 pl-4 pr-4 w-100 justify-content-end">
            <ButtonContained
              id="activities-export-button"
              className="secondary-outlined select-transfers"
              onClick={() => exportInXlxs()}
              content={
                <Fragment>
                  <Download2 stroke="#0050C3" />
                  {t("export")}
                </Fragment>
              }
            />
          </div>

          <NewTable
            hasPagination={activities.length > 10}
            isLoading={isLoading}
            columns={COLUMNS}
            rows={activities.map(
              (
                {
                  user: { name, picture, email },
                  activityType: { tokenTranslation },
                  createdAt,
                  userProfileType: { tokenTranslation: profile },
                  event: { name: eventName },
                  organization: { name: organizationName },
                },
                index
              ) => (
                <NewTableRow key={index}>
                  <NewTableData>
                    <div className="activities-user-informations">
                      <Avatar
                        maxInitials={2}
                        name={name}
                        size="32"
                        round
                        src={picture}
                      />
                      <div>
                        <p className="activities-user-name">{name}</p>
                        <p className="activities-user-email">{email}</p>
                      </div>
                    </div>
                  </NewTableData>
                  <NewTableData>{t(tokenTranslation)}</NewTableData>
                  <NewTableData>
                    {new Date(createdAt).toLocaleString(i18n.language, {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </NewTableData>
                  <NewTableData>{t(profile)}</NewTableData>
                  <NewTableData className="text-truncate activities-event-name">
                    {eventName ?? "-"}
                  </NewTableData>
                  <NewTableData>{organizationName ?? "-"}</NewTableData>
                </NewTableRow>
              )
            )}
          />
        </div>
      )}
    </Fragment>
  );
}
