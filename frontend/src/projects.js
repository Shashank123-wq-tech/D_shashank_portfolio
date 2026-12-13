// Public identity, demo destinations, and project documentation.
// Each source link is pinned to the revision reviewed for the case study.
export const github = 'https://github.com/Shashank123-wq-tech';
export const linkedin = 'https://www.linkedin.com/in/shashank-dixit-55b93432a';
export const email = 'dixitshashank937@gmail.com';
const assistant = 'ai-coding-assistant/AI-Coding-Assistant-Backend/backend/';

export const projects = [
  {
    slug: 'grid-sentinel',
    name: 'Grid Sentinel',
    category: 'Time series',
    repo: 'Grid-Sentinel-System',
    revision: 'f2f8064af90eb9f00ed1b43eb3426632781db978',
    live: 'https://grid-sentinel-vm.vercel.app/',
    intro:
      'Forecasting electricity demand and studying stress on India’s power grid using seven years of public reports.',
    stack: ['LightGBM', 'Python', 'React', 'Recharts', 'GitHub Actions', 'Kaggle'],
    question: 'How can a model learn what happens on Diwali when it sees just one Diwali a year?',
    star: [
      'Electricity demand changes around festivals whose dates move each year. A forecast based on the same week last year can miss a sharp dip. The source reports also changed format over time.',
      'I wanted to predict the next day’s national peak and study two different kinds of grid stress at 15-minute intervals. The system needed to show where each prediction fell short.',
      'I parsed daily NLDC reports into four validated datasets for daily, hourly, state and 15-minute observations. I trained LightGBM with lagged demand and rolling averages, then adjusted forecasts using demand changes around previous festivals. I scored sudden ramps and frequency violations separately.',
      'In a walk-forward backtest covering 1,747 forecasts from 2022 to 2026, mean absolute percentage error on Diwali, Holi and Dussehra fell from 12.2% to 2.9%. Across all days it moved from 2.48% to 2.37%. The six-tab dashboard displays predictions alongside observed outcomes.',
    ],
    flow: [
      ['NLDC reports', 'Parse daily PDF and spreadsheet formats.'],
      ['Data checks', 'Validate coverage, entity names and totals.'],
      ['Two studies', 'Fit the demand and grid stress models.'],
      ['Dashboard', 'Publish snapshots and compare forecasts with actuals.'],
    ],
    lesson:
      'A split in a decision tree needs enough observations. A single festival occurs too rarely, so I estimated its effect from nearby comparable weekdays and applied the adjustment separately.',
    metrics: [
      ['2.9%', 'Festival-day MAPE'],
      ['0.746', 'Ramp shock PR-AUC'],
      ['0.154', 'Frequency violation PR-AUC'],
    ],
    note: 'The reports arrive after the day they describe. This is a retrospective research dashboard. The frequency model still underestimates risk in some months.',
    sources: [
      ['Holiday adjustment', 'ML/Study1/features.py'],
      ['Risk prediction', 'ML/Study2/predict.py'],
      ['Data checks', 'Pipeline/validate.py'],
    ],
  },
  {
    slug: 'papeer',
    name: 'Papeer',
    category: 'Agentic RAG',
    repo: 'Research-Paper-Assistant',
    revision: 'fc8a60688428f58012cfeb844b3d5b9ac07ac7d4',
    live: 'https://research-paper-assistant-uky8sf8zfspsu5d7ehg8s2.streamlit.app/',
    intro:
      'A research assistant for asking questions about papers and checking claims against external evidence.',
    stack: ['LangGraph', 'Qdrant', 'DeepEval', 'LangChain', 'Streamlit', 'SQLite', 'Tavily'],
    question:
      'When should a research assistant answer from a paper, look elsewhere, or say it lacks evidence?',
    star: [
      '“What did the authors report?” and “Does later work support that claim?” sound similar but require different sources. Mixing them makes a paper difficult to evaluate.',
      'I wanted readers to ask both kinds of questions while keeping the documents in each research session separate.',
      'I built loaders for PDF, text, Markdown, URLs and arXiv. I split the content into 1,000-character chunks with 200 characters of overlap and indexed each session in its own Qdrant collection. A LangGraph router separates paper questions from external checks, which search the web and arXiv through Tavily.',
      'On ten saved DeepEval cases, contextual recall averaged 1.00 and contextual precision averaged 0.978. Five cases passed every metric. Reviewing the failures showed that even when retrieval found the answer, it often returned extra, unrelated text.',
    ],
    flow: [
      ['Ingest', 'Split documents and cache embeddings.'],
      ['Route', 'Choose local evidence or external verification.'],
      ['Check', 'Grade relevance and retry a weak query once.'],
      ['Respond', 'Answer with context or explain what is missing.'],
    ],
    lesson:
      'A question about the contents of a paper should stay grounded in that paper. If the rewritten query still fails the relevance check, the document route asks for a better question or more material.',
    metrics: [
      ['1.00', 'Mean contextual recall'],
      ['0.978', 'Mean contextual precision'],
      ['5 / 10', 'Passed every metric'],
    ],
    note: 'These are arithmetic means from the ten examples in eval_results.json. The first example scored 0.83 for contextual precision. The sample is small and comes from a single evaluation document.',
    sources: [
      ['Routing graph', 'backend/rag_graph.py'],
      ['Session storage', 'backend/vector_store.py'],
      ['Evaluation cases', 'eval_results.json'],
    ],
  },
  {
    slug: 'ecommerce-chatbot',
    name: 'E-Commerce Chatbot',
    category: 'Conversational AI',
    repo: 'E-commerce-Chatbot',
    revision: '128b66e2a997ebc2d22b672768ad3f95f3162964',
    live: 'https://e-commerce-chatbotdbewhjbfebfuewgfiw.streamlit.app/',
    intro:
      'A support chatbot that identifies intent, order details and sentiment before composing a reply.',
    stack: ['DistilBERT', 'DeBERTa-v3', 'Groq', 'Streamlit', 'Hugging Face', 'Python'],
    question: 'What does a support agent need to understand before answering a customer?',
    star: [
      'A customer might ask about a late shipment, mention an order number and express frustration in one sentence. Matching one keyword loses much of that context.',
      'I split the problem into three questions. What does the customer want? Which details matter? What tone would help?',
      'I fine-tuned DistilBERT for 27 intents and named entity recognition, and used DeBERTa-v3 for sentiment. The prompt builder combines these signals with a conversation summary and recent messages. Groq streams the response into Streamlit.',
      'The intent classifier reached 99.76% accuracy on 4,927 examples. Entity recognition achieved 98.66% micro-F1 across 2,775 entities, with 99.82% recall. Sentiment accuracy reached 94.37% on 1,757 examples.',
    ],
    flow: [
      ['Message', 'Read the query and conversation ID.'],
      ['NLP models', 'Extract intent, entities and sentiment.'],
      ['Context', 'Combine model signals, memory and tone guidance.'],
      ['Reply', 'Stream the response and surface model metadata.'],
    ],
    lesson:
      'The system can measure uncertainty before generating a reply. When intent confidence is at or below 60%, the prompt asks the model to clarify the request.',
    metrics: [
      ['99.76%', 'Intent accuracy'],
      ['98.66%', 'Entity micro-F1'],
      ['94.37%', 'Sentiment accuracy'],
    ],
    note: 'Each score measures a separate model. Measuring complete support outcomes would require evaluation across multi-turn conversations.',
    sources: [
      ['Prompt builder', 'src/prompt_builder.py'],
      ['Chat orchestration', 'src/chatbot.py'],
      ['Evaluation tables', 'README.md'],
    ],
  },
  {
    slug: 'localelive',
    name: 'LocaleLive',
    category: 'Local search',
    repo: 'Local-Live',
    revision: '2979405326779d5a6aac4fbde14378295679e8af',
    live: 'https://frontend-local-live.vercel.app/',
    intro:
      'Location-aware search that combines natural language and geospatial data to find services in Toronto.',
    stack: ['LangGraph', 'Milvus', 'MongoDB', 'FastAPI', 'Next.js', 'DeepEval'],
    question: 'What happens when a useful recommendation sits in the second-best category?',
    star: [
      'A request for a nearby service can fit several business categories. If retrieval examines only the first match, even a good ranking model may never see the right place.',
      'I wanted to find out whether broader retrieval could recover valid places while still meeting the user’s geographic and service constraints.',
      'I connected Milvus category search to geospatial retrieval in MongoDB. The main search path looks up the highest-ranked category. In a controlled experiment, I searched three categories per service group, filtered candidates, removed duplicates and ranked the remaining records.',
      'On the same 25 development queries, candidate recall rose from 80.3% to 90.6%. Precision among the first three results rose from 85.3% to 92.0%. The category ranking stayed fixed, which helped isolate the effect of broader candidate search.',
    ],
    flow: [
      ['Interpret', 'Identify the request and location.'],
      ['Find categories', 'Rank service types in Milvus.'],
      ['Find places', 'Query nearby records in MongoDB.'],
      ['Recommend', 'Rank evidence, generate and review suggestions.'],
    ],
    lesson:
      'A reviewer can remove a poor recommendation. It cannot retrieve an omitted place on its own. I measured candidate coverage before judging the answer.',
    metrics: [
      ['25', 'Development queries'],
      ['90.6%', 'Candidate recall'],
      ['92.0%', 'Precision@3'],
    ],
    note: 'The top-three result comes from a controlled experiment with provisional references. The queries informed development, and the benchmark uses a frozen snapshot of places.',
    sources: [
      ['Search implementation', 'backend/src/agents/iot_engine.py'],
      ['Top-three experiment', 'experiments/F_constraints_top3/README.md'],
      ['Paired comparison', 'README.md'],
    ],
  },
  {
    slug: 'coding-assistant',
    name: 'AI Coding Assistant',
    category: 'Developer tools',
    repo: 'AI-Coding-Assistant',
    revision: '35a00d062d58851cd97d7c99db54ff2397fd8650',
    live: 'https://ai-coding-assistant-coding-assistan.vercel.app/',
    intro:
      'A repository assistant that finds relevant code, proposes changes and pauses for human review.',
    stack: ['LangGraph', 'FastAPI', 'Docker', 'SQLite', 'React', 'BM25'],
    question: 'What evidence would I need before accepting a change suggested by an AI assistant?',
    star: [
      'A code snippet can look correct while ignoring how the rest of a repository behaves. Developers need to see the relevant files, the proposed diff and the checks behind it.',
      'I designed three workflows for questions, code review and repairs. A repair needed a clear path from a failing check to a patch that a person could inspect.',
      'I combined BM25, vector similarity and exact matches with reciprocal rank fusion. LangGraph routes each task to the right steps. The repair loop proposes edits, applies them, reruns validation and sends the resulting diff for review. A checkpoint lets a person approve or decline publication.',
      'The verification record reports 36 passing backend tests. They exercise the real API, graph, checkpoint storage and patch executor, including stale edits, approval and resuming a paused run.',
    ],
    flow: [
      ['Index', 'Chunk code and retain paths and line ranges.'],
      ['Retrieve', 'Fuse lexical, semantic and exact-match ranks.'],
      ['Repair', 'Use diagnostics to edit and revalidate.'],
      ['Review', 'Inspect the diff and wait for approval.'],
    ],
    lesson:
      'A function name is a strong lexical signal. A description of what the function does is a semantic one. Combining ranks gives both searches a vote without assuming their raw scores are comparable.',
    metrics: [
      ['3', 'Task modes'],
      ['3', 'Retrieval methods'],
      ['36', 'Backend tests passed'],
    ],
    note: 'The recorded tests use substitutes for model calls, embeddings and Docker execution. They do not establish live performance or successful publication of a real pull request.',
    sources: [
      ['Retrieval', assistant + 'app/retrieval/service.py'],
      ['Workflow', assistant + 'app/graph/workflow.py'],
      ['Verification record', assistant + 'docs/VERIFICATION.md'],
    ],
  },
  {
    slug: 'fraud-detection',
    name: 'Fraud Detection System',
    category: 'Risk modeling',
    repo: 'Fraud-Detection-System-',
    revision: '3f0ccc42769ebf72d9be3bc116b64efa677a22ce',
    live: 'https://f2odcg5qxpvjtlju2sxsrz.streamlit.app/',
    intro:
      'Studying rare transaction patterns and comparing fraud classifiers on simulated mobile payments.',
    stack: ['XGBoost', 'FastAPI', 'Streamlit', 'LightGBM', 'Python', 'scikit-learn'],
    question:
      'When only about three transactions in a thousand are fraudulent, what does high accuracy tell us?',
    star: [
      'Most transactions in the PaySim simulator are legitimate. A model could miss every fraud case and still score highly on accuracy. The labeled fraud cases appear in transfers and cash-outs.',
      'I focused on how many fraudulent transactions the model catches and how often a flagged transaction is genuinely fraudulent.',
      'I engineered balance changes, amount-to-balance ratios and consistency checks. I split records by time and compared SGD, logistic regression, LightGBM and XGBoost. The selected model shares a feature function with the API, which converts a score into a suggested review action.',
      'In the published four-model comparison, XGBoost reached 0.9979 PR-AUC, 98.26% precision and 99.70% recall. I used the precision–recall curve to compare the models under class imbalance.',
    ],
    flow: [
      ['Scope', 'Select PaySim transfers and cash-outs.'],
      ['Transform', 'Compute 13 features with a shared function.'],
      ['Evaluate', 'Train on earlier steps and test on later ones.'],
      ['Score', 'Show model scores and decisions in FraudScope.'],
    ],
    lesson:
      'The cost of a false alarm differs from the cost of a missed case. Measuring both makes the trade-off visible, and keeping decision thresholds separate from training makes that trade-off adjustable.',
    metrics: [
      ['0.9979', 'PR-AUC'],
      ['98.26%', 'Precision'],
      ['99.70%', 'Recall'],
    ],
    note: 'These figures come from the README comparison. A separate model card reports different scores. The data is synthetic and several features use post-transaction balances, so pre-authorization performance remains unproven.',
    sources: [
      ['Model comparison', 'README.md'],
      ['Feature engineering', 'src/features.py'],
      ['Model card', 'models/model_card.md'],
    ],
  },
];
