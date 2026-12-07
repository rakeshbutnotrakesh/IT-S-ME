export type N8nTemplateCategory =
  | 'Document Q&A & RAG'
  | 'AI Chat'
  | 'EdTech & Tutor'
  | 'HR Automation';

export interface N8nWorkflowNodeSpec {
  id: string;
  name: string;
  n8nType: string;
  role: string;
  branch?: 'main' | 'ingest' | 'query' | 'pass' | 'reject' | 'ai';
  detail: string;
}

export interface N8nTemplateItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: N8nTemplateCategory;
  jsonPath: string;
  downloadName: string;
  nodeCount: number;
  triggerType: string;
  llmModel: string;
  integrations: string[];
  summary: string;
  architectureOverview: string;
  nodes: N8nWorkflowNodeSpec[];
  codeSectionTitle: string;
  codeLanguage: 'Prompt' | 'JavaScript' | 'Prompt + JS';
  codeSnippet: string;
  setupSteps: string[];
  useCases: string[];
}

export const n8nTemplates: N8nTemplateItem[] = [
  {
    id: 'chatbyte',
    index: 'T-01',
    name: 'Chatbyte',
    subtitle: 'Minimalist Groq Conversational Starter',
    category: 'AI Chat',
    jsonPath: '/assets/aistudio/chatbyte_daa786e0.json',
    downloadName: 'chatbyte-workflow-template.json',
    nodeCount: 3,
    triggerType: 'Chat Trigger (Webhook)',
    llmModel: 'openai/gpt-oss-120b (Groq)',
    integrations: ['n8n Chat Trigger', 'Basic LLM Chain', 'Groq Chat Model'],
    summary:
      'Clean 3-node conversational endpoint connecting an n8n Chat Trigger directly to a Basic LLM Chain backed by Groq 120B inference.',
    architectureOverview:
      'Designed as a low-latency conversational base template. Incoming webhook chat messages pass immediately into LangChain Basic LLM Chain with MCP availability enabled for external agent discovery.',
    nodes: [
      {
        id: 'chat-trigger',
        name: 'When chat message received',
        n8nType: '@n8n/n8n-nodes-langchain.chatTrigger',
        role: 'Webhook Chat Entry',
        branch: 'main',
        detail: 'Listens on a dedicated webhook endpoint for real-time user chat messages.',
      },
      {
        id: 'llm-chain',
        name: 'Basic LLM Chain',
        n8nType: '@n8n/n8n-nodes-langchain.chainLlm',
        role: 'Prompt Orchestrator',
        branch: 'main',
        detail: 'Routes incoming chatInput straight to the connected language model and returns the response.',
      },
      {
        id: 'groq-model',
        name: 'Groq Chat Model',
        n8nType: '@n8n/n8n-nodes-langchain.lmChatGroq',
        role: 'LLM Provider',
        branch: 'ai',
        detail: 'Executes fast inference using model openai/gpt-oss-120b via Groq API credentials.',
      },
    ],
    codeSectionTitle: 'Workflow Topology & Model Config',
    codeLanguage: 'Prompt',
    codeSnippet: `// Trigger: @n8n/n8n-nodes-langchain.chatTrigger (v1.4)
// Chain:   @n8n/n8n-nodes-langchain.chainLlm (v1.9)
// Model:   openai/gpt-oss-120b via Groq Chat Model

Connection Map:
[When chat message received] --(main)--> [Basic LLM Chain]
[Groq Chat Model]           --(ai_languageModel)--> [Basic LLM Chain]

Settings:
- executionOrder: "v1"
- binaryMode: "separate"
- availableInMCP: true`,
    setupSteps: [
      'Import chatbyte-workflow-template.json into your n8n canvas.',
      'Select or create your Groq API credential on the Groq Chat Model node.',
      'Activate the workflow and test with the built-in n8n Chat panel or embedded webhook URL.',
    ],
    useCases: [
      'Rapid AI chatbot prototyping',
      'Testing Groq 120B response latency',
      'Starter scaffold for custom system prompts',
    ],
  },
  {
    id: 'docbyte',
    index: 'T-02',
    name: 'Docbyte',
    subtitle: 'Zero-Hallucination PDF & MTM Note Q&A',
    category: 'Document Q&A & RAG',
    jsonPath: '/assets/aistudio/Docbyte_8cd251bb.json',
    downloadName: 'docbyte-workflow-template.json',
    nodeCount: 6,
    triggerType: 'Form Trigger (Text + PDF)',
    llmModel: 'openai/gpt-oss-20b (Groq)',
    integrations: ['n8n Form Trigger', 'Extract PDF', 'JS Regex Cleaner', 'Groq Chat Model', 'Form Completion'],
    summary:
      'Form-driven PDF analyzer that cleans raw extracted text, parses contact patterns in JavaScript, and strictly answers questions using only the uploaded document.',
    architectureOverview:
      'Built for strict source fidelity. Extracts PDF binaries from the "Note" upload field, normalizes whitespace in a JS Code node, extracts optional contact metadata (name, email, phone, GitHub, LinkedIn), and enforces source-locked Q&A before rendering a completion screen.',
    nodes: [
      {
        id: 'form-trigger',
        name: 'form',
        n8nType: 'n8n-nodes-base.formTrigger',
        role: 'Input Form',
        branch: 'main',
        detail: 'Collects "Question" text input and "Note" binary PDF file.',
      },
      {
        id: 'pdf-extract',
        name: 'extraction',
        n8nType: 'n8n-nodes-base.extractFromFile',
        role: 'PDF Text Parser',
        branch: 'main',
        detail: 'Runs operation "pdf" on binaryPropertyName "Note" to pull raw text.',
      },
      {
        id: 'js-clean',
        name: 'code',
        n8nType: 'n8n-nodes-base.code',
        role: 'Normalizer & Regex Extractor',
        branch: 'main',
        detail: 'Sanitizes newlines/spaces and regex-parses name, email, +91 phone, GitHub, and LinkedIn.',
      },
      {
        id: 'llm-brain',
        name: 'brain',
        n8nType: '@n8n/n8n-nodes-langchain.chainLlm',
        role: 'Source-Locked Q&A Chain',
        branch: 'main',
        detail: 'Injects cleaned text and original form Question under strict anti-hallucination rules.',
      },
      {
        id: 'groq-20b',
        name: 'Groq Chat Model',
        n8nType: '@n8n/n8n-nodes-langchain.lmChatGroq',
        role: 'LLM Provider',
        branch: 'ai',
        detail: 'Runs openai/gpt-oss-20b connected via ai_languageModel.',
      },
      {
        id: 'form-answer',
        name: 'answer',
        n8nType: 'n8n-nodes-base.form',
        role: 'Completion Output',
        branch: 'main',
        detail: 'Displays completion screen with {{ $json.text }} directly to the user.',
      },
    ],
    codeSectionTitle: 'JS Text Normalizer & Strict Grounding Prompt',
    codeLanguage: 'Prompt + JS',
    codeSnippet: `// Code Node: Clean extracted PDF text & extract metadata
const cleanText = ($json.text || "")
  .replace(/\\\\n/g, "\\n")
  .replace(/\\r/g, "")
  .replace(/[ \\t]+/g, " ")
  .replace(/\\n{3,}/g, "\\n\\n")
  .trim();

const email = cleanText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}/i)?.[0] || "";
const phone = cleanText.match(/(?:\\+91[\\s-]?)?[6-9]\\d{9}/)?.[0] || "";

// Brain Node System Guardrail:
"Use ONLY the content contained in the uploaded MTM note.
If the answer is not available in the uploaded note, say exactly:
'Information not found in the uploaded MTM note.'"`,
    setupSteps: [
      'Import docbyte-workflow-template.json into n8n.',
      'Attach your Groq API credential to the Groq Chat Model node.',
      'Customize the form title or source-restriction prompt domain if needed, then execute via Form URL.',
    ],
    useCases: [
      'Zero-hallucination academic note Q&A',
      'Resume or PDF metadata extraction',
      'Compliance-safe document lookup forms',
    ],
  },
  {
    id: 'file-only-qa-rag',
    index: 'T-03',
    name: 'File Only Q&A - RAG',
    subtitle: 'NVIDIA Nemotron 120B Study Assistant',
    category: 'Document Q&A & RAG',
    jsonPath: '/assets/aistudio/File_Only_Q_A_-_RAG_572175a6.json',
    downloadName: 'file-only-qa-rag-template.json',
    nodeCount: 6,
    triggerType: 'Form Trigger (Question + File)',
    llmModel: 'nvidia/nemotron-3-super-120b-a12b',
    integrations: ['n8n Form Trigger', 'Extract PDF', 'JS Word Counter', 'NVIDIA Nemotron LLM', 'Form Completion'],
    summary:
      'Study-focused PDF Q&A pipeline combining deterministic PDF text extraction, JavaScript word-count metrics, and NVIDIA Nemotron 120B reasoning.',
    architectureOverview:
      'Accepts a student question and uploaded PDF file through a two-field form trigger, extracts full text, computes exact word count for diagnostics in JavaScript, and queries NVIDIA Nemotron Super 120B before displaying the response.',
    nodes: [
      {
        id: 'form-submit',
        name: 'On form submission',
        n8nType: 'n8n-nodes-base.formTrigger',
        role: 'Study Input Form',
        branch: 'main',
        detail: 'Captures "question" text input and "file" PDF upload.',
      },
      {
        id: 'extract-file',
        name: 'Extract from File',
        n8nType: 'n8n-nodes-base.extractFromFile',
        role: 'PDF Text Extraction',
        branch: 'main',
        detail: 'Extracts raw PDF text from binary property "file".',
      },
      {
        id: 'js-wordcount',
        name: 'Code in JavaScript',
        n8nType: 'n8n-nodes-base.code',
        role: 'Document Metrics',
        branch: 'main',
        detail: 'Attaches documentText and wordCount to every item payload.',
      },
      {
        id: 'nemotron-chain',
        name: 'Basic LLM Chain',
        n8nType: '@n8n/n8n-nodes-langchain.chainLlm',
        role: 'Study Assistant Prompt',
        branch: 'main',
        detail: 'Formats PDF CONTENT + USER QUESTION with plain-language fallback rules.',
      },
      {
        id: 'nvidia-model',
        name: 'NVIDIA Nemotron Chat Model',
        n8nType: '@n8n/n8n-nodes-langchain.lmChatNvidia',
        role: 'NVIDIA NIM Inference',
        branch: 'ai',
        detail: 'Uses nvidia/nemotron-3-super-120b-a12b via NVIDIA API credentials.',
      },
      {
        id: 'form-complete',
        name: 'Form',
        n8nType: 'n8n-nodes-base.form',
        role: 'Completion Page',
        branch: 'main',
        detail: 'Renders the final generated answer back in the browser form.',
      },
    ],
    codeSectionTitle: 'Word Count Pre-Processor & Nemotron Prompt',
    codeLanguage: 'Prompt + JS',
    codeSnippet: `// Code in JavaScript node
const items = $input.all();
for (const item of items) {
  const text = item.json.text || "";
  item.json.documentText = text;
  item.json.wordCount = text.trim() === ""
    ? 0
    : text.trim().split(/\\s+/).length;
}
return items;

// Prompt Template:
"Use the following PDF content to answer the user's question.
PDF CONTENT: {{ $json.text }}
USER QUESTION: {{ $('On form submission').item.json.question }}
If unavailable, reply: 'Sorry, I could not find this information in the uploaded PDF.'"`,
    setupSteps: [
      'Import file-only-qa-rag-template.json into n8n.',
      'Configure your NVIDIA NIM / API key in the NVIDIA Nemotron Chat Model credentials.',
      'Open the Form Trigger test/production URL, upload a study PDF, and submit a question.',
    ],
    useCases: [
      'Exam revision over lecture PDFs',
      'Evaluating NVIDIA Nemotron 120B comprehension',
      'Quick single-document study Q&A',
    ],
  },
  {
    id: 'sbyte',
    index: 'T-04',
    name: 'Sbyte',
    subtitle: "Professor Sbyte's Multi-Mode Study Clinic",
    category: 'EdTech & Tutor',
    jsonPath: '/assets/aistudio/Sbyte_e87271fb.json',
    downloadName: 'sbyte-workflow-template.json',
    nodeCount: 5,
    triggerType: 'Form Trigger (4 Fields + Mode)',
    llmModel: 'openai/gpt-oss-20b (Groq)',
    integrations: ['n8n Form Trigger', 'Sassy LLM Chain', 'Groq Chat Model', 'Markdown-to-HTML Formatter', 'Form Ending'],
    summary:
      'Adaptive study guide generator offering 3 study modes (ELI5, Speedrun, Deep Dive), persona-driven explanations via Groq, and a custom JS Markdown-to-HTML card renderer.',
    architectureOverview:
      'Turns any syllabus topic into an engaging formatted HTML study clinic card. Reads Name, Subject, Topic, and Study Mode dropdown, instructs the LLM to adapt depth to the chosen mode, and compiles Markdown headings, bold emphasis, and lists into styled HTML for the Form Ending screen.',
    nodes: [
      {
        id: 'sbyte-form',
        name: 'On form submission',
        n8nType: 'n8n-nodes-base.formTrigger',
        role: 'Clinic Intake Form',
        branch: 'main',
        detail: 'Captures Name, Subject, Topic, and Study Mode (ELI5 / Speedrun / Deep Dive).',
      },
      {
        id: 'sassy-chain',
        name: 'Sassy LLM Chain',
        n8nType: '@n8n/n8n-nodes-langchain.chainLlm',
        role: 'Adaptive Persona Tutor',
        branch: 'main',
        detail: 'Switches teaching style across Explain like Im 5, Speedrun, and Deep Dive.',
      },
      {
        id: 'groq-sbyte',
        name: 'Groq Model',
        n8nType: '@n8n/n8n-nodes-langchain.lmChatGroq',
        role: 'LLM Provider',
        branch: 'ai',
        detail: 'Powered by openai/gpt-oss-20b.',
      },
      {
        id: 'format-blog',
        name: 'Format as Blog',
        n8nType: 'n8n-nodes-base.code',
        role: 'Markdown → HTML Compiler',
        branch: 'main',
        detail: 'Strips code fences and transforms ###, ##, **bold**, and bullets into styled HTML.',
      },
      {
        id: 'form-ending',
        name: 'Form Ending',
        n8nType: 'n8n-nodes-base.form',
        role: 'HTML Completion Card',
        branch: 'main',
        detail: 'Displays {{ $json.content }} inside "Professor Sbyte\'s Response".',
      },
    ],
    codeSectionTitle: 'Markdown-to-HTML Post-Processor (Code Node)',
    codeLanguage: 'JavaScript',
    codeSnippet: `// Format as Blog node: Convert AI Markdown into styled HTML
let output = ($input.first().json.text || "").trim()
  .replace(/^\\\`\\\`\\\`json\\s*/i, "")
  .replace(/^\\\`\\\`\\\`\\s*/i, "")
  .replace(/\\s*\\\`\\\`\\\`$/i, "");

let htmlContent = output
  .replace(/^### (.*$)/gim, '<h3 style="color:#2c3e50;">$1</h3>')
  .replace(/^## (.*$)/gim, '<h2 style="border-bottom:2px solid #ecf0f1;">$1</h2>')
  .replace(/\\*\\*(.*?)\\*\\*/g, '<strong style="color:#e74c3c;">$1</strong>')
  .replace(/^\\s*[-*] (.*$)/gim, '<li>$1</li>')
  .replace(/\\n/g, '<br>');

return { json: { content: \`<div style="padding:25px;">\${htmlContent}</div>\` } };`,
    setupSteps: [
      'Import sbyte-workflow-template.json into n8n.',
      'Connect your Groq API credentials to the Groq Model node.',
      'Submit any Subject + Topic + Study Mode in the form to generate a styled HTML study guide.',
    ],
    useCases: [
      'Interactive concept explainers for students',
      'Multi-difficulty study guide generation',
      'Formatting LLM Markdown cleanly inside n8n Forms',
    ],
  },
  {
    id: 'documind',
    index: 'T-05',
    name: 'Documind',
    subtitle: 'Vector RAG Document Agent (Gemini + Groq)',
    category: 'Document Q&A & RAG',
    jsonPath: '/assets/aistudio/Documind_c0bf91dc.json',
    downloadName: 'documind-workflow-template.json',
    nodeCount: 9,
    triggerType: 'Dual Trigger (Form Upload + Chat)',
    llmModel: 'openai/gpt-oss-20b + Gemini Embeddings',
    integrations: [
      'In-Memory Vector Store',
      'Gemini Embeddings',
      'Recursive Text Splitter',
      'LangChain AI Agent',
      'Groq Chat Model',
    ],
    summary:
      'Full two-pipeline semantic RAG system: ingests uploaded files with Recursive Text Splitting & Gemini Embeddings into an In-Memory Vector Store, then serves a tool-using AI Agent.',
    architectureOverview:
      'Separates document indexing from conversational retrieval cleanly using a shared memoryKey ("Document_"). Pipeline 1 splits uploaded documents (chunkOverlap: 500) and stores Gemini vector embeddings. Pipeline 2 handles live chat via an AI Agent (maxIterations: 10) that calls Document Search as a tool.',
    nodes: [
      {
        id: 'upload-doc',
        name: 'Upload Document',
        n8nType: 'n8n-nodes-base.formTrigger',
        role: 'Ingestion Form',
        branch: 'ingest',
        detail: 'Required file upload form that triggers vector indexing.',
      },
      {
        id: 'text-splitter',
        name: 'Text Splitter',
        n8nType: '@n8n/n8n-nodes-langchain.textSplitterRecursiveCharacterTextSplitter',
        role: 'Chunking Engine',
        branch: 'ingest',
        detail: 'Recursive splitter configured with chunkOverlap: 500.',
      },
      {
        id: 'doc-loader',
        name: 'Document Loader',
        n8nType: '@n8n/n8n-nodes-langchain.documentDefaultDataLoader',
        role: 'Document Parser',
        branch: 'ingest',
        detail: 'Feeds chunked text streams into the Storage vector store.',
      },
      {
        id: 'storage-vec',
        name: 'Storage',
        n8nType: '@n8n/n8n-nodes-langchain.vectorStoreInMemory',
        role: 'Vector Insert Store',
        branch: 'ingest',
        detail: 'Inserts embedded chunks under memoryKey "Document_".',
      },
      {
        id: 'gemini-embed',
        name: 'Gemini Embeddings',
        n8nType: '@n8n/n8n-nodes-langchain.embeddingsGoogleGemini',
        role: 'Vector Embedder',
        branch: 'ai',
        detail: 'Shared embedding model powering both Storage insert and Document Search retrieval.',
      },
      {
        id: 'bot-trigger',
        name: 'Bot',
        n8nType: '@n8n/n8n-nodes-langchain.chatTrigger',
        role: 'Chat Trigger',
        branch: 'query',
        detail: 'Receives live conversational user queries.',
      },
      {
        id: 'doc-search',
        name: 'Document Search',
        n8nType: '@n8n/n8n-nodes-langchain.vectorStoreInMemory',
        role: 'Retrieve-as-Tool',
        branch: 'query',
        detail: 'Searches memoryKey "Document_" whenever user asks document-grounded questions.',
      },
      {
        id: 'ai-agent',
        name: 'AI Agent',
        n8nType: '@n8n/n8n-nodes-langchain.agent',
        role: 'Tool-Using Agent',
        branch: 'query',
        detail: 'Max 10 iterations; returns concise direct replies or structured # Title blog answers.',
      },
      {
        id: 'groq-agent',
        name: 'Groq Chat Model',
        n8nType: '@n8n/n8n-nodes-langchain.lmChatGroq',
        role: 'Reasoning LLM',
        branch: 'ai',
        detail: 'Runs openai/gpt-oss-20b connected to the AI Agent.',
      },
    ],
    codeSectionTitle: 'AI Agent System Prompt & RAG Guardrails',
    codeLanguage: 'Prompt',
    codeSnippet: `You are Documind, a professional AI document assistant and document Q&A chatbot.

DOCUMENT SEARCH RULES:
1. If the user's question can be answered from the uploaded document, ALWAYS use the connected document search tool before answering.
2. Questions about identity, resume, education, skills, projects, or experience MUST check the document first.
3. If not found, respond: "I couldn't find this information in the uploaded document."
4. Never mention embeddings, vector stores, retrieval tools, or internal nodes.

ANSWER STYLE:
- Simple questions -> short concise answer.
- Detailed questions -> clean blog format (# Title / ## Key Information / ## Details / ## Conclusion).`,
    setupSteps: [
      'Import documind-workflow-template.json into n8n.',
      'Add your Google Gemini (PaLM) API credential to Gemini Embeddings and Groq API credential to Groq Chat Model.',
      'Run Upload Document form once to index a file into memoryKey "Document_", then open the Bot chat to query it.',
    ],
    useCases: [
      'Multi-turn semantic chat over large PDFs',
      'Hybrid Gemini Embeddings + Groq LLM stack',
      'Tool-augmented AI Agent architecture reference',
    ],
  },
  {
    id: 'resumebyte',
    index: 'T-06',
    name: 'Resumebyte',
    subtitle: 'AI Resume Screening, Scoring & HR Routing',
    category: 'HR Automation',
    jsonPath: '/assets/aistudio/Resumebyte_113675ee.json',
    downloadName: 'resumebyte-workflow-template.json',
    nodeCount: 10,
    triggerType: 'Form Trigger (5 Fields + Resume PDF)',
    llmModel: 'openai/gpt-oss-20b (Groq)',
    integrations: ['n8n Form', 'PDF Extract', 'Groq LLM', 'JS JSON Validator', 'If Branch', 'Google Sheets', 'Gmail'],
    summary:
      'Production-grade HR pipeline: extracts PDF resumes, scores 6 weighted criteria out of 100 as strict JSON, validates bounds in JS, logs PASS vs REVIEW/REJECT to Google Sheets, and emails candidates via Gmail.',
    architectureOverview:
      'Automates end-to-end applicant triage. Captures Name, Email, Phone, Role (HR/DM/MD/Employee/Intern), and Resume PDF; prompts Groq for a 100-point structured evaluation JSON; sanitizes & verifies score invariants in JavaScript; branches on PASS (>=70) to write into "Accept" or "Rejected" Google Sheets and dispatch status-specific Gmail updates.',
    nodes: [
      {
        id: 'hr-form',
        name: 'On form submission',
        n8nType: 'n8n-nodes-base.formTrigger',
        role: 'Applicant Intake',
        branch: 'main',
        detail: 'Captures Name, Email, Phone, Role dropdown (HR/DM/MD/Employee/Intern), and Resume PDF.',
      },
      {
        id: 'resume-pdf',
        name: 'Extract from File',
        n8nType: 'n8n-nodes-base.extractFromFile',
        role: 'Resume PDF Parser',
        branch: 'main',
        detail: 'Reads binary property "Resume" into structured text.',
      },
      {
        id: 'rubric-llm',
        name: 'Basic LLM Chain',
        n8nType: '@n8n/n8n-nodes-langchain.chainLlm',
        role: '100-Pt Rubric Evaluator',
        branch: 'main',
        detail: 'Scores Skills(30), Education(15), Projects(20), Experience(15), Certs(10), Quality(10).',
      },
      {
        id: 'groq-hr',
        name: 'Groq Chat Model',
        n8nType: '@n8n/n8n-nodes-langchain.lmChatGroq',
        role: 'LLM Provider',
        branch: 'ai',
        detail: 'Runs openai/gpt-oss-20b for deterministic JSON scoring.',
      },
      {
        id: 'json-guard',
        name: 'Code in JavaScript',
        n8nType: 'n8n-nodes-base.code',
        role: 'JSON Guard & Normalizer',
        branch: 'main',
        detail: 'Strips markdown fences, parses JSON, validates 0–100 score, merges form fields.',
      },
      {
        id: 'if-pass',
        name: 'If',
        n8nType: 'n8n-nodes-base.if',
        role: 'Conditional Router',
        branch: 'main',
        detail: 'Routes PASS ($json.result === "PASS") vs REVIEW/REJECT branches.',
      },
      {
        id: 'sheet-accept',
        name: 'Append row in sheet',
        n8nType: 'n8n-nodes-base.googleSheets',
        role: 'Log to Accept Sheet',
        branch: 'pass',
        detail: 'Appends accepted candidate record to "Accept" spreadsheet.',
      },
      {
        id: 'gmail-pass',
        name: 'Send a message1',
        n8nType: 'n8n-nodes-base.gmail',
        role: 'Acceptance Email',
        branch: 'pass',
        detail: 'Sends congratulations & next-step email to candidate.',
      },
      {
        id: 'sheet-reject',
        name: 'Append row in sheet1',
        n8nType: 'n8n-nodes-base.googleSheets',
        role: 'Log to Rejected Sheet',
        branch: 'reject',
        detail: 'Appends full score breakdown, strengths, weaknesses & missing skills to "Results".',
      },
      {
        id: 'gmail-reject',
        name: 'Send a message',
        n8nType: 'n8n-nodes-base.gmail',
        role: 'Status Update Email',
        branch: 'reject',
        detail: 'Sends polite application screening update with decision status.',
      },
    ],
    codeSectionTitle: '100-Point JSON Scoring & JS Guardrail Validator',
    codeLanguage: 'Prompt + JS',
    codeSnippet: `// Code in JavaScript: Defensive JSON extraction & score validation
const raw = $json.text ?? $json.output ?? '';
const cleaned = String(raw).replace(/^\\\`\\\`\\\`(?:json)?\\s*/i, '').replace(/\\s*\\\`\\\`\\\`$/i, '').trim();
const evaluation = JSON.parse(cleaned.slice(cleaned.indexOf('{'), cleaned.lastIndexOf('}') + 1));

const score = Number(evaluation.score);
if (!Number.isFinite(score) || score < 0 || score > 100) {
  throw new Error(\`Invalid screening score: \${evaluation.score}\`);
}

let decision = String(evaluation.decision || '').toUpperCase();
if (!['PASS', 'REVIEW', 'REJECT'].includes(decision)) {
  decision = score >= 70 ? 'PASS' : score >= 50 ? 'REVIEW' : 'REJECT';
}

// Rubric Weights:
// Skills (30) + Projects (20) + Education (15) + Experience (15) + Certs (10) + Quality (10) = 100
// PASS: 70–100 | REVIEW: 50–69 | REJECT: 0–49`,
    setupSteps: [
      'Import resumebyte-workflow-template.json into n8n.',
      'Connect Groq API, Google Sheets OAuth2 (pointing to your Accept & Rejected sheet IDs), and Gmail OAuth2 credentials.',
      'Test the candidate Form Trigger to verify score routing, Sheet row insertion, and Gmail delivery.',
    ],
    useCases: [
      'Automated internship & job applicant screening',
      'Structured LLM JSON parsing with validation',
      'Conditional CRM/Sheets + Gmail notification pipelines',
    ],
  },
];
