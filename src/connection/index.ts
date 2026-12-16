import Conn from "./connection";
import type { ConnectionOptions } from "./types";

export { default as ConnectionError } from "./error";

const Connection = {
  create: (options: ConnectionOptions) => new Conn(options),
};

export default Connection;
