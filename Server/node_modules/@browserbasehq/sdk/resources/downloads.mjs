// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.
import { APIResource } from "../resource.mjs";
import { OffsetPage } from "../pagination.mjs";
export class Downloads extends APIResource {
    /**
     * Get download metadata (Accept: application/json) or file content (Accept:
     * application/octet-stream).
     */
    retrieve(id, options) {
        return this._client.get(`/v1/downloads/${id}`, options);
    }
    /**
     * List all downloads for a session with optional filtering and pagination.
     */
    list(query, options) {
        return this._client.getAPIList('/v1/downloads', DownloadsOffsetPage, { query, ...options });
    }
    /**
     * Delete a download file from storage and mark as deleted.
     */
    delete(id, options) {
        return this._client.delete(`/v1/downloads/${id}`, {
            ...options,
            headers: { Accept: '*/*', ...options?.headers },
        });
    }
    /**
     * Get download metadata (Accept: application/json) or file content (Accept:
     * application/octet-stream).
     */
    download(id, options) {
        return this._client.get(`/v1/downloads/${id}`, {
            ...options,
            headers: { Accept: 'application/binary', ...options?.headers },
            __binaryResponse: true,
        });
    }
}
export class DownloadsOffsetPage extends OffsetPage {
}
Downloads.DownloadsOffsetPage = DownloadsOffsetPage;
//# sourceMappingURL=downloads.mjs.map