"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Aperture, ArrowRight, Check, ChevronDown,
  CircleHelp, Clock3, Download, ExternalLink, FolderOpen,
  Grid2X2, ImagePlus, Layers3, Plus, RefreshCw, Search, Settings2,
  ShieldCheck, Shapes, Sparkles, Trash2, WandSparkles, X, Zap,
} from "lucide-react";
import {
  AssetFamily, AssetRecord, listAssets, removeAsset, saveAsset,
} from "@/lib/library";
import { createOfflineSvg } from "@/lib/offline-generator";

type Tab = "generate" | "library" | "brand";
type Format = "portrait" | "square" | "landscape" | "story";

const families: { id: AssetFamily; title: string; detail: string; guidance: string }[] = [
  { id: "FIELD", title: "Field", detail: "Manifestos e posicionamento", guidance: "sculptural organic forms, atmospheric emerald light, editorial negative space" },
  { id: "SYSTEM", title: "System", detail: "Arquitetura e sistemas", guidance: "modular structures, connected nodes, clear spatial logic, technical precision" },
  { id: "ENGINEERING", title: "Engineering", detail: "Método e construção", guidance: "precise grids, engineered geometry, blueprint sensibility, material discipline" },
  { id: "CAPABILITY", title: "Capability", detail: "Capacidades operacionais", guidance: "clear input-output relationships, sequential modules, controlled motion" },
  { id: "EVIDENCE", title: "Evidence", detail: "Resultados e validação", guidance: "measurable structures, calibrated frames, factual visual language" },
  { id: "HUMAN", title: "Human", detail: "Supervisão e decisão", guidance: "human presence, deliberate gestures, calm interaction, responsible technology" },
  { id: "SIGNAL", title: "Signal", detail: "Ideias de alto contraste", guidance: "one dominant focal point, strong contrast, bold editorial composition" },
  { id: "BUILD", title: "Build log", detail: "Processo e bastidores", guidance: "documentary still life, studio materials, real process artifacts" },
];

const quickStarts: { title: string; family: AssetFamily; subject: string }[] = [
  { title: "Agentes dentro de sistemas", family: "SYSTEM", subject: "A modular network of specialized agents coordinating tools, context and operational systems as one coherent architecture." },
  { title: "Contexto e memória", family: "SYSTEM", subject: "Layered information structures converging into a coherent, persistent context field for reliable operations." },
  { title: "Integração entre plataformas", family: "ENGINEERING", subject: "Distinct enterprise software systems connected through precise, reliable pathways and shared operational interfaces." },
  { title: "Workflow verificável", family: "CAPABILITY", subject: "A clear sequence of operational modules with inputs, outputs, feedback and human approval checkpoints." },
  { title: "Supervisão humana", family: "HUMAN", subject: "A calm human gesture overseeing an intelligent operational system, emphasizing responsibility and control." },
  { title: "Avaliação em produção", family: "EVIDENCE", subject: "A precise engineered structure passing through calibrated measurement frames and quality gates." },
  { title: "Capacidade reutilizável", family: "ENGINEERING", subject: "One reusable software capability expanding into a coherent modular system on a precise grid." },
  { title: "Inteligência em movimento", family: "FIELD", subject: "Monumental flowing organic forms expressing intelligence in motion, built with precision and restraint." },
  { title: "Construir sem teatro", family: "BUILD", subject: "A documentary still life of a real engineering workbench with notebook, diagrams and understated technical materials." },
  { title: "Mais capacidade operacional", family: "SIGNAL", subject: "Layered architectural forms opening into a larger organized space, expressing expanded operational capacity." },
];

const formats: { id: Format; title: string; ratio: string; width: number; height: number; note: string }[] = [
  { id: "portrait", title: "Instagram portrait", ratio: "4:5", width: 1080, height: 1350, note: "1080 × 1350" },
  { id: "square", title: "Quadrado", ratio: "1:1", width: 1080, height: 1080, note: "1080 × 1080" },
  { id: "landscape", title: "Landscape", ratio: "16:9", width: 1920, height: 1080, note: "1920 × 1080" },
  { id: "story", title: "Story / Reel", ratio: "9:16", width: 1080, height: 1920, note: "1080 × 1920" },
];

