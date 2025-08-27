/**
 * @typedef {Object} Sponsor
 * @property {number} order
 * @property {string} name
 * @property {string} url
 * @property {string} category
 * @property {string} logo_url
 */

/**
 * @typedef {Object} Address
 * @property {string} zip_code
 * @property {string} street
 * @property {string} number
 * @property {string} neighborhood
 * @property {string} city
 * @property {string} state
 * @property {string} name
 * @property {string} complement
 * @property {string} address
 *
 */

/**
 * @typedef {Object} RegistrationEventBasicInfo
 * @property {Object} organization - The organization data.
 * @property {Object} organization.value - The organization value.
 * @property {string} organization.value.id - The organization ID.
 * @property {string} event_name - The name of the event.
 * @property {string} slug - The slug of the event.
 * @property {Object} timezone - The timezone data.
 * @property {string} timezone.value - The timezone value.
 * @property {string} age_range - The age range for the event.
 * @property {boolean} is_private - Whether the event is private.
 * @property {string} start_hour - The start date and time of the event.
 * @property {string} end_hour - The end date and time of the event.
 * @property {string} sales_end_hour - The sales end date and time of the event.
 * @property {Object} communication_channel_type - The communication channel type data.
 * @property {string} communication_channel_type.value - The communication channel type value.
 * @property {boolean} is_online - Whether the event is online.
 * @property {string} description - The description of the event.
 * @property {Object} currency - The currency data.
 * @property {string} currency.value - The currency value.
 * @property {string} communication_channel - The communication channel.
 * @property {Address} address - The address of the event.
 * @property {Object} primary_category - The primary category data.
 * @property {string} primary_category.value - The primary category ID.
 * @property {Array} primary_sub_categories - The primary sub-categories.
 * @property {Object} [secondary_category] - The secondary category data (optional).
 * @property {string} [secondary_category.value] - The secondary category ID (optional).
 * @property {Array} [secondary_sub_categories] - The secondary sub-categories (optional).
 * @property {Object} images - The images of the event.
 * @property {string} images.banner - The banner image of the event.
 * @property {string} images.thumb - The thumb image of the event.
 * @property {boolean} has_sessions - Whether the event has sessions.
 * @property {Array<Sponsor>} sponsors - The sponsors of the event.
 */

/**
 * @typedef {Object} Ticket
 * @property {boolean} isActive - Whether the ticket is active.
 * @property {string} [id] - Optional ticket ID.
 * @property {string} [name] - Optional ticket name.
 * @property {number} [discount] - Optional discount percentage.
 */

/**
 * @typedef {Object} SectorTicket
 * @property {Ticket[]} tickets - List of lots in the sector.
 * @property {string} [id] - Optional sector ID.
 * @property {string} [name] - Optional sector name.
 */

/**
 * @typedef {Object} LotTicket
 * @property {number} ticketPrice - The price of a single ticket in this lot.
 * @property {number} ticketAmount - The total number of tickets available in this lot.
 * @property {Date} expirationDate - The expiration date of the tickets in this lot (in string format).
 * @property {string} salesChannel - The sales channel through which these tickets are sold.
 * @property {string} [id] - The unique identifier for this lot (optional).
 * @property {string} [name] - The name of this lot (optional).
 *
 */

/**
 * @typedef {Object} SectorLot
 * @property {LotTicket[]} lots - List of lots in the sector.
 * @property {string} [id] - Optional sector ID.
 * @property {string} [name] - Optional sector name.
 */

export {
  RegistrationEventBasicInfo,
  SectorTicket,
  Ticket,
  Sponsor,
  Address,
  SectorLot,
  LotTicket,
};
