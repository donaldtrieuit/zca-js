export type PullMobileResponse = {
    error_code: string;
    error_message: string;
    data: string;
};
export type PullMobileParams = {
    public_key: string;
    from_seq_id?: number;
    is_retry?: number;
    min_seq_id?: number;
    temp_key?: string;
};
export declare const pullMobileFactory: (ctx: import("../context.js").ContextBase, api: import("../apis.js").API) => ({ public_key, from_seq_id, is_retry, min_seq_id, temp_key, }: PullMobileParams) => Promise<PullMobileResponse>;
