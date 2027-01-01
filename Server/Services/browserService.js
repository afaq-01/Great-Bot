import Browserbase from '@browserbasehq/sdk';
import { normilizeSearchResults } from "../Data/assets.js"

// Create a browser client using the API key 

const getBrowserBaseClient = () => {

    const apiKey = process.env.BROWBASE_API_KEY;
    if (!apiKey) throw new error("BROWSERBASE_API_KEY IS NOT CONFIGURED IN SERVER ENVIROMENT VARIABLE")
    return { apiKey, bb: new Browserbase({ apiKey }) }

}

// RUN  A LIVE WEB SEARCH VIA BROWSERBASWE'S SEARCH API 
const performBrowsrbaseSearch = async ({ query, maxResult = 5 }) => {
    if (!query) throw new error("Search query can not be empty")

    const { bb } = getBrowserBaseClient();
    const response = await bb.search.web({ query, numResults: maxResult, provider: "parallel", mode: "Advanced" })
    return { provider: "browserbase", query, results: normilizeSearchResults(response?.results) }
}

export const createBrowserSession = async () => {
    const { apiKey, bb } = getBrowserBaseClient();
    const projectId = process.env.BROWSERBASE_PROJECT_ID;
    let browser = null;
    let stagehand = null;
    let page = null
    let liveViewUrl = ""

    try {
        browser = await browserbase.lunch({ apiKey, ...(projectId ? { projectId } : {}) }),
            browserSetting = { blockAds: true, solveCaptchas: true, recordSession: true, logSeesion: true }

        if (browser.sessionId) {
            const debug = await bb.session.debug(browser.sessionId).catch(() => null)
            liveViewURL = debug?.debuggerFullscreenUrl || debug?.debuggerUrl || "";
            stagehand = await Stagehand.create({ browser })
            page = await stagehand.browser.context.activePage();
        }
    } catch (error) {
        await browser?.close?.().catch(() => { });
        throw new Error(`Browserbase cloud browser session failed: ${error.message}`);

    }
    const sessionId = browser.sessionId || "";

    return {
        engine: "stagehand",
        sessionId,
        liveViewUrl,
        browser,
        stagehand,
        page,
        async close() {
            await stagehand?.close().catch(() => { })
            await browser?.close().catch(() => { })
            if (sessionId) {
                await bb.seesions.update(sessionId, {
                    ...(projectId ? { projectId } : {}),
                    status: "REQUEST_RELEASE"
                }).catch(() => {

                })

            }

        }
    }
}