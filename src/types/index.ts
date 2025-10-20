export interface Company {
  id: number;
  name: string;
  address: string | null;
  company_type: 'customer' | 'supplier' | 'both';
  created_at: string;
  updated_at: string;
  contacts_count?: number;
  contacts?: Contact[];
}

export interface Contact {
  id: number;
  company_id: number;
  name: string;
  email: string | null;
  phone_landline: string | null;
  phone_mobile: string | null;
  created_at: string;
  updated_at: string;
  company?: Company;
}

export interface InventoryItem {
  id: number;
  part_number: string;
  description: string;
  sales_price: string;
  created_at: string;
  updated_at: string;
  suppliers?: Company[];
}

export interface QuotationLine {
  id: number;
  quotation_id: number;
  line_number: number;
  inventory_item_id: number | null;
  part_number: string;
  description: string;
  quantity: string;
  price_each: string;
  line_total: string;
  created_at: string;
  updated_at: string;
  inventory_item?: InventoryItem;
}

export interface Quotation {
  id: number;
  quotation_number: string;
  date: string;
  company_id: number;
  contact_id: number | null;
  status: 'draft' | 'sent' | 'converted' | 'cancelled';
  grand_total: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
  company?: Company;
  contact?: Contact;
  quotation_lines?: QuotationLine[];
}

export interface SalesOrderLine {
  id: number;
  sales_order_id: number;
  line_number: number;
  inventory_item_id: number | null;
  part_number: string;
  description: string;
  quantity: string;
  price_each: string;
  line_total: string;
  status: 'not_purchased' | 'purchased' | 'received' | 'shipped' | 'invoiced';
  purchase_order_number: string | null;
  created_at: string;
  updated_at: string;
  inventory_item?: InventoryItem;
}

export interface SalesOrder {
  id: number;
  order_number: string;
  date_placed: string;
  company_id: number;
  contact_id: number | null;
  customer_order_number: string | null;
  promise_date: string | null;
  quotation_id: number | null;
  status: 'active' | 'completed' | 'cancelled';
  grand_total: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
  company?: Company;
  contact?: Contact;
  quotation?: Quotation;
  sales_order_lines?: SalesOrderLine[];
}

export interface DeliveryNoteLine {
  id: number;
  delivery_note_id: number;
  sales_order_line_id: number;
  line_number: number;
  part_number: string;
  description: string;
  quantity_ordered: string;
  quantity_shipped: string;
  created_at: string;
  updated_at: string;
  sales_order_line?: SalesOrderLine;
}

export interface DeliveryNote {
  id: number;
  delivery_note_number: string;
  date: string;
  sales_order_id: number;
  company_id: number;
  contact_id: number | null;
  created_at: string;
  updated_at: string;
  sales_order?: SalesOrder;
  company?: Company;
  contact?: Contact;
  delivery_note_lines?: DeliveryNoteLine[];
}

export interface PurchaseOrderLine {
  id: number;
  purchase_order_id: number;
  line_number: number;
  inventory_item_id: number | null;
  part_number: string;
  description: string;
  quantity: string;
  price_each: string;
  line_total: string;
  sales_order_line_id: number | null;
  created_at: string;
  updated_at: string;
  inventory_item?: InventoryItem;
  sales_order_line?: SalesOrderLine;
}

export interface PurchaseOrder {
  id: number;
  purchase_order_number: string;
  date: string;
  supplier_id: number;
  contact_id: number | null;
  sales_order_id: number | null;
  status: 'draft' | 'sent' | 'received' | 'cancelled';
  grand_total: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
  supplier?: Company;
  contact?: Contact;
  sales_order?: SalesOrder;
  purchase_order_lines?: PurchaseOrderLine[];
}

export interface PaginatedResponse<T> {
  data: T[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

export interface ApiResponse<T> {
  data: T;
}