const brandPreamble = "Premium visual identity for Napse, an AI operations and systems engineering studio. Official palette only: deep forest #081715, dark emerald #1E443A, forest #305B4F, sage #6D9E8F, mint #9BC7B8, pale mint #B2D6C9, accent #348C6F. Sophisticated organic systems engineering, restrained volumetric light, precise composition, high-end editorial art direction. ";
const negativePreamble = " No text, no letters, no typography, no logo, no watermark, no generic robot, no brain, no random circuit board, no purple, no violet, no pink, no electric blue.";

function buildPrompt(subject: string, family: AssetFamily, format: Format): string {
  const selected = families.find((item) => item.id === family)!;
  const cropNote = format === "portrait"
    ? "Compose the central subject with generous vertical breathing room; keep important forms away from the extreme left and right edges for a 4:5 center crop."
    : format === "story"
      ? "Compose a tall central focal structure with generous space above and below; keep important forms in the central vertical safe area for a 9:16 center crop."
      : format === "landscape"
        ? "Compose a wide horizontal scene with a clear focal point and generous lateral negative space for a 16:9 center crop."
        : "Compose a balanced square image with a clear central focal point.";
  return (brandPreamble + selected.guidance + ". " + cropNote + " " + subject.trim() + "." + negativePreamble).slice(0, 2048);
}

