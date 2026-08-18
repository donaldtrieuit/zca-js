export var SyncEventType;
(function (SyncEventType) {
    SyncEventType["USER_CONFIRM"] = "user_confirm";
    SyncEventType["SYNCMSG_INFO"] = "syncmsg_info";
    SyncEventType["TRANSFER_ERROR"] = "transfer_error";
    SyncEventType["UNKNOWN"] = "unknown";
})(SyncEventType || (SyncEventType = {}));
export function initializeSyncEvent(data, act, act_type) {
    if (act === "user_confirm") {
        return {
            type: SyncEventType.USER_CONFIRM,
            data: data,
            act,
            act_type,
        };
    }
    else if (act === "syncmsg_info") {
        return {
            type: SyncEventType.SYNCMSG_INFO,
            data: data,
            act,
            act_type,
        };
    }
    else if (act === "transfer_error") {
        return {
            type: SyncEventType.TRANSFER_ERROR,
            data: data,
            act,
            act_type,
        };
    }
    else {
        return {
            type: SyncEventType.UNKNOWN,
            data,
            act,
            act_type,
        };
    }
}
