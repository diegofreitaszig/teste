export interface EventDetails {
    id: number;
    uuid: string;
    name: string;
    slug: string;
    description: string;
    start_date: Date;
    end_date: Date;
    status: number;
    banner: string;
    logo: any;
    thumb: string;
    user_id: number;
    organization_id: number;
    tags: string;
    ticket_nomenclature: string;
    is_public: number;
    taxes: string;
    convenience_fee: any;
    convenience_fee_type: any;
    convenience_fee_value: any;
    link_funz: string;
    link_other: string;
    hasTickets: number;
    age_range: number;
    is_online: number;
    isEstablishment: number;
    short_description: any;
    email: string;
    document: string;
    phone: string;
    type: any;
    subtype: any;
    zoop_seller: any;
    x_picpay_token?: string;
    x_seller_token?: string;
    payments_plan_id?: string;
    payment_bilet: number;
    sails_limit: string;
    card_value: number;
    created_at: string;
    updated_at: string;
    ab_print_image: any;
    ab_print_ticket_type: any;
    ab_print_qrcode: number;
    ab_print_cashless_receipt: number;
    ab_max_installments: number;
    ab_interest_rate: number;
    event_status: string;
    site_cart_loads_automatically: number;
    expiration_minutes: number;
    max_online_order_tickets: number;
    max_pos_order_tickets: number;
    ab_tax: number;
    ab_enable_tips: number;
    fb_domain_verification_code: any;
    fb_pixel_id: any;
    seats_integration_id: any;
    antifraud_type: string;
    seats_integration_thumbnail: any;
    fraud_risk_level: string;
    seats_integration_chart_id: any;
    max_sensible_methods_attempts: number;
    cart_recovery_minutes: number;
    force_threeds: number;
    hours_to_enable_threeds: number;
    max_online_installments: number;
    g_analytics_code: any;
    g_id_ads: any;
    g_conversion_snippet_ads: any;
    communication_channel_type: string;
    communication_channel: string;
    group_tickets_into_sectors: number;
    gateway: any;
    automatically_turns_lots: number;
    payments_expiration_minutes: number;
    currency: string;
    timezone: string;
    shows_opening_date_on_ticket: number;
    enable_attendees_checkout_autofill: number;
    has_sessions: any;
    enable_digital_card: number;
    allow_pdf_courtesy: number;
    allow_pdf_ticket: number;
    has_nfc_checkin: number;
    skip_threeds_check: number;
    vertical_banner: string;
    allow_pdf_download: number;
    yuno_acquirer_id: number;
    organizations: Organizations;
    categories: Category[];
    locations: Location[];
    yunoAcquirer: YunoAcquirer;
    sponsors: any[];
    orders_quantity: number;
    contract: Contract2;
    taxes_list: TaxesList;
    type_payments: TypePayment[];
}

export interface Organizations {
    id: number;
    name: string;
    payments_plan_id: number;
    contracts: Contract[];
}

export interface Contract {
    id: number;
    version: number;
    identificador: number;
    contract_number: number;
}

export interface Category {
    id: number;
    name: string;
    subCategories: any[];
}

export interface Location {
    id: number;
    name: string;
    number: string;
    complement: string;
    formatted_address: string;
    street: string;
    neighborhood: string;
    city: string;
    state: string;
    zip_code: string;
}


export interface YunoAcquirer {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
}

export interface Contract2 {
    id: number;
}

export interface TaxesList {
    _fintxadmon: Fintxadmon;
    _fintxadmPDV: FintxadmPdv;
    _fintxparcelamento: Fintxparcelamento;
    _fintxmincompra: Fintxmincompra;
    _fincustimpPDV: FincustimpPdv;
    _fincustimpProd: FincustimpProd;
    _fincustimpCanc: FincustimpCanc;
    _fincustimpCort: FincustimpCort;
    _fincustoDebito: FincustoDebito;
    _fincustoCredito: FincustoCredito;
    _fintipoCredito: FintipoCredito;
    _fincustoAntec: FincustoAntec;
    _custxadmon: Custxadmon;
    _custxadmPDV: CustxadmPdv;
    _custxparcelamento: Custxparcelamento;
    _cusImpressao: CusImpressao;
    _cusCustoDebito: CusCustoDebito;
    _cusCustoCredito: CusCustoCredito;
    _cusTipoCredito: CusTipoCredito;
    _cusCustoAntec: CusCustoAntec;
    _fintxdefaultpdv: Fintxdefaultpdv;
    _fintxminpdv: Fintxminpdv;
    _fintxminpdvprodutor: Fintxminpdvprodutor;
    _fintxminpdvticketeira: Fintxminpdvticketeira;
    _fintxminpdvbilheteria: Fintxminpdvbilheteria;
    _fintxrebaite: Fintxrebaite;
    _cusSaque: CusSaque;
    _finrecebimentocredito: Finrecebimentocredito;
    _cusAntecipacao: CusAntecipacao;
    _finpossibilidadesaque: Finpossibilidadesaque;
    _finlimitesaque: Finlimitesaque;
    _finfranquiamensalmaqingresso: Finfranquiamensalmaqingresso;
    _custxpix: Custxpix;
    _cusdiariatecnico: Cusdiariatecnico;
    _cusunitarioposavulso: Cusunitarioposavulso;
    _custmensalposavulso: Custmensalposavulso;
    _custunitariobalde: Custunitariobalde;
    _custunitariomochilas: Custunitariomochilas;
    _fintxprocessamento: Fintxprocessamento;
    _custEmissao: CustEmissao;
    _fincustEmailCort: FincustEmailCort;
    _fincustZigPulse: FincustZigPulse;
    _fintxunique: Fintxunique;
    _teste2: Teste2;
    _findesploqueiosaqueretido: Findesploqueiosaqueretido;
}

