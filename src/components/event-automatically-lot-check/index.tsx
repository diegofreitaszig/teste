import React, { useState } from "react";
import styled from "styled-components";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";

import ToggleSwitch from "components/toggleSwitch";

import NewApi from "services/NewApi";
import { breakPoints } from "services/breakPoints";

interface Props {
  checked: boolean;
  eventId: string;
  onChange: (checked: boolean) => void;
}

const EventAutomaticallyLotCheck: React.FC<Props> = ({
  checked,
  eventId,
  onChange,
}) => {
  const [check, setCheck] = useState(checked || false);
  const { t } = useTranslation("tickets");

  const handleSwitchToggle = () => {
    const newState = !check;

    setCheck(newState);

    NewApi.put(`/events/${eventId}`, {
      automatically_turns_lots: newState ? 1 : 0,
    })
      .then(() => onChange(newState))
      .catch(() => {
        setCheck(check);

        Swal.fire({
          title: t("configuration.lots.attention"),
          icon: "error",
          text: t("configuration.lots.error"),
          confirmButtonText: "Ok",
        });
      });
  };

  return (
    <LotCheckContainer
      className="container-fluid"
      style={{ padding: "24px 0 16px" }}
    >
      <ToggleSwitch
        checked={check}
        onColor="#1C70E9"
        onChange={handleSwitchToggle}
      />

      <LotCheckLabel className="ml-2" style={{ width: "100%" }}>
        {t("configuration.lots.turningLots")}
      </LotCheckLabel>
    </LotCheckContainer>
  );
};

const LotCheckContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;

  @media ${breakPoints.desktop720p} {
    justify-content: flex-start;
  }
`;

const LotCheckLabel = styled.span`
  font-family: "Lato";
  font-size: 0.9rem;
  font-weight: 400;
  line-height: 1.313rem;
  letter-spacing: 0px;
`;

export default EventAutomaticallyLotCheck;
