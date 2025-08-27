import { EventSession } from "pages/common-area/events/event-create/types";

export type SessionDrawerProps = {
  isOpen: boolean;
  onClose?: () => void 
  ticketData: EventSession;
  handleClose: () => void;
  onSave?: (
    sessionTicket: EventSession,
    shouldReplicateSession?: boolean
  ) => boolean | Promise<boolean>;
  onDelete?: (id: number | string) => void | Promise<void>;
  isFreshNewSession?: boolean;
  dates: {
    maxDate: Date;
    minDate: Date;
    day: Date;
  };
};

export type SessionFormData = {
  startTime: Date;
  endTime: Date;
  endDate: Date;
};