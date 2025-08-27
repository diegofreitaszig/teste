import Loading from "components/loading";
import React, { Fragment, useEffect, useState } from "react";
import New_api from "services/NewApi";
import "./styles.css";
import { useTranslation } from "react-i18next";
import PageHeader from "components/v2/PageHeader";

export default function AuditDetailedSales() {
  const isWhitelabel = Number(import.meta.env.VITE_IS_WHITELABEL);
  const { t } = useTranslation(["audit", "global"]);

  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const params = {
      resource: { dashboard: 539 },
      params: {},
    };

    New_api.post(`/embeded/generate-url`, params).then((res) => {
      setLoading(false);
      setUrl(res.data);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Fragment>
      {!isWhitelabel && (
        <Fragment>
          <PageHeader
            title={t("sales.header.title")}
            subtitle={t("sales.header.text")}
            className="bg-white"
          />
          {loading ? (
            <Loading title={t("global:loadingText")} />
          ) : (
            <Fragment>
              <div className="container-fluid mt-3">
                <div className="row">
                  <div className="col-12">
                    <div className="d-flex justify-content-center">
                      <div className="w-100">
                        <iframe
                          title="salesDetails"
                          id="salesDetails"
                          src={url}
                          style={{
                            border: 0,
                            width: "100%",
                            height: "calc(100vh - 162px)",
                          }}
                          allowFullScreen
                          allowTransparency
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Fragment>
          )}
          <div className="fixed-bottom">
            <div className="remove-metabase-bottom"></div>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
}
