/**
 * @typedef {Object} EventDetails
 * @property {number} id - The ID of the event.
 * @property {?string} uuid - The UUID of the event (nullable).
 * @property {string} name - The name of the event.
 * @property {string} slug - The slug of the event.
 * @property {?string} description - The description of the event (nullable).
 * @property {string} start_date - The start date of the event in ISO 8601 format.
 * @property {string} end_date - The end date of the event in ISO 8601 format.
 * @property {number} status - The status of the event.
 * @property {string} banner - The URL of the event's banner image.
 * @property {?string} logo - The URL of the event's logo (nullable).
 * @property {string} thumb - The URL of the event's thumbnail image.
 * @property {number} user_id - The ID of the user associated with the event.
 * @property {number} organization_id - The ID of the organization associated with the event.
 * @property {string} tags - The tags associated with the event.
 * @property {string} ticket_nomenclature - The nomenclature used for tickets.
 * @property {number} is_public - Indicates if the event is public.
 * @property {string} taxes - The taxes applied to the event.
 * @property {?string} convenience_fee - The convenience fee for the event (nullable).
 * @property {?string} convenience_fee_type - The type of convenience fee (nullable).
 * @property {?number} convenience_fee_value - The value of the convenience fee (nullable).
 * @property {string} link_funz - The link to the event's funz page.
 * @property {string} link_other - Other related links.
 * @property {number} hasTickets - Indicates if the event has tickets.
 * @property {number} age_range - The age range for the event.
 * @property {number} is_online - Indicates if the event is online.
 * @property {number} isEstablishment - Indicates if the event is an establishment.
 * @property {?string} short_description - A short description of the event (nullable).
 * @property {?string} email - The email associated with the event (nullable).
 * @property {?string} document - The document associated with the event (nullable).
 * @property {?string} phone - The phone number associated with the event (nullable).
 * @property {?string} type - The type of the event (nullable).
 * @property {?string} subtype - The subtype of the event (nullable).
 * @property {?string} zoop_seller - The zoop seller associated with the event (nullable).
 * @property {?string} x_picpay_token - The PicPay token associated with the event (nullable).
 * @property {?string} x_seller_token - The seller token associated with the event (nullable).
 * @property {?number} payments_plan_id - The ID of the payments plan associated with the event (nullable).
 * @property {number} payment_bilet - Indicates if payment is by bilet.
 * @property {string} sails_limit - The sails limit for the event.
 * @property {number} card_value - The value of the card.
 * @property {string} created_at - The creation date of the event.
 * @property {string} updated_at - The last update date of the event.
 * @property {?string} ab_print_image - The image used for printing (nullable).
 * @property {?string} ab_print_ticket_type - The type of ticket used for printing (nullable).
 * @property {number} ab_print_qrcode - Indicates if QR code printing is enabled.
 * @property {number} ab_print_cashless_receipt - Indicates if cashless receipt printing is enabled.
 * @property {number} ab_max_installments - The maximum number of installments allowed.
 * @property {number} ab_interest_rate - The interest rate for installments.
 * @property {string} event_status - The status of the event.
 * @property {number} site_cart_loads_automatically - Indicates if the site cart loads automatically.
 * @property {number} expiration_minutes - The expiration time in minutes.
 * @property {number} max_online_order_tickets - The maximum number of tickets for online orders.
 * @property {number} max_pos_order_tickets - The maximum number of tickets for POS orders.
 * @property {number} ab_tax - The tax for the event.
 * @property {number} ab_enable_tips - Indicates if tips are enabled.
 * @property {?string} fb_domain_verification_code - The Facebook domain verification code (nullable).
 * @property {?string} fb_pixel_id - The Facebook pixel ID (nullable).
 * @property {?string} seats_integration_id - The ID of the seats integration (nullable).
 * @property {string} antifraud_type - The type of antifraud mechanism.
 * @property {?string} seats_integration_thumbnail - The thumbnail for the seats integration (nullable).
 * @property {string} fraud_risk_level - The level of fraud risk.
 * @property {?string} seats_integration_chart_id - The chart ID for the seats integration (nullable).
 * @property {number} max_sensible_methods_attempts - The maximum sensible methods attempts.
 * @property {number} cart_recovery_minutes - The cart recovery time in minutes.
 * @property {number} force_threeds - Indicates if 3D Secure is enforced.
 * @property {number} hours_to_enable_threeds - The number of hours to enable 3D Secure.
 * @property {number} max_online_installments - The maximum number of online installments.
 * @property {?string} g_analytics_code - The Google Analytics code (nullable).
 * @property {?string} g_id_ads - The Google Ads ID (nullable).
 * @property {?string} g_conversion_snippet_ads - The Google Ads conversion snippet (nullable).
 * @property {string} communication_channel_type - The type of communication channel.
 * @property {?string} communication_channel - The communication channel (nullable).
 * @property {number} group_tickets_into_sectors - Indicates if tickets are grouped into sectors.
 * @property {string} timezone - The timezone of the event.
 * @property {string} currency - The currency used for the event.
 * @property {?string} gateway - The gateway used for the event (nullable).
 * @property {Object} organizations - Details of the organization associated with the event.
 * @property {number} organizations.id - The ID of the organization.
 * @property {string} organizations.name - The name of the organization.
 * @property {number} organizations.payments_plan_id - The ID of the payments plan associated with the organization.
 * @property {Array<Object>} organizations.contracts - Contracts associated with the organization.
 * @property {number} organizations.contracts.id - The ID of the contract.
 * @property {number} organizations.contracts.version - The version of the contract.
 * @property {number} organizations.contracts.identificador - The identifier of the contract.
 * @property {Array<Object>} categories - Categories associated with the event.
 * @property {number} categories.id - The ID of the category.
 * @property {string} categories.name - The name of the category.
 * @property {Array<Object>} categories.subCategories - Subcategories associated with the category.
 * @property {number} categories.subCategories.id - The ID of the subcategory.
 * @property {string} categories.subCategories.name - The name of the subcategory.
 * @property {Array<Object>} locations - Locations associated with the event.
 * @property {number} locations.id - The ID of the location.
 * @property {string} locations.name - The name of the location.
 * @property {string} locations.number - The number associated with the location.
 * @property {string} locations.complement - The complement associated with the location.
 * @property {string} locations.formatted_address - The formatted address of the location.
 * @property {Array<Object>} sponsors - Sponsors associated with the event.
 * @property {Object} contract - The contract associated with the event.
 * @property {number} contract.id - The ID of the contract.
 * @property {Object} taxes_list - The list of taxes associated with the event.
 * @property {number} taxes_list[id] - The ID of the tax.
 * @property {string} taxes_list[id].type - The type of the tax.
 * @property {number} taxes_list[id].value - The value of the tax.
 * @property {Array<Object>} type_payments - The types of payments accepted for the event.
 * @property {number} type_payments[id] - The ID of the payment type.
 * @property {string} type_payments[id].mode - The mode of the payment.
 */

/**
 * Event details object.
 * @type {EventDetails}
 */
export { EventDetails };
