import { APIResource } from "../resource.js";
import * as Core from "../core.js";
import { OffsetPage, type OffsetPageParams } from "../pagination.js";
import { type Response } from "../_shims/index.js";
export declare class Downloads extends APIResource {
    /**
     * Get download metadata (Accept: application/json) or file content (Accept:
     * application/octet-stream).
     */
    retrieve(id: string, options?: Core.RequestOptions): Core.APIPromise<Download>;
    /**
     * List all downloads for a session with optional filtering and pagination.
     */
    list(query: DownloadListParams, options?: Core.RequestOptions): Core.PagePromise<DownloadsOffsetPage, Download>;
    /**
     * Delete a download file from storage and mark as deleted.
     */
    delete(id: string, options?: Core.RequestOptions): Core.APIPromise<void>;
    /**
     * Get download metadata (Accept: application/json) or file content (Accept:
     * application/octet-stream).
     */
    download(id: string, options?: Core.RequestOptions): Core.APIPromise<Response>;
}
export declare class DownloadsOffsetPage extends OffsetPage<Download> {
}
export interface Download {
    /**
     * Unique identifier for the download.
     */
    id: string;
    /**
     * SHA256 checksum of the file.
     */
    checksum: string;
    /**
     * Timestamp when the file was downloaded.
     */
    createdAt: string;
    /**
     * The filename of the downloaded file.
     */
    filename: string;
    /**
     * The MIME type of the file.
     */
    mimeType: string;
    /**
     * The Session ID this download belongs to.
     */
    sessionId: string;
    /**
     * File size in bytes.
     */
    size: number;
}
export interface DownloadListParams extends OffsetPageParams {
    /**
     * Filter downloads by session ID (required).
     */
    sessionId: string;
    /**
     * Filter downloads created on or after this timestamp.
     */
    createdAfter?: string;
    /**
     * Filter downloads created on or before this timestamp.
     */
    createdBefore?: string;
    /**
     * Filter by exact filename match.
     */
    filename?: string;
    /**
     * Maximum file size in bytes.
     */
    maxSize?: number;
    /**
     * Filter by MIME type.
     */
    mimeType?: string;
    /**
     * Minimum file size in bytes.
     */
    minSize?: number;
}
export declare namespace Downloads {
    export { type Download as Download, DownloadsOffsetPage as DownloadsOffsetPage, type DownloadListParams as DownloadListParams, };
}
//# sourceMappingURL=downloads.d.ts.map