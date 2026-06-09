import { useEffect, useMemo, useState } from 'react';
import { generateCreativePack } from './api';
import type { Format, GenerateRequest, GenerateResponse, IQMode, Tone } from './types';

const toneOptions: Tone[] = ['Playful', 'Premium', 'Emotional', 'Educational', 'Futuristic'];
const formatOptions: Format[] = ['All-in-One', 'Story Pack', 'Design Pack', 'Game Concept', 'Social Campaign'];
const iqOptions: IQMode[] = ['Foundry IQ Demo', 'Local Only'];

const exampleCards: Array<GenerateRequest & { title: string; category: string; emoji: string }> = [
  {
    title: 'Study Notes to Mini Games',
    category: 'Educational Game',
    emoji: '🎮',
    idea: 'A creative AI studio that helps students turn their study notes into stories, posters, quizzes, and mini games so learning feels fun and memorable.',
    audience: 'students aged 12-20',
    tone: 'Educational',
    format: 'All-in-One',
    iqMode: 'Foundry IQ Demo'
  },
  {
    title: 'Bakery Brand Launcher',
    category: 'Design Assistant',
    emoji: '🧁',
    idea: 'A brand design assistant for small home bakeries that creates logos, color palettes, launch captions, menu themes, and festive campaign ideas.',
    audience: 'small business owners and home bakers',
    tone: 'Premium',
    format: 'Design Pack',
    iqMode: 'Foundry IQ Demo'
  },
  {
    title: 'Kindness Story World',
    category: 'Story Generator',
    emoji: '📚',
    idea: 'A bedtime story generator for children that teaches kindness through magical Indian city adventures and lets parents personalize characters.',
    audience: 'children aged 6-10 and parents',
    tone: 'Emotional',
    format: 'Story Pack',
    iqMode: 'Foundry IQ Demo'
  },
  {
    title: 'Festival Puzzle Quest',
    category: 'Puzzle Generator',
    emoji: '🧩',
    idea: 'An interactive puzzle generator that turns Indian festivals, traditions, and cultural facts into riddles, treasure hunts, and classroom challenges.',
    audience: 'teachers, students, and families',
    tone: 'Playful',
    format: 'Game Concept',
    iqMode: 'Foundry IQ Demo'
  }
];

const loadingMessages = [
  'Reading your creative brief...',
  'Retrieving grounded IQ context...',
  'Shaping story, visuals, and interaction...',
  'Polishing your creative pack...'
];

const outputTabs = ['Overview', 'Story', 'Social', 'Design', 'Game', 'Prompts', 'Build', 'IQ'] as const;
type OutputTab = typeof outputTabs[number];