export interface Fintxadmon {
    id: number;
    type: string;
    value: number;
}

export interface FintxadmPdv {
    id: number;
    type: string;
    value: number;
}

export interface Fintxparcelamento {
    id: number;
    type: string;
    value: number;
}

export interface Fintxmincompra {
    id: number;
    type: string;
    value: number;
}

export interface FincustimpPdv {
    id: number;
    type: string;
    value: number;
}

export interface FincustimpProd {
    id: number;
    type: string;
    value: number;
}

export interface FincustimpCanc {
    id: number;
    type: string;
    value: number;
}

export interface FincustimpCort {
    id: number;
    type: string;
    value: number;
}

export interface FincustoDebito {
    id: number;
    type: string;
    value: number;
}

export interface FincustoCredito {
    id: number;
    type: string;
    value: number;
}

export interface FintipoCredito {
    id: number;
    type: string;
    value: number;
}

export interface FincustoAntec {
    id: number;
    type: string;
    value: number;
}

export interface Custxadmon {
    id: number;
    type: string;
    value: number;
}

export interface CustxadmPdv {
    id: number;
    type: string;
    value: number;
}

export interface Custxparcelamento {
    id: number;
    type: string;
    value: number;
}

export interface CusImpressao {
    id: number;
    type: string;
    value: number;
}

export interface CusCustoDebito {
    id: number;
    type: string;
    value: number;
}

export interface CusCustoCredito {
    id: number;
    type: string;
    value: number;
}

export interface CusTipoCredito {
    id: number;
    type: string;
    value: number;
}

export interface CusCustoAntec {
    id: number;
    type: string;
    value: number;
}

export interface Fintxdefaultpdv {
    id: number;
    type: string;
    value: number;
}

export interface Fintxminpdv {
    id: number;
    type: string;
    value: number;
}

export interface Fintxminpdvprodutor {
    id: number;
    type: string;
    value: number;
}

export interface Fintxminpdvticketeira {
    id: number;
    type: string;
    value: number;
}

export interface Fintxminpdvbilheteria {
    id: number;
    type: string;
    value: number;
}

export interface Fintxrebaite {
    id: number;
    type: string;
    value: number;
}

export interface CusSaque {
    id: number;
    type: string;
    value: number;
}

export interface Finrecebimentocredito {
    id: number;
    type: string;
    value: number;
}

export interface CusAntecipacao {
    id: number;
    type: string;
    value: number;
}

export interface Finpossibilidadesaque {
    id: number;
    type: string;
    value: number;
}

export interface Finlimitesaque {
    id: number;
    type: string;
    value: number;
}

export interface Finfranquiamensalmaqingresso {
    id: number;
    type: string;
    value: number;
}

export interface Custxpix {
    id: number;
    type: string;
    value: number;
}

export interface Cusdiariatecnico {
    id: number;
    type: string;
    value: number;
}

export interface Cusunitarioposavulso {
    id: number;
    type: string;
    value: number;
}

export interface Custmensalposavulso {
    id: number;
    type: string;
    value: number;
}

export interface Custunitariobalde {
    id: number;
    type: string;
    value: number;
}

export interface Custunitariomochilas {
    id: number;
    type: string;
    value: number;
}

export interface Fintxprocessamento {
    id: number;
    type: string;
    value: number;
}

export interface CustEmissao {
    id: number;
    type: string;
    value: number;
}

export interface FincustEmailCort {
    id: number;
    type: string;
    value: number;
}

export interface FincustZigPulse {
    id: number;
    type: string;
    value: number;
}

export interface Fintxunique {
    id: number;
    type: string;
    value: number;
}

export interface Teste2 {
    id: number;
    type: string;
    value: number;
}

export interface Findesploqueiosaqueretido {
    id: number;
    type: string;
    value: number;
}

export interface TypePayment {
    id: number;
    mode: string;
}
