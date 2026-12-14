export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface ReadPageInput {
	/** 가져올 페이지 주소(http/https). */
	url: string;
	/** markdown(기본)·text·html. */
	format?: string;
	/** 본문 최대 글자 수(기본 40,000). */
	max_chars?: number;
	/** true 면 브라우저로 렌더링합니다. */
	javascript?: boolean;
}
/** 페이지를 Markdown 으로 읽기 */
export function readPage(input: ReadPageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ScrapePageInput {
	/** 가져올 페이지 주소(http/https). html 을 보내면 생략할 수 있습니다. */
	url?: string;
	/** markdown·text·html·links·metadata·json_ld·tables 중 선택(기본 markdown). */
	formats?: unknown;
	/** true 면 브라우저로 렌더링합니다. */
	javascript?: boolean;
	/** 캐시 허용 시간(ms). 0 이면 항상 새로 가져옵니다. */
	max_age_ms?: number;
	/** 주소 대신 변환할 HTML 원문(5MB 이하). 수집 없이 Markdown 으로 바꿉니다. */
	html?: string;
	/** 뺄 CSS 선택자(쉼표로 여러 개). */
	remove_selector?: string;
	/** false 면 광고 자리 제거를 끕니다(기본 true). */
	block_ads?: boolean;
}
/** 본문·링크·메타 한 번에 */
export function scrapePage(input: ScrapePageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface PageMetadataInput {
	/** 가져올 페이지 주소(http/https). */
	url: string;
	/** 캐시 허용 시간(ms). 0 이면 항상 새로 가져옵니다. */
	max_age_ms?: number;
}
/** 제목·OG·canonical·JSON-LD */
export function pageMetadata(input: PageMetadataInput, options?: ApickOptions): Promise<ApickResponse>;

export interface PageLinksInput {
	/** 가져올 페이지 주소(http/https). */
	url: string;
	/** 링크 수 상한(1~2000, 기본 500). */
	max_links?: number;
	/** true 면 같은 사이트 링크만 돌려줍니다(기본 true). */
	same_origin?: boolean;
}
/** 페이지 링크 추출 */
export function pageLinks(input: PageLinksInput, options?: ApickOptions): Promise<ApickResponse>;

export interface PdfTextInput {
	/** PDF 주소(http/https). */
	url: string;
	/** 캐시 허용 시간(ms). 0 이면 항상 새로 가져옵니다. */
	max_age_ms?: number;
}
/** PDF 글자 추출 */
export function pdfText(input: PdfTextInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	readPage(input: ReadPageInput, options?: ApickOptions): Promise<ApickResponse>;
	scrapePage(input: ScrapePageInput, options?: ApickOptions): Promise<ApickResponse>;
	pageMetadata(input: PageMetadataInput, options?: ApickOptions): Promise<ApickResponse>;
	pageLinks(input: PageLinksInput, options?: ApickOptions): Promise<ApickResponse>;
	pdfText(input: PdfTextInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof readPage;
export default main;