function App() {
  const [form, setForm] = useState<GenerateRequest>({
    idea: exampleCards[0].idea,
    audience: exampleCards[0].audience,
    tone: exampleCards[0].tone,
    format: exampleCards[0].format,
    iqMode: exampleCards[0].iqMode
  });

  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const canGenerate = useMemo(() => form.idea.trim().length >= 20 && form.audience.trim().length >= 3, [form]);

  const briefQuality = useMemo(() => {
    const ideaLength = form.idea.trim().length;
    const hasAudience = form.audience.trim().length >= 3;
    const score = Math.min(100, Math.round((Math.min(ideaLength, 220) / 220) * 70 + (hasAudience ? 30 : 0)));
    if (score >= 80) return { score, label: 'Strong brief', detail: 'Great — this is ready for a rich output.' };
    if (score >= 45) return { score, label: 'Good start', detail: 'Add audience or more context for a better result.' };
    return { score, label: 'Needs detail', detail: 'Describe the app idea, user, and goal.' };
  }, [form.idea, form.audience]);

  const liveBrief = useMemo(() => {
    return `Create a ${form.tone.toLowerCase()} ${form.format.toLowerCase()} for ${form.audience || 'your audience'} using ${form.iqMode === 'Foundry IQ Demo' ? 'grounded IQ context with citations' : 'local creative generation'}. Idea: ${form.idea || 'Add your creative idea here.'}`;
  }, [form]);

  useEffect(() => {
    if (!loading) {
      setLoadingStep(0);
      return;
    }

    const intervalId = window.setInterval(() => {
      setLoadingStep((current) => (current + 1) % loadingMessages.length);
    }, 900);

    return () => window.clearInterval(intervalId);
  }, [loading]);

  async function handleGenerate() {
    if (!canGenerate) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await generateCreativePack(form);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate creative pack');
    } finally {
      setLoading(false);
    }
  }

  function updateField<K extends keyof GenerateRequest>(key: K, value: GenerateRequest[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function applyExample(example: GenerateRequest) {
    setForm({
      idea: example.idea,
      audience: example.audience,
      tone: example.tone,
      format: example.format,
      iqMode: example.iqMode
    });
    setError('');
  }

  function surpriseMe() {
    const randomExample = exampleCards[Math.floor(Math.random() * exampleCards.length)];
    const randomTone = toneOptions[Math.floor(Math.random() * toneOptions.length)];
    applyExample({ ...randomExample, tone: randomTone, format: 'All-in-One' });
  }

  function clearBrief() {
    setForm({
      idea: '',
      audience: '',
      tone: 'Playful',
      format: 'All-in-One',
      iqMode: 'Foundry IQ Demo'
    });
    setResult(null);
    setError('');
  }

  return (
    <main className="app-shell">
      <section className="hero-section">
        <nav className="nav-bar">
          <div className="brand-lockup">
            <div className="brand-mark">MuseIQ</div>
            <span>Creative Studio</span>
          </div>
          <div className="nav-actions">
            <a href="#studio">Studio</a>
            <a href="#iq">IQ Layer</a>
            <span className="nav-pill">Microsoft League Creative Apps</span>
          </div>
        </nav>

        <div className="hero-grid">
          <div>
            <p className="eyebrow">Built with GitHub Copilot + Microsoft IQ pattern</p>
            <h1>Turn one idea into a complete creative universe.</h1>
            <p className="hero-copy">
              MuseIQ Studio helps creators generate stories, design direction, social posts, image prompts, and mini-game concepts from a single grounded brief.
            </p>
            <div className="hero-actions">
              <a href="#studio" className="primary-link">Open Studio</a>
              <button className="secondary-button" type="button" onClick={surpriseMe}>Surprise Me</button>
            </div>
            <div className="trust-strip" aria-label="project highlights">
              <span>⚡ Fast brief-to-output</span>
              <span>📎 Citation-aware</span>
              <span>🧠 IQ-ready architecture</span>
            </div>
          </div>

          <div className="hero-card" aria-label="MuseIQ feature preview">
            <span className="spark">✦</span>
            <h2>Creative Pack</h2>
            <p>Story + Visuals + Campaign + Game idea + Citations</p>
            <div className="mini-cards">
              <span>StoryForge</span>
              <span>VisualMuse</span>
              <span>PromptCraft</span>
              <span>GameHook</span>
            </div>
          </div>
        </div>
      </section>

      <section id="studio" className="studio-grid">
        <form className="control-panel" onSubmit={(event) => event.preventDefault()}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Creator Input</p>
              <h2>Build your creative brief</h2>
            </div>
            <div className="quality-meter" title={briefQuality.detail}>
              <span>{briefQuality.score}%</span>
              <small>{briefQuality.label}</small>
            </div>
          </div>

          <div className="stepper" aria-label="MuseIQ generation steps">
            <span className="active">1. Idea</span>
            <span className={form.audience ? 'active' : ''}>2. Audience</span>
            <span className={canGenerate ? 'active' : ''}>3. Generate</span>
          </div>

          <div className="example-grid">
            {exampleCards.map((example) => (
              <button type="button" className="example-card" key={example.title} onClick={() => applyExample(example)}>
                <span>{example.emoji}</span>
                <strong>{example.title}</strong>
                <small>{example.category}</small>
              </button>
            ))}
          </div>

          <label>
            <span className="label-row">
              Idea
              <small>{form.idea.length}/800</small>
            </span>
            <textarea
              value={form.idea}
              onChange={(event) => updateField('idea', event.target.value.slice(0, 800))}
              rows={7}
              placeholder="Example: A creative AI studio that turns study notes into stories, posters, quizzes, and mini games."
            />
          </label>

          <label>
            Audience
            <input
              value={form.audience}
              onChange={(event) => updateField('audience', event.target.value)}
              placeholder="Example: students aged 12-20"
            />
          </label>

          <fieldset className="chip-fieldset">
            <legend>Tone</legend>
            <div className="chip-row">
              {toneOptions.map((tone) => (
                <button
                  type="button"
                  className={form.tone === tone ? 'chip selected' : 'chip'}
                  key={tone}
                  onClick={() => updateField('tone', tone)}
                >
                  {tone}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="chip-fieldset">
            <legend>Output Format</legend>
            <div className="chip-row">
              {formatOptions.map((format) => (
                <button
                  type="button"
                  className={form.format === format ? 'chip selected' : 'chip'}
                  key={format}
                  onClick={() => updateField('format', format)}
                >
                  {format}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="chip-fieldset">
            <legend>IQ Mode</legend>
            <div className="iq-mode-grid">
              {iqOptions.map((mode) => (
                <button
                  type="button"
                  className={form.iqMode === mode ? 'mode-card selected' : 'mode-card'}
                  key={mode}
                  onClick={() => updateField('iqMode', mode)}
                >
                  <strong>{mode}</strong>
                  <small>{mode === 'Foundry IQ Demo' ? 'Uses grounded context + citations' : 'Runs with local creative generation only'}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="live-brief">
            <div>
              <strong>Live MuseIQ Brief</strong>
              <p>{liveBrief}</p>
            </div>
          </div>

          <div className="button-row">
            <button className="ghost-button" type="button" onClick={clearBrief}>Clear</button>
            <button className="ghost-button" type="button" onClick={surpriseMe}>Surprise Me</button>
          </div>

          <button className="generate-button" type="button" onClick={handleGenerate} disabled={!canGenerate || loading}>
            {loading ? 'Generating...' : 'Generate Creative Pack'}
          </button>

          {!canGenerate && <p className="hint-message">Add at least 20 characters in idea and a clear audience to generate.</p>}
          {error && <p className="error-message">{error}</p>}
        </form>

        <section className="output-panel" aria-live="polite">
          {loading ? (
            <LoadingStudio message={loadingMessages[loadingStep]} />
          ) : !result ? (
            <EmptyState />
          ) : (
            <CreativePackView result={result} onRegenerate={handleGenerate} />
          )}
        </section>
      </section>

      <section id="iq" className="iq-section">
        <p className="eyebrow">Microsoft IQ Integration</p>
        <h2>Grounded before generated</h2>
        <p>
          MuseIQ retrieves trusted context first, attaches citations, and then creates the final pack. In demo mode this uses local knowledge files; in production it can be swapped with Foundry IQ knowledge bases, Azure AI Search, or Foundry Agent Service.
        </p>
        <div className="iq-flow">
          <span>User idea</span>
          <span>Knowledge retrieval</span>
          <span>Cited context</span>
          <span>Creative generation</span>
        </div>
      </section>
    </main>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <span>✨</span>
      <h2>Your MuseIQ output will appear here</h2>
      <p>Choose a template or write your own idea. MuseIQ will create a full creative pack with story, visuals, social posts, game hooks, and IQ citations.</p>
      <div className="empty-preview-grid">
        <div>Story</div>
        <div>Design</div>
        <div>Social</div>
        <div>Game</div>
      </div>
    </div>
  );
}

function LoadingStudio({ message }: { message: string }) {
  return (
    <div className="loading-state">
      <div className="loader-orb">✦</div>
      <h2>{message}</h2>
      <p>MuseIQ is turning your brief into a polished creative pack.</p>
      <div className="skeleton-stack">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function CreativePackView({ result, onRegenerate }: { result: GenerateResponse; onRegenerate: () => void }) {
  const { creativePack, citations, mode } = result;
  const [activeTab, setActiveTab] = useState<OutputTab>('Overview');
  const [copiedLabel, setCopiedLabel] = useState('');

  const markdown = useMemo(() => buildMarkdown(result), [result]);

  async function copyText(label: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      window.setTimeout(() => setCopiedLabel(''), 1400);
    } catch {
      setCopiedLabel('Copy failed');
      window.setTimeout(() => setCopiedLabel(''), 1400);
    }
  }

  function downloadMarkdown() {
    downloadFile('museiq-creative-pack.md', markdown, 'text/markdown');
  }

  function downloadJson() {
    downloadFile('museiq-creative-pack.json', JSON.stringify(result, null, 2), 'application/json');
  }

  return (
    <div className="result-stack">
      <div className="result-header">
        <div>
          <p className="eyebrow">Generation Mode: {mode}</p>
          <h2>{creativePack.heroConcept}</h2>
          <p className="tagline">{creativePack.tagline}</p>
        </div>
        <div className="result-actions">
          <button type="button" onClick={() => copyText('Full pack copied', markdown)}>Copy Pack</button>
          <button type="button" onClick={downloadMarkdown}>Export MD</button>
          <button type="button" onClick={downloadJson}>Export JSON</button>
          <button type="button" onClick={onRegenerate}>Regenerate</button>
        </div>
        {copiedLabel && <div className="toast-message">{copiedLabel}</div>}
      </div>

      <div className="tab-row" role="tablist" aria-label="Creative pack sections">
        {outputTabs.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={activeTab === tab ? 'tab-button active' : 'tab-button'}
            key={tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div className="overview-grid">
          <SectionCard title="Hero Concept" text={creativePack.heroConcept} onCopy={(text) => copyText('Hero copied', text)} />
          <SectionCard title="Tagline" text={creativePack.tagline} onCopy={(text) => copyText('Tagline copied', text)} />
          <SectionCard title="Interaction Idea" text={creativePack.interactionIdea} onCopy={(text) => copyText('Interaction copied', text)} />
          <SectionCard title="Puzzle / Game Hook" text={creativePack.puzzle} onCopy={(text) => copyText('Puzzle copied', text)} />
        </div>
      )}

      {activeTab === 'Story' && (
        <SectionCard title="Story" text={creativePack.story} large onCopy={(text) => copyText('Story copied', text)} />
      )}

      {activeTab === 'Social' && (
        <ListCard title="Social Posts" items={creativePack.socialPosts} ordered={false} onCopy={(text) => copyText('Posts copied', text)} />
      )}

      {activeTab === 'Design' && (
        <article className="output-card">
          <div className="card-heading">
            <h3>Visual Direction</h3>
            <button type="button" onClick={() => copyText('Design copied', designText(creativePack.visualDirection))}>Copy</button>
          </div>
          <p><strong>Mood:</strong> {creativePack.visualDirection.mood}</p>
          <p><strong>Typography:</strong> {creativePack.visualDirection.typography}</p>
          <p><strong>Layout:</strong> {creativePack.visualDirection.layout}</p>
          <div className="palette-row">
            {creativePack.visualDirection.palette.map((color) => <span key={color}>{color}</span>)}
          </div>
        </article>
      )}

      {activeTab === 'Game' && (
        <div className="overview-grid">
          <SectionCard title="Interactive Experience" text={creativePack.interactionIdea} onCopy={(text) => copyText('Interaction copied', text)} />
          <SectionCard title="Puzzle / Game Hook" text={creativePack.puzzle} onCopy={(text) => copyText('Game copied', text)} />
        </div>
      )}

      {activeTab === 'Prompts' && (
        <ListCard title="Image Prompts" items={creativePack.imagePrompts} ordered onCopy={(text) => copyText('Prompts copied', text)} />
      )}

      {activeTab === 'Build' && (
        <ListCard title="Implementation Notes" items={creativePack.implementationNotes} ordered={false} onCopy={(text) => copyText('Notes copied', text)} />
      )}

      {activeTab === 'IQ' && (
        <article className="output-card citations-card">
          <div className="card-heading">
            <h3>Citations from IQ Layer</h3>
            <button type="button" onClick={() => copyText('Citations copied', citationsText(citations))}>Copy</button>
          </div>
          {citations.length > 0 ? citations.map((citation) => (
            <div className="citation" key={citation.id}>
              <strong>[{citation.id}] {citation.title}</strong>
              <span>{citation.source}</span>
              <p>{citation.quote}</p>
            </div>
          )) : <p>No citations available in Local Only mode.</p>}
        </article>
      )}
    </div>
  );
}

function SectionCard({ title, text, large = false, onCopy }: { title: string; text: string; large?: boolean; onCopy: (text: string) => void }) {
  return (
    <article className={large ? 'output-card large-card' : 'output-card'}>
      <div className="card-heading">
        <h3>{title}</h3>
        <button type="button" onClick={() => onCopy(text)}>Copy</button>
      </div>
      <p>{text}</p>
    </article>
  );
}

function ListCard({ title, items, ordered, onCopy }: { title: string; items: string[]; ordered: boolean; onCopy: (text: string) => void }) {
  const text = items.map((item, index) => `${ordered ? `${index + 1}.` : '-'} ${item}`).join('\n');
  const ListTag: 'ol' | 'ul' = ordered ? 'ol' : 'ul';

  return (
    <article className="output-card">
      <div className="card-heading">
        <h3>{title}</h3>
        <button type="button" onClick={() => onCopy(text)}>Copy</button>
      </div>
      <ListTag>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ListTag>
    </article>
  );
}

function designText(visualDirection: GenerateResponse['creativePack']['visualDirection']) {
  return `Mood: ${visualDirection.mood}\nTypography: ${visualDirection.typography}\nLayout: ${visualDirection.layout}\nPalette: ${visualDirection.palette.join(', ')}`;
}

function citationsText(citations: GenerateResponse['citations']) {
  if (!citations.length) return 'No citations available.';
  return citations.map((citation) => `[${citation.id}] ${citation.title}\n${citation.source}\n${citation.quote}`).join('\n\n');
}

function buildMarkdown(result: GenerateResponse) {
  const { creativePack, citations, mode } = result;

  return `# ${creativePack.heroConcept}\n\n**Tagline:** ${creativePack.tagline}\n\n**Generation mode:** ${mode}\n\n## Story\n${creativePack.story}\n\n## Social Posts\n${creativePack.socialPosts.map((post) => `- ${post}`).join('\n')}\n\n## Visual Direction\n- Mood: ${creativePack.visualDirection.mood}\n- Typography: ${creativePack.visualDirection.typography}\n- Layout: ${creativePack.visualDirection.layout}\n- Palette: ${creativePack.visualDirection.palette.join(', ')}\n\n## Interactive Experience\n${creativePack.interactionIdea}\n\n## Puzzle / Game Hook\n${creativePack.puzzle}\n\n## Image Prompts\n${creativePack.imagePrompts.map((prompt, index) => `${index + 1}. ${prompt}`).join('\n')}\n\n## Implementation Notes\n${creativePack.implementationNotes.map((note) => `- ${note}`).join('\n')}\n\n## IQ Citations\n${citationsText(citations)}\n`;
}

function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default App;
