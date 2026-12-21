import { config } from "../config";
import { createQPayClient } from "./qpay";

export const qpay = createQPayClient(config.qpay);
