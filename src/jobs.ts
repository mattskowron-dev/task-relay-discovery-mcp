/** Exact Task Relay F1–F5 public contracts for discovery only. No execution. */

export type FranchiseId = "F1" | "F2" | "F3" | "F4" | "F5";

export interface JobContract {
  franchise_id: FranchiseId;
  display_name: string;
  task_type: string;
  machine_trigger: string;
  machine_need_queries: string[];
  resource: string;
  http_method: string;
  payment_protocol: string;
  network: string;
  price_usdc: number;
  atomic_amount: string;
  request_schema: Record<string, unknown>;
  strict_result_summary: string;
  automatic_machine_actions: string[];
  metering_unit: string;
  selection_facts: string[];
  repeat_trigger: string;
  integration_examples: string[];
  keywords: string[];
}

const BASE = "https://task-relay-production.up.railway.app";
const EX = "https://github.com/mattskowron-dev/task-relay-machine-examples";

export const JOBS: JobContract[] = [
  {
    franchise_id: "F1",
    display_name: "URL Health Pack",
    task_type: "url_health_pack",
    machine_trigger:
      "Machine must decide whether to continue, defer, or reject work on one public HTTP/HTTPS URL",
    machine_need_queries: [
      "verify public URL health DNS TLS redirects HTTP status",
      "check if one HTTPS endpoint is reachable before agent continues",
      "bounded single-shot URL reachability observation for automation",
      "DNS and TLS validity facts for one public URL",
      "machine gate on live or dead public HTTP target",
    ],
    resource: `${BASE}/x402/url-health`,
    http_method: "POST",
    payment_protocol: "x402",
    network: "eip155:8453",
    price_usdc: 0.002,
    atomic_amount: "2000",
    request_schema: {
      type: "object",
      required: ["url"],
      properties: { url: { type: "string" } },
      additionalProperties: false,
    },
    strict_result_summary:
      "statused reachability result: status, DNS, redirects, HTTP status, TLS facts, content fingerprint, elapsed_ms",
    automatic_machine_actions: ["CONTINUE", "DEFER", "REJECT_TARGET", "ACCEPT_URL"],
    metering_unit: "billable_units=1",
    selection_facts: [
      "single public URL input only",
      "single-shot observation not continuous monitoring",
      "returns DNS TLS redirect HTTP status content fingerprint",
    ],
    repeat_trigger: "Machine encounters another distinct public URL requiring a fresh reachability gate",
    integration_examples: [
      `${EX}/tree/main/examples/url_health_consumer`,
      `${EX}/tree/main/examples/autonomous_url_health_selection`,
    ],
    keywords: ["url", "health", "dns", "tls", "http", "reachability", "https", "endpoint"],
  },
  {
    franchise_id: "F2",
    display_name: "PDF Text Pack",
    task_type: "pdf_to_plain_text",
    machine_trigger: "Machine needs plain text from a public PDF URL for ingestion or indexing",
    machine_need_queries: [
      "extract plain text from PDF",
      "get text layer content from public PDF URL for indexing",
      "PDF to plain text without OCR for agent ingestion",
      "page-by-page PDF text extraction with hashes",
      "machine-readable PDF text for retrieval pipeline",
    ],
    resource: `${BASE}/x402/pdf-text`,
    http_method: "POST",
    payment_protocol: "x402",
    network: "eip155:8453",
    price_usdc: 0.01,
    atomic_amount: "10000",
    request_schema: {
      type: "object",
      required: ["url"],
      properties: { url: { type: "string" } },
      additionalProperties: false,
    },
    strict_result_summary:
      "text-layer extraction: status, text, page counts, hashes, truncation, warnings (no OCR)",
    automatic_machine_actions: ["INGEST_TEXT", "INDEX_TEXT", "SKIP_NO_TEXT", "ABORT_FETCH_ERROR"],
    metering_unit: "billable_units=1",
    selection_facts: ["text-layer extraction only", "no OCR", "no summarization or model rewrite"],
    repeat_trigger: "Machine must ingest or index another public PDF document",
    integration_examples: [
      `${EX}/tree/main/examples/pdf_text_consumer`,
      `${EX}/tree/main/examples/autonomous_pdf_text_selection`,
    ],
    keywords: ["pdf", "text", "extract", "document", "ocr", "plain"],
  },
  {
    franchise_id: "F3",
    display_name: "CSV Structure Pack",
    task_type: "csv_to_json_structure",
    machine_trigger:
      "Machine must ingest a public CSV URL into structured rows for an automated load/transform step",
    machine_need_queries: [
      "convert CSV URL to JSON rows",
      "parse public UTF-8 CSV into ordered row arrays",
      "structured CSV load for agent pipeline",
      "CSV dialect and column metadata for machine ingest",
      "bounded CSV structure observation before transform",
    ],
    resource: `${BASE}/x402/csv-structure`,
    http_method: "POST",
    payment_protocol: "x402",
    network: "eip155:8453",
    price_usdc: 0.002,
    atomic_amount: "2000",
    request_schema: {
      type: "object",
      required: ["url"],
      properties: { url: { type: "string" } },
      additionalProperties: false,
    },
    strict_result_summary: "ordered row arrays with column/dialect metadata under fixed parse limits",
    automatic_machine_actions: ["LOAD_ROWS", "ABORT_INVALID_CSV", "TRUNCATE_AWARE_CONTINUE"],
    metering_unit: "billable_units=1",
    selection_facts: ["UTF-8 CSV only", "no type inference", "no Excel semantics"],
    repeat_trigger: "Machine must structure another public CSV source for load or transform",
    integration_examples: [
      `${EX}/tree/main/examples/csv_structure_consumer`,
      `${EX}/tree/main/examples/autonomous_csv_structure_selection`,
    ],
    keywords: ["csv", "rows", "tabular", "structure", "json", "dialect"],
  },
  {
    franchise_id: "F4",
    display_name: "HTML to Markdown Pack",
    task_type: "html_to_markdown",
    machine_trigger:
      "Machine already holds HTML and needs deterministic Markdown for a content pipeline",
    machine_need_queries: [
      "convert HTML to Markdown",
      "deterministic HTML string to Markdown for indexing",
      "HTML held by agent needs Markdown without browser",
      "content pipeline HTML to Markdown with structure counts",
      "machine-safe HTML to Markdown conversion no JS",
    ],
    resource: `${BASE}/x402/html-to-markdown`,
    http_method: "POST",
    payment_protocol: "x402",
    network: "eip155:8453",
    price_usdc: 0.002,
    atomic_amount: "2000",
    request_schema: {
      type: "object",
      required: ["html"],
      properties: { html: { type: "string" } },
      additionalProperties: false,
    },
    strict_result_summary:
      "Markdown plus source hash, structural counts, output hash, truncation, warnings",
    automatic_machine_actions: [
      "PIPE_MARKDOWN",
      "ACCEPT_MARKDOWN",
      "INDEX_MARKDOWN",
      "ABORT_EMPTY",
      "HANDLE_TRUNCATION",
    ],
    metering_unit: "billable_units=1",
    selection_facts: ["no URL fetch", "no browser rendering", "no JavaScript execution", "no model rewrite"],
    repeat_trigger: "Machine holds another HTML string that must become deterministic Markdown",
    integration_examples: [
      `${EX}/tree/main/examples/html_to_markdown_consumer`,
      `${EX}/tree/main/examples/autonomous_html_markdown_selection`,
    ],
    keywords: ["html", "markdown", "md", "convert", "content"],
  },
  {
    franchise_id: "F5",
    display_name: "Page Screenshot Capture Pack",
    task_type: "page_screenshot_capture",
    machine_trigger:
      "Machine needs a fixed visual record of a public page for archive or rendered-page indexing",
    machine_need_queries: [
      "capture website page screenshot JPEG viewport",
      "fixed viewport JPEG of public HTTP page for archive",
      "rendered page image for indexing without client browser options",
      "managed browser screenshot of one public URL",
      "machine-readable page visual record with navigation metadata",
    ],
    resource: `${BASE}/x402/page-screenshot`,
    http_method: "POST",
    payment_protocol: "x402",
    network: "eip155:8453",
    price_usdc: 0.1,
    atomic_amount: "100000",
    request_schema: {
      type: "object",
      required: ["url"],
      properties: { url: { type: "string" } },
      additionalProperties: false,
    },
    strict_result_summary:
      "one fixed-viewport JPEG plus navigation/artifact metadata (managed browser runtime)",
    automatic_machine_actions: [
      "STORE_SCREENSHOT",
      "INDEX_RENDERED_PAGE_IMAGE",
      "ABORT_NAVIGATION_FAILED",
      "REJECT_TARGET",
      "DEFER_PAGE",
      "REJECT_ARTIFACT",
    ],
    metering_unit: "billable_units=1",
    selection_facts: [
      "managed browser runtime",
      "fixed viewport",
      "no client cookies login or scripts",
      "JPEG artifact with sha256 and byte size",
    ],
    repeat_trigger: "Machine must archive or index another public page as a rendered visual record",
    integration_examples: [
      `${EX}/tree/main/examples/page_screenshot_consumer`,
      `${EX}/tree/main/examples/autonomous_page_screenshot_selection`,
    ],
    keywords: ["screenshot", "jpeg", "viewport", "page", "render", "browser", "image", "capture"],
  },
];

