// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.
import { APIResource } from "../resource.mjs";
import * as Core from "../core.mjs";
export class Certificates extends APIResource {
    /**
     * Upload a PEM file with one or more CA certificates (up to 100 MB). Pass the
     * returned ID in `proxySettings.caCertificates` when creating a session so the
     * browser trusts these certificates.
     */
    create(body, options) {
        return this._client.post('/v1/certificates', Core.multipartFormRequestOptions({ body, ...options }));
    }
    /**
     * Retrieve metadata for an uploaded certificate by its ID, including its project
     * ID and timestamps. The PEM content is not returned.
     */
    retrieve(id, options) {
        return this._client.get(`/v1/certificates/${id}`, options);
    }
    /**
     * List the certificates uploaded to your project.
     */
    list(options) {
        return this._client.get('/v1/certificates', options);
    }
    /**
     * Delete an uploaded certificate from your project by its ID. Session creation
     * requests that still reference this ID in `proxySettings.caCertificates` fail
     * with HTTP 400.
     */
    delete(id, options) {
        return this._client.delete(`/v1/certificates/${id}`, {
            ...options,
            headers: { Accept: '*/*', ...options?.headers },
        });
    }
}
//# sourceMappingURL=certificates.mjs.map