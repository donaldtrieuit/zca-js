import type { SyncDataResponse } from "../models/index.js";
export type GetSyncDataParams = {
    url: string;
    encrypted_key: string;
    file_name: string;
    file_size: number;
    checksum_code: string;
    from_seq_id: number;
    is_full_transfer: number;
    returnStream?: boolean;
    savePath?: string;
};
export declare const getSyncDataFactory: (ctx: import("../context.js").ContextBase, api: import("../apis.js").API) => ({ url, encrypted_key, file_name, file_size, checksum_code, from_seq_id, is_full_transfer, returnStream, savePath, }: GetSyncDataParams) => Promise<SyncDataResponse>;
