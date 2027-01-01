"use strict";
// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.
Object.defineProperty(exports, "__esModule", { value: true });
exports.OffsetPage = void 0;
const core_1 = require("./core.js");
class OffsetPage extends core_1.AbstractPage {
    constructor(client, response, body, options) {
        super(client, response, body, options);
        this.downloads = body.downloads || [];
        this.total = body.total || 0;
        this.limit = body.limit || 0;
        this.offset = body.offset || 0;
    }
    getPaginatedItems() {
        return this.downloads ?? [];
    }
    // @deprecated Please use `nextPageInfo()` instead
    nextPageParams() {
        const info = this.nextPageInfo();
        if (!info)
            return null;
        if ('params' in info)
            return info.params;
        const params = Object.fromEntries(info.url.searchParams);
        if (!Object.keys(params).length)
            return null;
        return params;
    }
    nextPageInfo() {
        const offset = this.offset ?? 0;
        const length = this.getPaginatedItems().length;
        const currentCount = offset + length;
        const totalCount = this.total;
        if (!totalCount) {
            return null;
        }
        if (currentCount < totalCount) {
            return { params: { offset: currentCount } };
        }
        return null;
    }
}
exports.OffsetPage = OffsetPage;
//# sourceMappingURL=pagination.js.map