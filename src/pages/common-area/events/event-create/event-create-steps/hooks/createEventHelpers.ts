import { useSwal } from "hooks/swal";
import { useCreateEvent } from "pages/common-area/events/event-create/event-create-context";

import { secondStepSchema } from "pages/common-area/events/event-create/event-create-steps/schemas";
import { sectorLotTicketsHelper } from "pages/common-area/events/event-create/helpers";
import { NavigationTab } from "pages/common-area/events/event-create/types";
import { useTranslation } from "react-i18next";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";

export const useCreateEventHelpers = () => {
  const swal = useSwal();
  const { push } = useHistory();
  const { t } = useTranslation("errors");
  const { navigate, setValidationStore, tab, sectorsStore, setSectorsStore } =
    useCreateEvent();

  const getNavigationCallbacks = () => {
    const tabs: Record<
      NavigationTab,
      {
        continueBtnOnClick: () => void | undefined;
        backButtonOnClick: () => void;
      }
    > = {
      publishedEvent: {
        backButtonOnClick: undefined,
        continueBtnOnClick: undefined,
      },
      basicInfo: {
        continueBtnOnClick: () => {
          navigate("description");
        },
        backButtonOnClick: () => {
          swal.warn({
            text: "Deseja realmente sair da criação do evento?",
            cancelButtonText: "Cancelar",
            confirmButtonText: "Sair",
            onConfirm: () => {
              push("/eventos");
            },
          });
        },
      },
      description: {
        backButtonOnClick: () => navigate("basicInfo"),
        continueBtnOnClick: () => {
          navigate("sectors");
          setValidationStore((prev) => ({ ...prev, description: true }));
        },
      },
      sectors: {
        continueBtnOnClick: () => {
          const { success, data, error } =
            secondStepSchema.safeParse(sectorsStore);
          if (success) {
            setValidationStore((prev) => ({ ...prev, sectors: true }));
            const {
              sectorLots,
              sectorTickets,
              sectorLotTickets,
              // @ts-ignore
            } = sectorLotTicketsHelper({
              ...sectorsStore,
              oldData: {
                sectorTickets: sectorsStore.sectorTickets,
                sectorLots: sectorsStore.sectorLots,
              },
            });
            setSectorsStore((prev) => ({
              ...prev,
              sectorTickets,
              sectorLots,
              sectorLotTickets,
            }));
            if (data.sectors.length <= 1) {
              navigate("pricesAndAmount");
            } else {
              navigate("salesSettings");
            }
          } else {
            toast.error(t(error.issues[0].message));
          }
        },
        backButtonOnClick: () => navigate("description"),
      },
      salesSettings: {
        continueBtnOnClick: () => {
          navigate("pricesAndAmount");
        },
        backButtonOnClick: () => navigate("sectors"),
      },
      pricesAndAmount: {
        continueBtnOnClick: () => {
          navigate("daysAndSessions");
          setValidationStore((prev) => ({ ...prev, pricesAndAmount: true }));
        },
        backButtonOnClick: () => {
          if (sectorsStore.sectorLots.length <= 1) {
            navigate("sectors");
          } else {
            navigate("salesSettings");
          }
        },
      },
      daysAndSessions: {
        continueBtnOnClick: () => {},
        backButtonOnClick: () => {
          navigate("pricesAndAmount");
        },
      },
    };
    return tabs[tab];
  };

  return {
    getNavigationCallbacks,
  };
};
