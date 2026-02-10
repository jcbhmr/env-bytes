import { family as detectLibcFamily } from 'detect-libc';
import { createRequire } from "node:module";
import * as process from "node:process";

const require = createRequire(import.meta.url);
const libcFamily = await detectLibcFamily();
const suffix = `-${process.platform}-${process.arch}${libcFamily != null ? `-${libcFamily}` : ''}`;

const envBytesNative = require(`@jcbhmr/env-bytes-${suffix}`);
