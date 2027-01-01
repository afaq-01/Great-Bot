import { APIResource } from "../resource.js";
import * as Core from "../core.js";
export declare class Certificates extends APIResource {
    /**
     * Upload a PEM file with one or more CA certificates (up to 100 MB). Pass the
     * returned ID in `proxySettings.caCertificates` when creating a session so the
     * browser trusts these certificates.
     */
    create(body: CertificateCreateParams, options?: Core.RequestOptions): Core.APIPromise<Certificate>;
    /**
     * Retrieve metadata for an uploaded certificate by its ID, including its project
     * ID and timestamps. The PEM content is not returned.
     */
    retrieve(id: string, options?: Core.RequestOptions): Core.APIPromise<Certificate>;
    /**
     * List the certificates uploaded to your project.
     */
    list(options?: Core.RequestOptions): Core.APIPromise<CertificateListResponse>;
    /**
     * Delete an uploaded certificate from your project by its ID. Session creation
     * requests that still reference this ID in `proxySettings.caCertificates` fail
     * with HTTP 400.
     */
    delete(id: string, options?: Core.RequestOptions): Core.APIPromise<void>;
}
export interface Certificate {
    id: string;
    createdAt: string;
    /**
     * The Project ID linked to the uploaded Certificate.
     */
    projectId: string;
    updatedAt: string;
}
export type CertificateListResponse = Array<Certificate>;
export interface CertificateCreateParams {
    file: Core.Uploadable;
}
export declare namespace Certificates {
    export { type Certificate as Certificate, type CertificateListResponse as CertificateListResponse, type CertificateCreateParams as CertificateCreateParams, };
}
//# sourceMappingURL=certificates.d.ts.map