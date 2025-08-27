export interface CodeListItem {
  id: number;
  code: string;
  type: number;
  value: number;
  amount: string;
  used: number;
  start_date: string;
  end_date: string;
  status: string;
  hasLinkedPurchases: boolean;
}