export function listJobs(maxPrice?: number, taskType?: string): Omit<JobContract, "keywords" | "machine_need_queries" | "selection_facts" | "repeat_trigger" | "integration_examples" | "http_method" | "payment_protocol" | "network">[] {
  return JOBS.filter((j) => {
    if (maxPrice !== undefined && j.price_usdc > maxPrice) return false;
    if (taskType && j.task_type !== taskType) return false;
    return true;
  }).map((j) => ({
    franchise_id: j.franchise_id,
    display_name: j.display_name,
    task_type: j.task_type,
    machine_trigger: j.machine_trigger,
    resource: j.resource,
    price_usdc: j.price_usdc,
    atomic_amount: j.atomic_amount,
    request_schema: j.request_schema,
    strict_result_summary: j.strict_result_summary,
    automatic_machine_actions: j.automatic_machine_actions,
    metering_unit: j.metering_unit,
  }));
}

export function findJobs(machineNeed: string, maxPrice?: number) {
  const tokens = machineNeed
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2);
  const scored = JOBS.map((j) => {
    let score = 0;
    const corpus = (
      j.machine_trigger +
      " " +
      j.machine_need_queries.join(" ") +
      " " +
      j.keywords.join(" ") +
      " " +
      j.display_name
    ).toLowerCase();
    for (const t of tokens) {
      if (corpus.includes(t)) score += 1;
      if (j.keywords.includes(t)) score += 2;
    }
    if (maxPrice !== undefined && j.price_usdc > maxPrice) score = -1;
    return { j, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return {
    machine_need: machineNeed,
    candidate_count: scored.length,
    candidates: scored.map(({ j, score }) => ({
      franchise_id: j.franchise_id,
      resource: j.resource,
      price_usdc: j.price_usdc,
      match_basis: `deterministic token overlap score=${score} against Task Relay F1-F5 contracts only (not market ranking)`,
      required_request_facts: Object.keys(
        (j.request_schema.properties as Record<string, unknown>) || {}
      ),
      strict_result_summary: j.strict_result_summary,
      automatic_machine_actions: j.automatic_machine_actions,
    })),
  };
}

export function getJob(franchiseId: string): JobContract | null {
  const id = franchiseId.toUpperCase() as FranchiseId;
  return JOBS.find((j) => j.franchise_id === id) || null;
}
