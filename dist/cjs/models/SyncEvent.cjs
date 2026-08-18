'use strict';

exports.SyncEventType = void 0;
(function (SyncEventType) {
    SyncEventType["USER_CONFIRM"] = "user_confirm";
    SyncEventType["SYNCMSG_INFO"] = "syncmsg_info";
    SyncEventType["TRANSFER_ERROR"] = "transfer_error";
    SyncEventType["UNKNOWN"] = "unknown";
})(exports.SyncEventType || (exports.SyncEventType = {}));
function initializeSyncEvent(data, act, act_type) {
    if (act === "user_confirm") {
        return {
            type: exports.SyncEventType.USER_CONFIRM,
            data: data,
            act,
            act_type,
        };
    }
    else if (act === "syncmsg_info") {
        return {
            type: exports.SyncEventType.SYNCMSG_INFO,
            data: data,
            act,
            act_type,
        };
    }
    else if (act === "transfer_error") {
        return {
            type: exports.SyncEventType.TRANSFER_ERROR,
            data: data,
            act,
            act_type,
        };
    }
    else {
        return {
            type: exports.SyncEventType.UNKNOWN,
            data,
            act,
            act_type,
        };
    }
}

exports.initializeSyncEvent = initializeSyncEvent;
