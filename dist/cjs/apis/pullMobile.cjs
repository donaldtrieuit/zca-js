'use strict';

var utils = require('../utils.cjs');
var ZaloApiError = require('../Errors/ZaloApiError.cjs');

// The response from this does not contain any meaningful fields, it returns empty encrypted data
const pullMobileFactory = utils.apiFactory()((api, ctx, utils) => {
    const baseURL = utils.makeURL(`${api.zpwServiceMap.file[0]}/api/message/pull_mobile_msg`);
    /**
     * Pull mobile messages from the server
     *
     * @param params Pull mobile message parameters
     *
     * @throws {ZaloApiError}
     */
    return async function pullMobile({ public_key, from_seq_id = 0, is_retry = 0, min_seq_id = 0, temp_key = "", }) {
        const Params = {
            pc_name: "Web", // This will not be changed
            public_key,
            from_seq_id,
            is_retry,
            min_seq_id,
            temp_key,
            imei: ctx.imei,
        };
        const encryptedParams = utils.encodeAES(JSON.stringify(Params));
        if (!encryptedParams)
            throw new ZaloApiError.ZaloApiError("Failed to encrypt params");
        const serviceURL = utils.makeURL(baseURL, {
            zpw_ver: ctx.API_VERSION,
            zpw_type: ctx.API_TYPE,
            params: encryptedParams,
            nretry: 0,
        }, false);
        const response = await utils.request(serviceURL, {
            method: "GET",
        });
        return utils.resolve(response);
    };
});

exports.pullMobileFactory = pullMobileFactory;
