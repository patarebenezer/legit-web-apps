const RESPONSE_STATUS = {
  SUCCESS: 200,
  NEED_ACTION: 300,
  UNAUTHORIZED: 401,
  BAD_REQUEST: 400,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  ERROR: 500,
};

const STATUS_FETCH = {
  IDDLE: "IDDLE",
  LOADING: "LOADING",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
};

const VERSION = "0.0.1";
const offset = 0;
const limit = 10;
const BASE_URL = "https://api-cod-express.simasjid.web.id/api/v1";
const BASE_URL_WS = "https://api-cod-express.simasjid.web.id";

// in mili second, 1000 milisecond = 1 second
const IDLE_TIME = 1000 * 60 * 60 * 24;
const IDLE_TIME_SUPER = 1000 * 60 * 60 * 24;
//  const IDLE_TIME = 1000 * 60;
const IDLE_MESSAGE = "Silahkan login kembali untuk melakukan aktivitas!";

export { RESPONSE_STATUS, STATUS_FETCH, VERSION };
