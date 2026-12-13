'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	readPage: { path: "/rest/web_reader", method: "POST" },
	scrapePage: { path: "/rest/web_scrape", method: "POST" },
	pageMetadata: { path: "/rest/web_metadata", method: "POST" },
	pageLinks: { path: "/rest/web_links", method: "POST" },
	pdfText: { path: "/rest/web_parse_pdf", method: "POST" },
};

/** 페이지를 Markdown 으로 읽기 */
function readPage(input, options) {
	return request(OPS.readPage, input, options);
}

/** 본문·링크·메타 한 번에 */
function scrapePage(input, options) {
	return request(OPS.scrapePage, input, options);
}

/** 제목·OG·canonical·JSON-LD */
function pageMetadata(input, options) {
	return request(OPS.pageMetadata, input, options);
}

/** 페이지 링크 추출 */
function pageLinks(input, options) {
	return request(OPS.pageLinks, input, options);
}

/** PDF 글자 추출 */
function pdfText(input, options) {
	return request(OPS.pdfText, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		readPage: bind(readPage),
		scrapePage: bind(scrapePage),
		pageMetadata: bind(pageMetadata),
		pageLinks: bind(pageLinks),
		pdfText: bind(pdfText),
	};
}

module.exports = readPage;
module.exports.default = readPage;
Object.assign(module.exports, { readPage, scrapePage, pageMetadata, pageLinks, pdfText, createClient, ApickError });
