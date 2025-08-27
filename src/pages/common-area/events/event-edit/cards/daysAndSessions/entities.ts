/* eslint-disable no-redeclare */

import {
  EventSession,
  IdType,
} from "pages/common-area/events/event-create/types";
import New_api from "services/NewApi";

export class EventSessionsManager {
  props: EventSessionsManager.ContructorParams;
  constructor(params: EventSessionsManager.ContructorParams) {
    this.props = params;
  }

  toJSON() {
    return {
      ...this.props,
    };
  }

  async updateEvent() {
    await New_api.post(
      `events/${this.props.eventId}/update-dates`,
      this.toJSON()
    );
  }
}

export class SessionUpdater {
  props: SessionUpdater.ContructorParams;
  constructor(params: SessionUpdater.ContructorParams) {
    this.props = params;
  }

  toJSON() {
    const { endDate, eventData, startDate, ticketTypes } = this.props;
    return {
      eventId: eventData.id,
      eventStartDate: eventData.startDate,
      eventEndDate: eventData.endDate,
      eventSalesEndOffset: eventData.salesEndOffset,
      eventTimezone: eventData.timezone,
      startDate,
      endDate,
      ticketTypes,
    };
  }

  async updateSession() {
    await New_api.put(`sessions/${this.props.sessionId}`, this.toJSON());
  }
}

export class SessionCreator {
  props: SessionCreator.ContructorParams;
  constructor(params: SessionCreator.ContructorParams) {
    this.props = params;
  }

  toJSON() {
    const { eventData, createdSessions } = this.props;
    return {
      eventId: eventData.id,
      eventStartDate: eventData.startDate,
      eventEndDate: eventData.endDate,
      eventSalesEndOffset: eventData.salesEndOffset,
      eventTimezone: eventData.timezone,
      sessions: createdSessions.map((session) => ({
        ...session,
        eventStartDate: eventData.startDate,
        eventEndDate: eventData.endDate,
        ticketTypes: session.sectors.flatMap((sector) =>
          sector.lots.flatMap((lot) =>
            lot.ticketTypes.map((ticket) => ({
              ...ticket,
              enabled: ticket.isSelected,
            }))
          )
        ),
      })),
    };
  }

  async createSession() {
    await New_api.post(
      `events/${this.props.eventData.id}/sessions`,
      this.toJSON()
    );
  }
}

export namespace SessionCreator {
  type EventData = {
    id: number;
    startDate: Date;
    endDate: Date;
    timezone: string;
    salesEndOffset: number;
  };
  export type ContructorParams = {
    eventData: EventData;

    createdSessions: EventSession[];
  };
}

export namespace SessionUpdater {
  type EventData = {
    id: number;
    startDate: Date;
    endDate: Date;
    timezone: string;
    salesEndOffset: number;
  };
  export type ContructorParams = {
    eventData: EventData;
    sessionId: number;
    startDate: Date;
    endDate: Date;
    ticketTypes: number[];
  };
}

// eslint-disable-next-line
export namespace EventSessionsManager {
  export type ContructorParams = {
    eventId: IdType;
    startDate: Date;
    endDate: Date;
    timezone: string;
    hasSessions: boolean;
    salesEndOffset: number;
    createdSessions: EventSession[];
    oldSessions: EventSession[];
    deletedSessions: IdType[];
  };
}
