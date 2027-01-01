"use strict";
// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.
Object.defineProperty(exports, "__esModule", { value: true });
exports.Labels = void 0;
const resource_1 = require("../resource.js");
const core_1 = require("../core.js");
class Labels extends resource_1.APIResource {
    /**
     * Create a project-owned label.
     */
    create(body, options) {
        return this._client.post('/v1/labels', { body, ...options });
    }
    /**
     * Rename a label, preserving its ID, creation time, and session assignments.
     */
    update(labelId, body, options) {
        return this._client.patch(`/v1/labels/${labelId}`, { body, ...options });
    }
    list(query = {}, options) {
        if ((0, core_1.isRequestOptions)(query)) {
            return this.list({}, query);
        }
        return this._client.get('/v1/labels', { query, ...options });
    }
    /**
     * Delete a label and its session assignments, preserving the sessions. Missing and
     * other-project labels are successful no-ops.
     */
    delete(labelId, options) {
        return this._client.delete(`/v1/labels/${labelId}`, {
            ...options,
            headers: { Accept: '*/*', ...options?.headers },
        });
    }
}
exports.Labels = Labels;
//# sourceMappingURL=labels.js.map