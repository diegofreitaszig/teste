import AlertBanner from "components/v2/AlertBanner";
import React, { createContext, useContext, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";

import { SessionCard } from "components/sessions-card";
import { formatDate, LanguageOptions } from "utils/date-helper";

import Drawer from "components/v2/Drawer";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
`;

const DrawerContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  gap: 1rem;
  overflow-y: auto;
  margin-bottom: 56px;

  .sessions-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 100%;
  }
  .badge-content {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .badge-text {
    margin: 0;
    color: #171719;
    font-family: Lato;
    font-weight: 400;
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0px;
  }
  .badge-span {
    margin: 0;
    color: #171719;
    font-family: Lato;
    font-weight: 700;
    font-size: 14px;
    line-height: 150%;
    letter-spacing: 0px;
  }
`;

const DateTitle = styled.h2`
  color: var(--text-heading, #171719);
  margin: 0;
  /* base/label/sm */
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 21px */
`;

type Session = {
  id: number;
  startTime: Date;
  endTime: Date;
  linkedLotsAmount: number;
  linkedTicketsAmount: number;
};

type Props = {
  data?: {
    date: Date;
    sessions: Session[];
  }[];
  onClick?: (session: Session) => void;
  loading?: boolean;
  name?: string;
  type?: "lot" | "ticket";
};

const TicketSessionsDrawer = ({
  data,
  onClick,
  open,
  close,
  loading = false,
  name,
  type,
}: Props & { open: boolean; close: () => void }) => {
  const {
    t,
    i18n: { language },
  } = useTranslation("tickets");

  const sessionsAmount = useMemo(() => {
    return data?.reduce((acc, item) => acc + item.sessions.length, 0) || 0;
  }, [data]);

  const sortedData = useMemo(() => {
    return data?.sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [data]);

  return (
    <Drawer
      open={open}
      onClose={close}
      isLoading={loading}
      header={t("linkedSessionsDrawer.title")}
    >
      <Container>
        <DrawerContent>
          {sortedData && (
            <>
              <AlertBanner>
                <p className="badge-text">
                  {type === "lot"
                    ? t("linkedSessionsDrawer.lot")
                    : t("linkedSessionsDrawer.ticket")}{" "}
                  <span className="badge-span">{name}</span>{" "}
                  {t("linkedSessionsDrawer.alert")}{" "}
                  <span className="badge-span">{sessionsAmount}</span>{" "}
                  {t("linkedSessionsDrawer.alert2")}
                </p>
              </AlertBanner>
              {sortedData.map((item) => (
                <div key={item.date.toString()} className="sessions-container">
                  <DateTitle>
                    {formatDate(item.date, language as LanguageOptions)}
                  </DateTitle>
                  {item.sessions.map((session) => (
                    <SessionCard
                      key={session.id}
                      endTime={session.endTime}
                      linkedLotsAmount={session.linkedLotsAmount}
                      linkedTicketsAmount={session.linkedTicketsAmount}
                      startTime={session.startTime}
                      onClick={() => {
                        onClick && onClick(session);
                      }}
                    />
                  ))}
                </div>
              ))}
            </>
          )}
        </DrawerContent>
      </Container>
    </Drawer>
  );
};

type ContextProps = (props: Props) => void;

const context = createContext({} as ContextProps);

const initialState: Props = {
  data: [],
  onClick: () => {},
  type: "lot",
};

export const TicketSessionsDrawerProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [props, setProps] = useState<Props>(initialState);
  const [open, setOpen] = useState(false);

  const drawer = (props: Props) => {
    setOpen(true);
    setProps(props);
  };

  return (
    <context.Provider value={drawer}>
      {children}
      <TicketSessionsDrawer
        {...props}
        open={open}
        close={() => {
          setOpen(false);
          setProps(initialState);
        }}
      />
    </context.Provider>
  );
};

export const useTicketSessionsDrawer = () => {
  return useContext(context);
};
