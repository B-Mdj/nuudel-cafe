/**
 * Just enough of D1 for the SQL in src/db: each statement is matched by its opening words.
 * It stores rows in memory so tests can assert on what the API saved.
 */
export interface OrderRow {
  id: number;
  reference: string;
  items_json: string;
  total: number;
  name: string;
  phone: string;
  pickup: string;
  status: "PENDING" | "PAID";
  invoice_id: string | null;
}

export interface BookingRow {
  reference: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  note: string | null;
}

interface RunResult {
  meta: { changes: number };
}

export class FakeD1 {
  orders: OrderRow[] = [];
  bookings: BookingRow[] = [];

  prepare(sql: string): { bind: (...args: unknown[]) => FakeStatement } {
    return { bind: (...args: unknown[]) => new FakeStatement(this, sql, args) };
  }
}

class FakeStatement {
  constructor(
    private readonly db: FakeD1,
    private readonly sql: string,
    private readonly args: readonly unknown[],
  ) {}

  run(): Promise<RunResult> {
    const { sql, db } = this;
    const a = this.args;
    if (sql.startsWith("INSERT INTO orders")) {
      const [reference, items_json, total, name, phone, pickup] = a;
      db.orders.push({
        id: db.orders.length + 1,
        reference: String(reference),
        items_json: String(items_json),
        total: Number(total),
        name: String(name),
        phone: String(phone),
        pickup: String(pickup),
        status: "PENDING",
        invoice_id: null,
      });
      return changes(1);
    }
    if (sql.startsWith("UPDATE orders SET invoice_id")) {
      const order = db.orders.find((row) => row.reference === a[1]);
      if (order) order.invoice_id = String(a[0]);
      return changes(order ? 1 : 0);
    }
    if (sql.startsWith("UPDATE orders SET status = 'PAID'")) {
      const order = db.orders.find((row) => row.id === a[0] && row.status === "PENDING");
      if (order) order.status = "PAID";
      return changes(order ? 1 : 0);
    }
    if (sql.startsWith("INSERT INTO table_bookings")) {
      const [reference, date, time, guests, name, phone, note] = a;
      db.bookings.push({
        reference: String(reference),
        date: String(date),
        time: String(time),
        guests: Number(guests),
        name: String(name),
        phone: String(phone),
        note: note === null ? null : String(note),
      });
      return changes(1);
    }
    throw new Error(`FakeD1 cannot run: ${sql}`);
  }

  first(): Promise<Pick<OrderRow, "id" | "total" | "status"> | null> {
    if (!this.sql.startsWith("SELECT id, total, status FROM orders WHERE invoice_id")) {
      throw new Error(`FakeD1 cannot query: ${this.sql}`);
    }
    const order = this.db.orders.find((row) => row.invoice_id === this.args[0]);
    return Promise.resolve(order ? { id: order.id, total: order.total, status: order.status } : null);
  }
}

function changes(count: number): Promise<RunResult> {
  return Promise.resolve({ meta: { changes: count } });
}
