'use strict';

var utils = require('../utils.cjs');
var ZaloApiError = require('../Errors/ZaloApiError.cjs');
var toughCookie = require('tough-cookie');
var fs = require('node:fs');
var path = require('node:path');

const getSyncDataFactory = utils.apiFactory()((api, ctx) => {
    /**
     * Downloads a file stream from a URL using fetch with proper authentication
     *
     * @param url The URL to download from
     * @returns Promise<Response> The full fetch Response object with body containing ReadableStream
     * @throws {ZaloApiError} If download fails
     */
    async function downloadFileStream(url) {
        if (!ctx.cookie)
            ctx.cookie = new toughCookie.CookieJar();
        const cookie = ctx.cookie;
        const manualHeader = {
            "Cache-Control": "no-store, must-revalidate",
            Pragma: "no-cache",
            "Accept-Encoding": "gzip, deflate, br",
            "Accept-Language": "en-US",
            "User-Agent": ctx.userAgent || "",
            cookie: `${await cookie.getCookieString("https://chat.zalo.me/")}`,
            Expires: "0",
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "no-cors",
            "Sec-Fetch-Site": "none",
            Connection: "keep-alive",
        };
        const response = await fetch(url, {
            method: "GET",
            headers: manualHeader,
        });
        if (!response.ok) {
            throw new ZaloApiError.ZaloApiError(`Failed to download file: HTTP ${response.status}`);
        }
        return response;
    }
    /**
     * Downloads a file from a URL using fetch with proper authentication
     * Converts the Response body (ReadableStream) to Buffer
     *
     * @param url The URL to download from
     * @returns Promise<Buffer> The downloaded file as a buffer
     * @throws {ZaloApiError} If download fails
     */
    async function downloadFile(url) {
        const response = await downloadFileStream(url);
        if (!response.body) {
            throw new ZaloApiError.ZaloApiError("Response body is null");
        }
        // Convert ReadableStream to Buffer
        const reader = response.body.getReader();
        const chunks = [];
        while (true) {
            const { done, value } = await reader.read();
            if (done)
                break;
            chunks.push(value);
        }
        const totalLength = chunks.reduce((acc, chunk) => acc + chunk.length, 0);
        const result = new Uint8Array(totalLength);
        let offset = 0;
        for (const chunk of chunks) {
            result.set(chunk, offset);
            offset += chunk.length;
        }
        return Buffer.from(result);
    }
    /**
     * Download sync data from Zalo's mobile sync and save as encrypted .db.crypt file
     *
     * @param params GetSyncDataParams containing URL, encrypted key, and metadata
     *
     * @throws {ZaloApiError}
     *
     * @returns Promise<SyncDataResponse> The saved file path or stream
     */
    return async function getSyncData({ url, encrypted_key, file_name, file_size, checksum_code, from_seq_id, is_full_transfer, returnStream = false, savePath = "./", }) {
        try {
            if (returnStream) {
                const response = await downloadFileStream(url);
                const syncDataStream = {
                    stream: response.body,
                    metadata: {
                        file_name,
                        file_size,
                        checksum_code,
                        from_seq_id,
                        is_full_transfer,
                        encrypted_key,
                    },
                    response: {
                        status: response.status,
                        statusText: response.statusText,
                        url: response.url,
                        contentType: response.headers.get("content-type"),
                        contentLength: response.headers.get("content-length"),
                    },
                };
                return {
                    success: true,
                    stream: syncDataStream,
                };
            }
            const encryptedFileData = await downloadFile(url);
            const fileName = file_name.endsWith(".db.crypt") ? file_name : `${file_name}.db.crypt`;
            const fullPath = path.join(savePath, fileName);
            const dir = path.dirname(fullPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(fullPath, encryptedFileData);
            const syncData = {
                file_path: fullPath,
                encrypted_key,
                metadata: {
                    file_name: fileName,
                    file_size,
                    checksum_code,
                    from_seq_id,
                    is_full_transfer,
                },
            };
            return {
                success: true,
                data: syncData,
            };
        }
        catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error occurred",
            };
        }
    };
});

exports.getSyncDataFactory = getSyncDataFactory;
