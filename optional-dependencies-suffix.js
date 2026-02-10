// @ts-check
import * as process from "node:process";

/** @returns {object & any} */
function getBasicReport() {
    if (!getBasicReport.value) {
        // @ts-ignore
        const oldExcludeNetwork = process.report.excludeNetwork;
        // @ts-ignore
        process.report.excludeNetwork = true;
        const oldExcludeEnv = process.report.excludeEnv;
        process.report.excludeEnv = true;
        getBasicReport.value = process.report.getReport();
        // @ts-ignore
        process.report.excludeNetwork = oldExcludeNetwork;
        process.report.excludeEnv = oldExcludeEnv;
    }
    return getBasicReport.value;
}
/** @type {object | undefined} */
getBasicReport.value = undefined;

const muslNamePrefixes = ["libc.musl-", "ld-musl-"]

/**
 * @returns {"glibc" | "musl" | null}
 * @throws {DOMException} `"NotSupportedError"` if the current platform is not Linux.
 */
function getLibc() {
    if (getLibc.value === undefined) {
        if (process.platform === "linux") {
            const report = getBasicReport();
            if (report.header?.glibcVersionRuntime) {
                getLibc.value = "glibc";
            } else if (report.sharedObjects?.some(/** @param {string} name */ (name) => muslNamePrefixes.some(prefix => name.startsWith(prefix)))) {
                getLibc.value = "musl";
            } else {
                getLibc.value = null;
            }
        } else {
            getLibc.value = null;
        }
    }
    return getLibc.value;
}
/** @type {"glibc" | "musl" | null | undefined} */
getLibc.value = undefined;

const libc = getLibc();
const optionalDependenciesSuffix = `${process.platform}-${process.arch}${libc ? `-${libc}` : ""}`;
export { optionalDependenciesSuffix as default };