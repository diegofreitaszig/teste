import api from "services/api";

export const verifyTransferEligibility = async ({
  end_date,
  event_status,
  organization_id,
  userId,
  isAdmin,
  disableButton,
}: {
  end_date: string;
  event_status: string;
  organization_id: string;
  userId: string;
  isAdmin: boolean;
  disableButton: () => void;
}) => {
  const today = new Date();
  const eventEndDate = new Date(end_date);
  const isEventFinished = event_status !== "ativo" && event_status !== "adiado";

  if (isAdmin) {
    return;
  }

  if (isEventFinished) {
    disableButton();
    return;
  }

  if (today >= eventEndDate) {
    disableButton();
    return;
  }

  const {
    data: {
      organization: { producer },
    },
  } = await api.get(`/organization/show/${organization_id}`);

  if (producer.user_id !== userId) {
    disableButton();
  }
};
