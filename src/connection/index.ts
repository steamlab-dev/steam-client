/**
 * Public facade for the `connection` module, providing `Connection.create(...)` and re-exporting `ConnectionError`.
 */

import { Connection as Conn } from "./connection";
import type { ConnectionOptions } from "./types";

export { ConnectionError } from "./error";

const Connection = {
  create: (options: ConnectionOptions) => new Conn(options),
};

export { Connection };