function makeId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `asset-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}

export default function StudioPage() {
  const [tab, setTab] = useState<Tab>("generate");
  const [family, setFamily] = useState<AssetFamily>("FIELD");
  const [format, setFormat] = useState<Format>("portrait");
  const [subject, setSubject] = useState("");
  const [seed, setSeed] = useState("");
  const [password, setPassword] = useState("");
  const [assets, setAssets] = useState<AssetRecord[]>([]);
  const [assetUrls, setAssetUrls] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState(false);
  const [generationMode, setGenerationMode] = useState<"offline" | "remote" | null>(null);
  const [batchSize, setBatchSize] = useState<1 | 3>(1);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<AssetRecord | null>(null);

  useEffect(() => {
    listAssets().then(setAssets).catch(() => setError("A biblioteca local não pôde ser carregada neste navegador."));
  }, []);

  useEffect(() => {
    const entries = assets.map((asset) => [asset.id, URL.createObjectURL(asset.blob)] as const);
    setAssetUrls(Object.fromEntries(entries));
    return () => entries.forEach(([, url]) => URL.revokeObjectURL(url));
  }, [assets]);
  const promptPreview = useMemo(() => buildPrompt(subject || "An abstract visual expression of intelligent operational capacity", family, format), [subject, family, format]);
  const filteredAssets = useMemo(() => assets.filter((asset) => {
    const term = search.toLowerCase();
    return asset.title.toLowerCase().includes(term) || asset.family.toLowerCase().includes(term) || asset.prompt.toLowerCase().includes(term);
  }), [assets, search]);

  const handleGenerate = useCallback(async () => {
    if (!subject.trim()) { setError("Descreva a ideia visual antes de gerar."); return; }
    if (!password.trim()) { setError("Informe a senha configurada em STUDIO_ACCESS_PASSWORD para usar a geração FLUX."); return; }
    setGenerating(true); setGenerationMode("remote"); setGenerationProgress(0); setError(""); setNotice("");
    let completed = 0;
    try {
      for (let index = 0; index < batchSize; index += 1) {
        setGenerationProgress(index + 1);
        const seedValue = seed.trim() ? Number(seed) + index : undefined;
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-studio-password": password },
          body: JSON.stringify({ prompt: promptPreview, seed: seedValue }),
        });
        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.error || `Falha na geração (HTTP ${response.status}).`);
        }
        const blob = await response.blob();
        const asset: AssetRecord = {
          id: makeId(),
          title: batchSize > 1 ? `${subject.trim().slice(0, 58)} · ${index + 1}` : subject.trim().slice(0, 72),
          prompt: promptPreview,
          family,
          createdAt: new Date().toISOString(),
          blob,
        };
        await saveAsset(asset);
        setAssets((current) => [asset, ...current]);
        setSelectedAsset(asset);
        completed += 1;
      }
      setNotice(completed === 1 ? "Imagem gerada e salva nesta biblioteca local." : `${completed} variações geradas e salvas na biblioteca local.`);
    } catch (caught) {
      const detail = caught instanceof Error ? caught.message : "Erro inesperado na geração.";
      setError(completed > 0 ? `${completed} imagem(ns) foram salvas antes da falha. ${detail}` : detail);
    } finally {
      setGenerating(false);
      setGenerationMode(null);
      setGenerationProgress(0);
    }
  }, [batchSize, family, password, promptPreview, seed, subject]);

  const handleGenerateOffline = useCallback(async () => {
    if (!subject.trim()) { setError("Descreva a ideia visual antes de gerar."); return; }
    setGenerating(true); setGenerationMode("offline"); setGenerationProgress(0); setError(""); setNotice("");
    let completed = 0;
    try {
      for (let index = 0; index < batchSize; index += 1) {
        setGenerationProgress(index + 1);
        const seedValue = seed.trim() ? Number(seed) + index : Date.now() + index * 7919;
        const blob = createOfflineSvg(family, seedValue);
        const asset: AssetRecord = {
          id: makeId(),
          title: batchSize > 1 ? `${subject.trim().slice(0, 58)} · SVG ${index + 1}` : `${subject.trim().slice(0, 64)} · SVG`,
          prompt: `Offline procedural SVG · ${family} · ${subject.trim()}`,
          family,
          createdAt: new Date().toISOString(),
          blob,
        };
        await saveAsset(asset);
        setAssets((current) => [asset, ...current]);
        setSelectedAsset(asset);
        completed += 1;
      }
      setNotice(completed === 1 ? "Composição vetorial gerada offline e salva localmente." : `${completed} composições vetoriais geradas offline e salvas.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Falha ao gerar composição vetorial.");
    } finally {
      setGenerating(false);
      setGenerationMode(null);
      setGenerationProgress(0);
    }
  }, [batchSize, family, seed, subject]);

  const handleDelete = async (asset: AssetRecord) => {
    await removeAsset(asset.id);
    setAssets((current) => current.filter((item) => item.id !== asset.id));
    if (selectedAsset?.id === asset.id) setSelectedAsset(null);
  };

  const handleDownload = async (asset: AssetRecord, target: Format) => {
    const spec = formats.find((item) => item.id === target)!;
    const url = URL.createObjectURL(asset.blob);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = spec.width; canvas.height = spec.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) { URL.revokeObjectURL(url); return; }
      const targetRatio = spec.width / spec.height;
      const sourceRatio = image.width / image.height;
      let sx = 0, sy = 0, sw = image.width, sh = image.height;
      if (sourceRatio > targetRatio) { sw = image.height * targetRatio; sx = (image.width - sw) / 2; }
      else { sh = image.width / targetRatio; sy = (image.height - sh) / 2; }
      ctx.drawImage(image, sx, sy, sw, sh, 0, 0, spec.width, spec.height);
      canvas.toBlob((output) => {
        URL.revokeObjectURL(url);
        if (!output) return;
        const link = document.createElement("a");
        const outputUrl = URL.createObjectURL(output);
        link.href = outputUrl;
        link.download = `napse-${asset.family.toLowerCase()}-${asset.id.slice(0, 8)}-${spec.ratio.replace(":", "x")}.png`;
        link.click();
        URL.revokeObjectURL(outputUrl);
      }, "image/png");
    };
    image.onerror = () => { URL.revokeObjectURL(url); setError("Não foi possível preparar o arquivo para exportação."); };
    image.src = url;
  };

  return (
    <main className="studio-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark"><Aperture size={19} strokeWidth={1.7} /></div>
          <div><span className="brand-name">NAPSE</span><span className="brand-sub">CREATIVE STUDIO</span></div>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav">
          <button className={tab === "generate" ? "nav-item active" : "nav-item"} onClick={() => setTab("generate")}><WandSparkles size={17} /> Generate <span className="nav-count">01</span></button>
          <button className={tab === "library" ? "nav-item active" : "nav-item"} onClick={() => setTab("library")}><Grid2X2 size={17} /> Asset library <span className="nav-count">{assets.length.toString().padStart(2, "0")}</span></button>
          <button className={tab === "brand" ? "nav-item active" : "nav-item"} onClick={() => setTab("brand")}><Layers3 size={17} /> Brand system</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="provider-card">
            <div className="provider-head"><span className="status-dot" /> PROVIDER</div>
            <strong>FLUX.1 schnell</strong>
            <span>Cloudflare Workers AI</span>
            <div className="provider-foot"><ShieldCheck size={13} /> Free-plan guardrails</div>
          </div>
          <a className="sidebar-link" href="https://github.com/Napse-Digital/napse-foundations/tree/main/creative-engine" target="_blank" rel="noreferrer"><ExternalLink size={14} /> Foundations repository</a>
          <div className="sidebar-version">CREATIVE ENGINE <span>v0.2.0</span></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>NAPSE</span><span className="slash">/</span><strong>{tab === "generate" ? "Image generation" : tab === "library" ? "Asset library" : "Brand system"}</strong></div>
          <div className="topbar-right"><span className="system-state"><span className="status-dot" /> SYSTEM READY</span><div className="avatar">N</div></div>
        </header>

        <div className="page-content">
          <>
              <div className="page-heading">
                <div><span className="eyebrow">NAPSE / CREATIVE ENGINE</span><h1>{tab === "generate" ? "Image generation" : tab === "library" ? "Your asset library" : "Brand system"}</h1><p>{tab === "generate" ? "Transforme uma direção visual em matéria-prima para a marca." : tab === "library" ? "Ativos gerados, armazenados localmente neste navegador." : "As regras que mantêm cada peça reconhecivelmente Napse."}</p></div>
                <div className="heading-meta"><span><span className="status-dot" /> {assets.length} ASSETS SAVED</span><span>LOCAL-FIRST WORKSPACE</span></div>
              </div>

              {error && <div className="alert error"><X size={16} /> {error}<button onClick={() => setError("")} aria-label="Fechar"><X size={14} /></button></div>}
              {notice && <div className="alert success"><Check size={16} /> {notice}<button onClick={() => setNotice("")} aria-label="Fechar"><X size={14} /></button></div>}

              {tab === "generate" && (
                <div className="generator-layout">
                  <section className="control-panel">
                    <div className="section-top"><div><span className="eyebrow">01 / CREATIVE BRIEF</span><h2>Define the visual.</h2></div><span className="step-chip">STEP 01—03</span></div>
                    <label className="field-label">Visual family <span>SELECT A DIRECTION</span></label>
                    <div className="family-grid">
                      {families.map((item) => <button key={item.id} className={family === item.id ? "family-option chosen" : "family-option"} onClick={() => setFamily(item.id)}><span>{item.title}</span><small>{item.detail}</small>{family === item.id && <Check size={14} />}</button>)}
                    </div>
                    <label className="field-label" htmlFor="visual-brief">Visual concept / content note <span>{subject.length}/500</span></label>
                    <textarea id="visual-brief" maxLength={500} value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Ex.: Um sistema modular conectando diferentes ferramentas em uma operação coesa..." rows={5} />
                    <div className="field-hint"><CircleHelp size={13} /> O FLUX interpreta o briefing. O modo offline cria uma composição abstrata baseada na família visual.</div>
                    <div className="quick-starts">
                      <div className="quick-start-head"><span className="field-label">Start from a content idea</span><span>FIRST-WEEK SERIES</span></div>
                      <div className="quick-start-grid">
                        {quickStarts.map((item) => <button key={item.title} onClick={() => { setFamily(item.family); setSubject(item.subject); }} className="quick-start">{item.title}<ArrowRight size={12} /></button>)}
                      </div>
                    </div>
                    <label className="field-label">Output composition <span>MODEL OUTPUT: 1:1</span></label>
                    <div className="format-grid">
                      {formats.map((item) => <button key={item.id} className={format === item.id ? "format-option chosen" : "format-option"} onClick={() => setFormat(item.id)}><span className={`ratio-icon ratio-${item.id}`} /><span><strong>{item.ratio}</strong><small>{item.title}</small></span></button>)}
                    </div>
                    <details className="advanced">
                      <summary><Settings2 size={14} /> Advanced settings <ChevronDown size={14} /></summary>
                      <label className="field-label" htmlFor="seed">Seed <span>OPTIONAL · REPRODUCIBILITY</span></label>
                      <input id="seed" className="text-input" inputMode="numeric" value={seed} onChange={(event) => setSeed(event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Random" />
                      <label className="field-label" htmlFor="cloud-password">Cloud generation password <span>REMOTE ONLY</span></label>
                      <input id="cloud-password" className="text-input" type="password" autoComplete="off" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="STUDIO_ACCESS_PASSWORD" />
                      <p className="advanced-hint">Usada apenas na chamada remota. Não é enviada ao modelo nem salva na biblioteca.</p>
                    </details>
                    <div className="prompt-preview"><div><span className="eyebrow">FLUX PROMPT ASSEMBLY</span><span className="prompt-status"><Check size={12} /> BRAND CONTEXT INJECTED</span></div><p>{promptPreview}</p></div>
                    <div className="batch-control">
                      <span className="field-label">Variations per run <span>UP TO 3 REQUESTS</span></span>
                      <div><button className={batchSize === 1 ? "batch-choice active" : "batch-choice"} onClick={() => setBatchSize(1)}>1 image</button><button className={batchSize === 3 ? "batch-choice active" : "batch-choice"} onClick={() => setBatchSize(3)}>3 variations</button></div>
                    </div>
                    <div className="generate-actions">
                      <button className="generate-button" onClick={handleGenerateOffline} disabled={generating || !subject.trim()}>{generating && generationMode === "offline" ? <><RefreshCw className="spin" size={17} /> Rendering {generationProgress}/{batchSize}...</> : <><Shapes size={17} /> Generate offline vector <span>↗</span></>}</button>
                      <button className="remote-button" onClick={handleGenerate} disabled={generating || !subject.trim()}>{generating && generationMode === "remote" ? <><RefreshCw className="spin" size={16} /> Generating {generationProgress}/{batchSize}...</> : <><Sparkles size={16} /> Generate with FLUX.1 schnell</>}</button>
                    </div>
                    <div className="generation-foot"><span><Zap size={13} /> Offline SVG = no API / no cost</span><span>FLUX = {batchSize} remote request(s)</span></div>
                    <p className="offline-note">O modo offline cria composições vetoriais abstratas a partir da família visual. Para imagens semânticas baseadas no briefing, use FLUX após configurar as credenciais.</p>
                  </section>

                  <section className="preview-column">
                    <div className="preview-toolbar"><div><span className="eyebrow">02 / OUTPUT PREVIEW</span><h2>Visual workspace</h2></div><span className="preview-badge"><span className="status-dot" /> READY</span></div>
                    <div className={generating ? "preview-stage is-loading" : "preview-stage"}>
                      {generating ? <div className="loading-state"><div className="loading-orbit"><Aperture size={32} /></div><strong>Building visual matter</strong><span>Applying Napse art direction · Rendering image</span><div className="loading-track"><i /></div></div>
                        : selectedAsset ? <div className="result-preview"><img src={assetUrls[selectedAsset.id] ?? ""} alt={selectedAsset.title} /><div className="result-overlay"><span>{selectedAsset.family} / GENERATED</span><button onClick={() => handleDownload(selectedAsset, format)}><Download size={14} /> Export {formats.find((item) => item.id === format)?.ratio}</button></div></div>
                        : <div className="empty-preview"><div className="empty-art"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><Aperture size={44} strokeWidth={1} /></div><div className="art-node node-one" /><div className="art-node node-two" /></div><span className="eyebrow">A CANVAS FOR SYSTEMS THINKING</span><h3>Make the invisible,<br /><em>visible.</em></h3><p>Your next visual asset starts with a clear idea.</p></div>}
                    </div>
                    <div className="preview-caption"><span><Layers3 size={14} /> {selectedAsset ? selectedAsset.title : "Creative output / awaiting input"}</span><span>{selectedAsset ? `${selectedAsset.blob.type === "image/svg+xml" ? "1200 × 1200 · SVG source" : "1024 × 1024 · JPEG source"} · ${formatDate(selectedAsset.createdAt)}` : "1200 × 1200 · Awaiting output"}</span></div>
                    <div className="workflow-strip"><div className="workflow-step active"><span>01</span><div><strong>Direction</strong><small>Brand context</small></div></div><ArrowRight size={14} /><div className="workflow-step"><span>02</span><div><strong>Generation</strong><small>Image model</small></div></div><ArrowRight size={14} /><div className="workflow-step"><span>03</span><div><strong>Selection</strong><small>Human review</small></div></div></div>
                    <div className="safety-note"><ShieldCheck size={15} /><span><strong>Human approval required.</strong> Generated images are drafts until reviewed. No asset is published automatically.</span></div>
                  </section>
                </div>
              )}

              {tab === "library" && (
                <section className="library-panel">
                  <div className="library-toolbar"><div><span className="eyebrow">LOCAL ASSET STORAGE</span><h2>{assets.length} visual assets</h2></div><div className="search-box"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search assets..." /></div><button className="secondary-button" onClick={() => setTab("generate")}><Plus size={15} /> New generation</button></div>
                  {filteredAssets.length === 0 ? <div className="library-empty"><FolderOpen size={28} /><h3>{assets.length ? "No matching assets" : "Your library is waiting."}</h3><p>{assets.length ? "Try another search term." : "Generate your first visual and it will be saved in this browser."}</p><button className="secondary-button" onClick={() => setTab("generate")}><ImagePlus size={15} /> Create first asset</button></div> :
                    <div className="asset-grid">{filteredAssets.map((asset) => <article className="asset-card" key={asset.id}><button className="asset-image" onClick={() => setSelectedAsset(asset)}><img src={assetUrls[asset.id] ?? ""} alt={asset.title} /></button><div className="asset-card-info"><div><span className="asset-family">{asset.family}</span><h3>{asset.title}</h3><small><Clock3 size={12} /> {formatDate(asset.createdAt)}</small></div><button className="icon-button" onClick={() => handleDelete(asset)} title="Delete asset"><Trash2 size={15} /></button></div><div className="asset-actions"><button onClick={() => handleDownload(asset, "portrait")}><Download size={13} /> 4:5</button><button onClick={() => handleDownload(asset, "square")}><Download size={13} /> 1:1</button><button onClick={() => handleDownload(asset, "story")}><Download size={13} /> 9:16</button></div></article>)}</div>}
                  <p className="storage-note"><ShieldCheck size={14} /> Assets are stored in IndexedDB on this device. Clearing browser data may remove them. No cloud storage is configured in this MVP.</p>
                </section>
              )}

              {tab === "brand" && (
                <section className="brand-panel">
                  <div className="brand-intro"><span className="eyebrow">NAPSE / DESIGN KIT V1</span><h2>One system.<br /><em>Many expressions.</em></h2><p>Uma linguagem visual consistente para comunicar inteligência aplicada, engenharia e capacidade operacional.</p></div>
                  <div className="palette-grid">{[["Deep Forest","#081715"],["Dark Emerald","#1E443A"],["Forest","#305B4F"],["Muted Green","#556A65"],["Sage","#6D9E8F"],["Mint","#9BC7B8"],["Pale Mint","#B2D6C9"],["Accent","#348C6F"],["Canvas","#F0F4F2"],["White","#FFFFFF"],["Ink","#10201C"],["Body","#53615C"]].map(([name,hex]) => <div className="swatch" key={hex}><div style={{ backgroundColor: hex }} /><strong>{name}</strong><code>{hex}</code></div>)}</div>
                  <div className="brand-rules"><div><span className="eyebrow">TYPOGRAPHY</span><h3 className="type-display">Manrope</h3><p>Display / Headlines</p><h3 className="type-body">Inter</h3><p>Interface / Body</p></div><div><span className="eyebrow">ART DIRECTION</span><ul><li>Organic systems engineering</li><li>Curves, modular structures and precise grids</li><li>Soft volumetric light, never neon</li><li>One dominant visual element per composition</li><li>Text is typeset separately, not generated in the image</li></ul></div><div><span className="eyebrow">ANTI-DIRECTION</span><ul><li>No purple, violet, pink or electric blue</li><li>No generic robot, brain or circuit clichés</li><li>No fake dashboards or fabricated evidence</li><li>No decorative complexity without a message</li></ul></div></div>
                  <a className="foundation-link" href="https://github.com/Napse-Digital/napse-foundations/blob/main/creative-engine/design-system.md" target="_blank" rel="noreferrer">Open complete design system <ExternalLink size={14} /></a>
                </section>
              )}
          </>

        </div>
        <footer className="app-footer"><span>NAPSE CREATIVE STUDIO <span className="footer-divider">/</span> INTERNAL TOOLING</span><span>DESIGNED FOR CONTROLLED CREATIVE OUTPUT</span></footer>
      </section>
    </main>
  );
}
