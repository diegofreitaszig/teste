const initialTicket = {
  name: "Inteira",
  amount: undefined,
  price: undefined,
  hasDescription: false,
};

export const schemaDefaultValues = {
  eventBatch: {
    minQuantity: 1,
    maxQuantity: 5,
    quantityByBatch: 5,
    hasDocLimit: false,
    docLimit: undefined,
    batchClosure: undefined,
    name: "",
    salesChannels: [],
  },
  tickets: [initialTicket],
  sessions: [],
};
