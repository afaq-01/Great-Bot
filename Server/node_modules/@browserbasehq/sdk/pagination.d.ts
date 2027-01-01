import { AbstractPage, Response, APIClient, FinalRequestOptions, PageInfo } from "./core.js";
export interface OffsetPageResponse<Item> {
    downloads: Array<Item>;
    total: number;
    limit: number;
    offset: number;
}
export interface OffsetPageParams {
    /**
     * Maximum number of results to return (1–100, default 20).
     */
    limit?: number;
    /**
     * Number of results to skip (default 0).
     */
    offset?: number;
}
export declare class OffsetPage<Item> extends AbstractPage<Item> implements OffsetPageResponse<Item> {
    downloads: Array<Item>;
    total: number;
    limit: number;
    offset: number;
    constructor(client: APIClient, response: Response, body: OffsetPageResponse<Item>, options: FinalRequestOptions);
    getPaginatedItems(): Item[];
    nextPageParams(): Partial<OffsetPageParams> | null;
    nextPageInfo(): PageInfo | null;
}
//# sourceMappingURL=pagination.d.ts.map