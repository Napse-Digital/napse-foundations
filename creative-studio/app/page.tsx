"use client";

import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";
import {
  Aperture, ArrowDownToLine, ArrowRight, BadgeCheck, Check, CheckCircle2,
  Clock3, Copy, Download, ExternalLink, FileImage, FolderOpen, History,
  ImagePlus, Layers3, LayoutDashboard, ListFilter, Plus, RefreshCw, Search,
  Shield, Shapes, Sparkles, Trash2, Upload, WandSparkles, X, Zap,
} from "lucide-react";
import {
  AssetFamily, AssetRecord, AssetStatus, CampaignRecord, GenerationRecord,
  listAssets, listCampaigns, listGenerations, removeAsset,
  saveAsset, saveCampaign as persistCampaign, saveGeneration as persistGeneration,
  updateAsset,
} from "@/lib/library";
import { createOfflineSvg } from "@/lib/offline-generator";

type Tab = "campaign" | "library" | "brand" | "history";
type Mode = "offline" | "remote";
type ExportPreset = {
  id: string;
  platform: string;
  label: string;
  ratio: string;
  width: number;
  height: number;
};

const families: { id: AssetFamily; title: string; detail: string; prompt: string; principle: string }[] = [
  { id: "FIELD", title: "Field", detail: "Posicionamento e ideias", prompt: "sculptural organic forms, atmospheric emerald light, editorial negative space", principle: "Expressar uma ideia como um campo visual, sem ilustrar literalmente cada palavra." },
  { id: "SYSTEM", title: "System", detail: "Arquitetura e sistemas", prompt: "modular structures, connected nodes, clear spatial logic, technical precision", principle: "Mostrar relações, dependências e organização entre partes." },
  { id: "ENGINEERING", title: "Engineering", detail: "Método e construção", prompt: "precise grids, engineered geometry, blueprint sensibility, material discipline", principle: "Comunicar rigor, método e construção verificável." },
  { id: "CAPABILITY", title: "Capability", detail: "Capacidade operacional", prompt: "clear input-output relationships, sequential modules, controlled motion", principle: "Transformar processos em capacidades tangíveis." },
  { id: "EVIDENCE", title: "Evidence", detail: "Resultados e validação", prompt: "measurable structures, calibrated frames, factual visual language", principle: "Dar forma a evidências sem inventar dados ou resultados." },
  { id: "HUMAN", title: "Human", detail: "Supervisão e decisão", prompt: "human presence, deliberate gestures, calm interaction, responsible technology", principle: "Manter decisão, responsabilidade e agência humana visíveis." },
  { id: "SIGNAL", title: "Signal", detail: "Contraste e síntese", prompt: "one dominant focal point, strong contrast, bold editorial composition", principle: "Uma mensagem dominante, poucos elementos e contraste intencional." },
  { id: "BUILD", title: "Build log", detail: "Processo e bastidores", prompt: "documentary still life, studio materials, real process artifacts", principle: "Mostrar trabalho real, materiais e processo sem teatralização." },
];

const presets: ExportPreset[] = [
  { id: "ig-feed", platform: "Instagram", label: "Feed portrait", ratio: "4:5", width: 1080, height: 1350 },
  { id: "ig-square", platform: "Instagram", label: "Feed square", ratio: "1:1", width: 1080, height: 1080 },
  { id: "ig-story", platform: "Instagram", label: "Story / Reel", ratio: "9:16", width: 1080, height: 1920 },
  { id: "li-landscape", platform: "LinkedIn", label: "Post landscape", ratio: "1.91:1", width: 1200, height: 628 },
  { id: "li-square", platform: "LinkedIn", label: "Post square", ratio: "1:1", width: 1200, height: 1200 },
  { id: "web-hero", platform: "Web", label: "Hero", ratio: "16:9", width: 1920, height: 1080 },
  { id: "web-wide", platform: "Web", label: "Wide visual", ratio: "3:2", width: 1500, height: 1000 },
];

const palette = [
  ["Deep forest", "#081715"], ["Dark emerald", "#1E443A"],
  ["Forest", "#305B4F"], ["Muted green", "#556A65"],
  ["Sage", "#6D9E8F"], ["Mint", "#9BC7B8"],
  ["Pale mint", "#B2D6C9"], ["Accent", "#348C6F"],
];

const brandPreamble = "Premium visual identity for Napse, an AI operations and systems engineering studio. Official palette only: deep forest #081715, dark emerald #1E443A, forest #305B4F, sage #6D9E8F, mint #9BC7B8, pale mint #B2D6C9, accent #348C6F. Sophisticated organic systems engineering, restrained volumetric light, precise composition, high-end editorial art direction.";
const negativePreamble = "No text, no letters, no typography, no logo, no watermark, no generic robot, no brain, no random circuit board, no purple, no violet, no pink, no electric blue, no fabricated charts or metrics.";

function makeId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "napse-" + Date.now() + "-" + Math.random().toString(36).slice(2);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  }).format(new Date(value));
}

function buildPrompt(input: {
  campaignName: string;
  objective: string;
  channel: string;
  audience: string;
  message: string;
  cta: string;
  concept: string;
}, family: AssetFamily, preset: ExportPreset) {
  const direction = families.find((item) => item.id === family);
  const crop = "Compose for " + preset.platform + " " + preset.ratio + " (" + preset.width + "x" + preset.height + "). Keep the dominant subject inside a safe central area and leave intentional negative space for separately typeset copy.";
  return [
    brandPreamble,
    "Campaign: " + (input.campaignName || "Untitled Napse campaign") + ".",
    "Campaign objective: " + (input.objective || "Build brand understanding") + ".",
    "Publishing channel: " + input.channel + ".",
    "Target audience: " + (input.audience || "Technology and business decision-makers") + ".",
    "Key message: " + (input.message || input.concept || "Intelligent operational capacity, built with engineering discipline") + ".",
    "Call to action context: " + (input.cta || "No CTA embedded in the image; reserve space for editorial layout") + ".",
    "Visual family: " + family + ".",
    direction?.prompt || "",
    "Visual concept: " + (input.concept || input.message || "An editorial visual expression of intelligent operational capacity") + ".",
    crop,
    negativePreamble,
  ].join(" ").slice(0, 2048);
}

function statusLabel(status?: AssetStatus) {
  if (status === "approved") return "Aprovado";
  if (status === "discarded") return "Descartado";
  return "Em revisão";
}

export default function StudioPage() {
  const [tab, setTab] = useState<Tab>("campaign");
  const [campaignName, setCampaignName] = useState("Napse · Brand launch");
  const [objective, setObjective] = useState("Construir autoridade");
  const [channel, setChannel] = useState("Instagram + LinkedIn");
  const [audience, setAudience] = useState("Lideranças e operadores de negócios que precisam transformar IA em capacidade operacional.");
  const [message, setMessage] = useState("IA não é uma camada decorativa. É capacidade operacional construída com engenharia.");
  const [cta, setCta] = useState("Conheça a Napse");
  const [concept, setConcept] = useState("");
  const [family, setFamily] = useState<AssetFamily>("FIELD");
  const [presetId, setPresetId] = useState("ig-feed");
  const [batchSize, setBatchSize] = useState<1 | 3 | 4>(3);
  const [seed, setSeed] = useState("");
  const [password, setPassword] = useState("");
  const [currentCampaignId, setCurrentCampaignId] = useState("");
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [assets, setAssets] = useState<AssetRecord[]>([]);
  const [runs, setRuns] = useState<GenerationRecord[]>([]);
  const [assetUrls, setAssetUrls] = useState<Record<string, string>>({});
  const [selectedAssetId, setSelectedAssetId] = useState("");
  const [exportPresetId, setExportPresetId] = useState("ig-feed");
  const [search, setSearch] = useState("");
  const [libraryFilter, setLibraryFilter] = useState("all");
  const [generating, setGenerating] = useState(false);
  const [generationMode, setGenerationMode] = useState<Mode | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    Promise.all([listAssets(), listCampaigns(), listGenerations()])
      .then(([loadedAssets, loadedCampaigns, loadedRuns]) => {
        setAssets(loadedAssets);
        setCampaigns(loadedCampaigns);
        setRuns(loadedRuns);
        if (loadedAssets.length) setSelectedAssetId(loadedAssets[0].id);
      })
      .catch(() => setError("Não foi possível carregar os dados locais deste navegador."));
  }, []);

  useEffect(() => {
    const entries = assets.map((asset) => [asset.id, URL.createObjectURL(asset.blob)] as const);
    setAssetUrls(Object.fromEntries(entries));
    return () => entries.forEach(([, url]) => URL.revokeObjectURL(url));
  }, [assets]);

  const selectedPreset = useMemo(
    () => presets.find((item) => item.id === presetId) || presets[0],
    [presetId],
  );
  const exportPreset = useMemo(
    () => presets.find((item) => item.id === exportPresetId) || presets[0],
    [exportPresetId],
  );
  const selectedAsset = useMemo(
    () => assets.find((asset) => asset.id === selectedAssetId) || assets[0] || null,
    [assets, selectedAssetId],
  );
  const promptPreview = useMemo(() => buildPrompt({
    campaignName, objective, channel, audience, message, cta, concept,
  }, family, selectedPreset), [campaignName, objective, channel, audience, message, cta, concept, family, selectedPreset]);

  const filteredAssets = useMemo(() => assets.filter((asset) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = !term
      || asset.title.toLowerCase().includes(term)
      || asset.family.toLowerCase().includes(term)
      || asset.prompt.toLowerCase().includes(term)
      || (asset.campaignName || "").toLowerCase().includes(term);
    const origin = asset.origin || "generated";
    const status = asset.status || "review";
    const matchesFilter = libraryFilter === "all"
      || libraryFilter === origin
      || libraryFilter === status;
    return matchesSearch && matchesFilter;
  }), [assets, search, libraryFilter]);

  const remoteRequests = runs.reduce((total, run) => total + (run.remoteRequests || 0), 0);
  const approvedCount = assets.filter((asset) => asset.status === "approved").length;
  const reviewCount = assets.filter((asset) => !asset.status || asset.status === "review").length;
  const discardedCount = assets.filter((asset) => asset.status === "discarded").length;
  const referenceCount = assets.filter((asset) => asset.origin === "reference").length;

  const saveCurrentCampaign = useCallback(async () => {
    const id = currentCampaignId || makeId();
    const record: CampaignRecord = {
      id, name: campaignName.trim() || "Campanha sem título", objective, channel,
      audience, message, cta, concept, family, presetId: selectedPreset.id,
      updatedAt: new Date().toISOString(),
    };
    try {
      await persistCampaign(record);
      const updated = await listCampaigns();
      setCampaigns(updated);
      setCurrentCampaignId(id);
      setNotice("Briefing salvo. Você pode reutilizá-lo em outra sessão.");
      setError("");
    } catch {
      setError("Não foi possível salvar o briefing neste navegador.");
    }
  }, [currentCampaignId, campaignName, objective, channel, audience, message, cta, concept, family, selectedPreset]);

  const loadCampaign = (id: string) => {
    const record = campaigns.find((item) => item.id === id);
    if (!record) return;
    setCurrentCampaignId(record.id);
    setCampaignName(record.name);
    setObjective(record.objective);
    setChannel(record.channel);
    setAudience(record.audience);
    setMessage(record.message);
    setCta(record.cta);
    setConcept(record.concept);
    setFamily(record.family);
    setPresetId(record.presetId);
    setNotice("Briefing carregado.");
  };

  const runGeneration = useCallback(async (mode: Mode) => {
    if (!concept.trim() && !message.trim()) {
      setError("Escreva a mensagem ou o conceito visual da campanha antes de gerar.");
      return;
    }
    if (mode === "remote" && !password.trim()) {
      setError("Informe a senha de acesso configurada no ambiente para usar o FLUX.");
      return;
    }

    const runId = makeId();
    const startedAt = new Date().toISOString();
    const baseSeed = seed.trim() ? Number(seed) : undefined;
    let completed = 0;
    let remoteAttempts = 0;
    let failure = "";
    setGenerating(true);
    setGenerationMode(mode);
    setGenerationProgress(0);
    setError("");
    setNotice("");

    try {
      for (let index = 0; index < batchSize; index += 1) {
        setGenerationProgress(index + 1);
        const seedValue = baseSeed === undefined ? undefined : baseSeed + index;
        let blob: Blob;

        if (mode === "remote") {
          remoteAttempts += 1;
          const response = await fetch("/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-studio-password": password },
            body: JSON.stringify({ prompt: promptPreview, seed: seedValue }),
          });
          if (!response.ok) {
            const payload = await response.json().catch(() => ({}));
            throw new Error(payload.error || "Falha na geração remota (HTTP " + response.status + ").");
          }
          blob = await response.blob();
        } else {
          blob = createOfflineSvg(family, seedValue === undefined ? Date.now() + index * 7919 : seedValue);
        }

        const asset: AssetRecord = {
          id: makeId(),
          title: (campaignName.trim() || "Napse campaign").slice(0, 46) + " · " + String(index + 1).padStart(2, "0"),
          prompt: promptPreview,
          family,
          createdAt: new Date().toISOString(),
          blob,
          campaignId: currentCampaignId || undefined,
          campaignName: campaignName.trim() || "Campanha sem título",
          seed: seedValue,
          status: "review",
          origin: "generated",
          provider: mode === "remote" ? "cloudflare-flux" : "offline-svg",
          exportPresetId: selectedPreset.id,
          generationId: runId,
        };
        await saveAsset(asset);
        setAssets((current) => [asset, ...current]);
        setSelectedAssetId(asset.id);
        completed += 1;
      }
      setNotice(completed + (completed === 1 ? " ativo enviado à fila de revisão." : " ativos enviados à fila de revisão."));
    } catch (caught) {
      failure = caught instanceof Error ? caught.message : "Erro inesperado durante a geração.";
      setError(completed > 0 ? completed + " ativo(s) foram salvos antes da falha. " + failure : failure);
    } finally {
      const record: GenerationRecord = {
        id: runId,
        campaignName: campaignName.trim() || "Campanha sem título",
        objective,
        family,
        provider: mode,
        prompt: promptPreview,
        startedAt,
        finishedAt: new Date().toISOString(),
        requested: batchSize,
        completed,
        remoteRequests: remoteAttempts,
        status: completed === batchSize ? "success" : completed > 0 ? "partial" : "failed",
        seed: baseSeed,
        error: failure || undefined,
      };
      try {
        await persistGeneration(record);
        setRuns((current) => [record, ...current]);
      } catch {
        setError((current) => current || "A geração terminou, mas o histórico local não pôde ser salvo.");
      }
      setGenerating(false);
      setGenerationMode(null);
      setGenerationProgress(0);
    }
  }, [concept, message, password, seed, batchSize, family, promptPreview, campaignName, currentCampaignId, selectedPreset, objective]);

  const setAssetStatus = async (asset: AssetRecord, status: AssetStatus) => {
    const updated = { ...asset, status };
    try {
      await updateAsset(updated);
      setAssets((current) => current.map((item) => item.id === asset.id ? updated : item));
      setNotice(status === "approved" ? "Ativo aprovado para uso." : status === "discarded" ? "Ativo descartado, mas mantido no histórico." : "Ativo voltou para revisão.");
    } catch {
      setError("Não foi possível atualizar o estado do ativo.");
    }
  };

  const deleteAsset = async (asset: AssetRecord) => {
    try {
      await removeAsset(asset.id);
      setAssets((current) => current.filter((item) => item.id !== asset.id));
      if (selectedAssetId === asset.id) setSelectedAssetId("");
      setNotice("Ativo removido permanentemente da biblioteca local.");
    } catch {
      setError("Não foi possível remover o ativo.");
    }
  };

  const addReferences = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    const valid = files.filter((file) => file.type.startsWith("image/") && file.size <= 15 * 1024 * 1024);
    if (!valid.length) {
      setError("Selecione arquivos de imagem com até 15 MB cada.");
      return;
    }
    try {
      const created: AssetRecord[] = [];
      for (const file of valid) {
        const asset: AssetRecord = {
          id: makeId(),
          title: file.name.slice(0, 80),
          prompt: "Referência visual adicionada manualmente · " + file.name,
          family,
          createdAt: new Date().toISOString(),
          blob: file,
          campaignName: campaignName.trim() || undefined,
          status: "approved",
          origin: "reference",
          provider: "local-upload",
        };
        await saveAsset(asset);
        created.push(asset);
      }
      setAssets((current) => [...created, ...current]);
      setSelectedAssetId(created[0].id);
      setTab("library");
      setLibraryFilter("reference");
      setNotice(created.length + (created.length === 1 ? " referência adicionada." : " referências adicionadas."));
      setError("");
    } catch {
      setError("Não foi possível armazenar as referências. Verifique o espaço disponível no navegador.");
    }
  };

  const exportAsset = async (asset: AssetRecord, preset: ExportPreset) => {
    const sourceUrl = URL.createObjectURL(asset.blob);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = preset.width;
      canvas.height = preset.height;
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(sourceUrl);
        setError("O navegador não conseguiu preparar o canvas de exportação.");
        return;
      }
      const targetRatio = preset.width / preset.height;
      const sourceRatio = image.width / image.height;
      let sx = 0, sy = 0, sw = image.width, sh = image.height;
      if (sourceRatio > targetRatio) {
        sw = image.height * targetRatio;
        sx = (image.width - sw) / 2;
      } else {
        sh = image.width / targetRatio;
        sy = (image.height - sh) / 2;
      }
      context.drawImage(image, sx, sy, sw, sh, 0, 0, preset.width, preset.height);
      canvas.toBlob((output) => {
        URL.revokeObjectURL(sourceUrl);
        if (!output) {
          setError("O navegador não conseguiu criar o PNG.");
          return;
        }
        const outputUrl = URL.createObjectURL(output);
        const link = document.createElement("a");
        link.href = outputUrl;
        link.download = "napse-" + preset.platform.toLowerCase().replace(/\s/g, "-") + "-" + asset.family.toLowerCase() + "-" + asset.id.slice(0, 8) + "-" + preset.ratio.replace(/[^0-9a-z]/gi, "x") + ".png";
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(outputUrl), 1500);
      }, "image/png");
    };
    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      setError("Não foi possível abrir este arquivo para exportação.");
    };
    image.src = sourceUrl;
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptPreview);
      setNotice("Prompt completo copiado.");
    } catch {
      setError("O navegador bloqueou a cópia automática do prompt.");
    }
  };

  const navItems: { id: Tab; label: string; count?: number }[] = [
    { id: "campaign", label: "Campanhas" },
    { id: "library", label: "Biblioteca", count: assets.length },
    { id: "brand", label: "Direção visual" },
    { id: "history", label: "Histórico", count: runs.length },
  ];

  return (
    <main className="studio-v2">
      <aside className="v2-sidebar">
        <div className="v2-brand">
          <div className="v2-mark"><Aperture size={20} strokeWidth={1.6} /></div>
          <div><strong>NAPSE</strong><span>CREATIVE OPERATIONS</span></div>
        </div>
        <div className="v2-sidebar-kicker">WORKSPACE</div>
        <nav className="v2-nav">
          {navItems.map((item) => (
            <button key={item.id} className={tab === item.id ? "v2-nav-item active" : "v2-nav-item"} onClick={() => setTab(item.id)}>
              {item.id === "campaign" ? <LayoutDashboard size={16} /> : item.id === "library" ? <ImagePlus size={16} /> : item.id === "brand" ? <Layers3 size={16} /> : <History size={16} />}
              <span>{item.label}</span>{item.count !== undefined && <small>{String(item.count).padStart(2, "0")}</small>}
            </button>
          ))}
        </nav>
        <div className="v2-sidebar-spacer" />
        <div className="v2-quota-card">
          <span className="v2-overline">USO REGISTRADO LOCALMENTE</span>
          <strong>{remoteRequests}</strong>
          <span>requisições remotas enviadas</span>
          <p>Contador deste navegador. O saldo oficial da Cloudflare não é consultado por esta aplicação.</p>
        </div>
        <div className="v2-provider"><span className="v2-provider-dot" /><div><strong>FLUX.1 schnell</strong><small>Cloudflare Workers AI · opcional</small></div></div>
        <a className="v2-sidebar-link" href="https://github.com/Napse-Digital/napse-foundations/tree/main/creative-studio" target="_blank" rel="noreferrer">Código do Creative Studio <ExternalLink size={13} /></a>
        <div className="v2-version">NAPSE FOUNDATIONS <span>CREATIVE STUDIO / 0.3</span></div>
      </aside>

      <section className="v2-main">
        <header className="v2-topbar">
          <div className="v2-breadcrumb"><span>NAPSE</span><i>/</i><strong>{navItems.find((item) => item.id === tab)?.label}</strong></div>
          <div className="v2-topbar-right"><span className="v2-live"><i /> LOCAL-FIRST WORKSPACE</span><div className="v2-avatar">N</div></div>
        </header>

        <div className="v2-content">
          <div className="v2-page-heading">
            <div><span className="v2-overline">NAPSE / CREATIVE OPERATIONS</span><h1>{tab === "campaign" ? "Campaign workspace" : tab === "library" ? "Asset library" : tab === "brand" ? "Visual direction" : "Generation history"}</h1><p>{tab === "campaign" ? "Briefing, direção, produção e revisão em um único fluxo." : tab === "library" ? "Referências, ativos gerados e decisões de aprovação." : tab === "brand" ? "Regras visuais reutilizadas em todos os briefs." : "Rastreabilidade de lotes e requisições registradas localmente."}</p></div>
            <div className="v2-heading-stats"><span>{assets.length} ATIVOS</span><span>{approvedCount} APROVADOS</span><span>{reviewCount} EM REVISÃO</span></div>
          </div>

          {error && <div className="v2-alert error"><X size={15} /><span>{error}</span><button onClick={() => setError("")} aria-label="Fechar"><X size={14} /></button></div>}
          {notice && <div className="v2-alert success"><CheckCircle2 size={15} /><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Fechar"><X size={14} /></button></div>}

          {tab === "campaign" && (
            <div className="v2-workspace">
              <section className="v2-panel v2-brief-panel">
                <div className="v2-panel-heading"><div><span className="v2-overline">01 / CAMPAIGN BRIEF</span><h2>Defina o trabalho.</h2></div><span className="v2-step">BRIEF → DIRECTION → OUTPUT</span></div>
                <div className="v2-campaign-tools">
                  <div className="v2-saved-select"><label htmlFor="saved-campaign">Briefings salvos</label><select id="saved-campaign" value={currentCampaignId} onChange={(event) => loadCampaign(event.target.value)}><option value="">Campanha atual</option>{campaigns.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></div>
                  <button className="v2-button subtle" type="button" onClick={saveCurrentCampaign}><Check size={14} /> Salvar briefing</button>
                </div>

                <div className="v2-form-grid">
                  <label className="v2-field v2-field-wide"><span>Nome da campanha</span><input value={campaignName} maxLength={90} onChange={(event) => setCampaignName(event.target.value)} placeholder="Ex.: Autoridade Napse / Q1" /></label>
                  <label className="v2-field"><span>Objetivo</span><select value={objective} onChange={(event) => setObjective(event.target.value)}><option>Construir autoridade</option><option>Explicar uma capacidade</option><option>Gerar demanda</option><option>Educar o mercado</option><option>Fortalecer posicionamento</option><option>Documentar construção</option></select></label>
                  <label className="v2-field"><span>Canal de publicação</span><select value={channel} onChange={(event) => setChannel(event.target.value)}><option>Instagram + LinkedIn</option><option>Instagram</option><option>LinkedIn</option><option>Website</option><option>Multi-channel</option></select></label>
                  <label className="v2-field v2-field-wide"><span>Público-alvo</span><textarea rows={2} value={audience} onChange={(event) => setAudience(event.target.value)} placeholder="Quem precisa entender esta mensagem? Em que contexto decide?" /></label>
                  <label className="v2-field v2-field-wide"><span>Mensagem central</span><textarea rows={2} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Qual ideia deve permanecer depois do contato?" /></label>
                  <label className="v2-field"><span>CTA / ação esperada</span><input value={cta} onChange={(event) => setCta(event.target.value)} placeholder="Ex.: Conheça a Napse" /></label>
                  <label className="v2-field"><span>Conceito da peça</span><input value={concept} onChange={(event) => setConcept(event.target.value)} placeholder="Ex.: Uma arquitetura modular de agentes..." /></label>
                </div>

                <div className="v2-divider" />
                <div className="v2-section-label"><span>02 / VISUAL FAMILY</span><small>Escolha a função visual da peça</small></div>
                <div className="v2-family-grid">
                  {families.map((item) => (
                    <button key={item.id} type="button" className={family === item.id ? "v2-family active" : "v2-family"} onClick={() => setFamily(item.id)}>
                      <span className="v2-family-code">{item.id}</span><strong>{item.title}</strong><small>{item.detail}</small>{family === item.id && <Check size={14} />}
                    </button>
                  ))}
                </div>
                <div className="v2-selected-family"><strong>{families.find((item) => item.id === family)?.principle}</strong><span>Esta direção será injetada no prompt com o contexto da campanha e as restrições da marca.</span></div>

                <div className="v2-output-options">
                  <div className="v2-field"><span>Formato principal</span><select value={presetId} onChange={(event) => setPresetId(event.target.value)}>{presets.map((item) => <option key={item.id} value={item.id}>{item.platform} · {item.label} · {item.ratio}</option>)}</select></div>
                  <div className="v2-batch-field"><span>Variações por lote</span><div>{([1, 3, 4] as const).map((value) => <button type="button" key={value} className={batchSize === value ? "active" : ""} onClick={() => setBatchSize(value)}>{value}</button>)}</div></div>
                  <label className="v2-field"><span>Seed base <small>· opcional</small></span><input inputMode="numeric" value={seed} onChange={(event) => setSeed(event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Aleatória" /></label>
                </div>

                <div className="v2-prompt-card">
                  <div className="v2-prompt-head"><div><span className="v2-overline">PROMPT ENGINE</span><strong>Contexto da campanha + identidade Napse</strong></div><button className="v2-copy" type="button" onClick={copyPrompt}><Copy size={13} /> Copiar</button></div>
                  <p>{promptPreview}</p>
                  <div className="v2-prompt-foot"><span><CheckCircle2 size={12} /> BRAND CONTEXT INJECTED</span><span>{promptPreview.length}/2048</span></div>
                </div>

                <details className="v2-advanced"><summary><Shield size={14} /> Credenciais da geração remota <span>FLUX / OPCIONAL</span></summary><label className="v2-field"><span>Senha do workspace</span><input type="password" autoComplete="off" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="STUDIO_ACCESS_PASSWORD" /></label><p>A senha é enviada somente ao endpoint do Studio. Não é salva no briefing nem na biblioteca. O modo offline não usa esta credencial.</p></details>

                <div className="v2-generate-actions">
                  <button type="button" className="v2-button primary" onClick={() => runGeneration("offline")} disabled={generating || (!concept.trim() && !message.trim())}>
                    {generating && generationMode === "offline" ? <><RefreshCw className="v2-spin" size={16} /> Gerando {generationProgress}/{batchSize}</> : <><Shapes size={16} /> Gerar composição offline</>}
                  </button>
                  <button type="button" className="v2-button remote" onClick={() => runGeneration("remote")} disabled={generating || (!concept.trim() && !message.trim())}>
                    {generating && generationMode === "remote" ? <><RefreshCw className="v2-spin" size={16} /> Gerando {generationProgress}/{batchSize}</> : <><Sparkles size={16} /> Gerar imagem com FLUX</>}
                  </button>
                </div>
                <p className="v2-cost-note"><Zap size={13} /> Offline: SVG procedural sem API. FLUX: uma requisição por variação; a cota oficial depende da conta Cloudflare.</p>
              </section>

              <aside className="v2-output-column">
                <section className="v2-panel v2-preview-panel">
                  <div className="v2-panel-heading"><div><span className="v2-overline">03 / OUTPUT & REVIEW</span><h2>Visual output</h2></div><span className="v2-live"><i /> {generating ? "RENDERING" : "READY"}</span></div>
                  <div className={generating ? "v2-canvas loading" : "v2-canvas"}>
                    {generating ? <div className="v2-loading"><div><Aperture size={34} /></div><strong>Construindo matéria visual</strong><span>Aplicando direção Napse · {generationProgress} de {batchSize}</span><i /></div>
                      : selectedAsset ? <img src={assetUrls[selectedAsset.id] || ""} alt={selectedAsset.title} />
                      : <div className="v2-empty-canvas"><div><Aperture size={44} /></div><span>NAPSE / VISUAL FACTORY</span><h3>Da intenção<br /><em>à forma.</em></h3><p>O resultado mais recente aparecerá aqui.</p></div>}
                  </div>
                  {selectedAsset && <div className="v2-preview-meta"><div><strong>{selectedAsset.title}</strong><span>{selectedAsset.family} · {statusLabel(selectedAsset.status)} · {formatDate(selectedAsset.createdAt)}</span></div><span>{selectedAsset.provider === "cloudflare-flux" ? "FLUX" : selectedAsset.origin === "reference" ? "REFERENCE" : "OFFLINE SVG"}</span></div>}
                  <div className="v2-export-box">
                    <label className="v2-field"><span>Exportação</span><select value={exportPresetId} onChange={(event) => setExportPresetId(event.target.value)}>{presets.map((item) => <option key={item.id} value={item.id}>{item.platform} · {item.label} ({item.ratio})</option>)}</select></label>
                    <button type="button" className="v2-button primary" disabled={!selectedAsset} onClick={() => selectedAsset && exportAsset(selectedAsset, exportPreset)}><ArrowDownToLine size={15} /> Exportar PNG · {exportPreset.width}×{exportPreset.height}</button>
                  </div>
                  <div className="v2-review-actions">
                    <button type="button" disabled={!selectedAsset || selectedAsset.origin === "reference"} onClick={() => selectedAsset && setAssetStatus(selectedAsset, "approved")}><BadgeCheck size={14} /> Aprovar</button>
                    <button type="button" disabled={!selectedAsset || selectedAsset.origin === "reference"} onClick={() => selectedAsset && setAssetStatus(selectedAsset, "discarded")}><X size={14} /> Descartar</button>
                    <button type="button" disabled={!selectedAsset} onClick={() => selectedAsset && setAssetStatus(selectedAsset, "review")}>Reabrir revisão</button>
                  </div>
                </section>

                <section className="v2-panel v2-queue-panel">
                  <div className="v2-mini-heading"><div><span className="v2-overline">REVIEW QUEUE</span><strong>Decisões dos ativos</strong></div><button type="button" onClick={() => setTab("library")}>Abrir biblioteca <ArrowRight size={13} /></button></div>
                  <div className="v2-review-stats"><div><strong>{reviewCount}</strong><span>Em revisão</span></div><div><strong>{approvedCount}</strong><span>Aprovados</span></div><div><strong>{discardedCount}</strong><span>Descartados</span></div></div>
                  <div className="v2-reference-drop"><div><FileImage size={18} /><span><strong>Biblioteca de referências</strong><small>Referências ficam locais; não são enviadas ao FLUX como imagem-condicionamento nesta versão.</small></span></div><label className="v2-upload-button"><Upload size={13} /> Adicionar<input type="file" accept="image/*" multiple onChange={addReferences} /></label></div>
                </section>
              </aside>
            </div>
          )}

          {tab === "library" && (
            <section className="v2-panel v2-library-panel">
              <div className="v2-library-toolbar"><div><span className="v2-overline">LOCAL ASSET LIBRARY</span><h2>{assets.length} ativos armazenados</h2><p>Ativos e referências permanecem neste navegador.</p></div><div className="v2-library-controls"><label className="v2-search"><Search size={14} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar ativos..." /></label><label className="v2-filter"><ListFilter size={14} /><select value={libraryFilter} onChange={(event) => setLibraryFilter(event.target.value)}><option value="all">Todos</option><option value="generated">Gerados</option><option value="reference">Referências</option><option value="review">Em revisão</option><option value="approved">Aprovados</option><option value="discarded">Descartados</option></select></label><label className="v2-button subtle v2-upload-button"><Plus size={14} /> Importar<input type="file" accept="image/*" multiple onChange={addReferences} /></label></div></div>
              {filteredAssets.length ? <div className="v2-asset-grid">{filteredAssets.map((asset) => (
                <article className={selectedAssetId === asset.id ? "v2-asset-card selected" : "v2-asset-card"} key={asset.id}>
                  <button type="button" className="v2-asset-image" onClick={() => setSelectedAssetId(asset.id)}><img src={assetUrls[asset.id] || ""} alt={asset.title} /><span className={"v2-status " + (asset.status || "review")}>{statusLabel(asset.status)}</span></button>
                  <div className="v2-asset-info"><div><span>{asset.origin === "reference" ? "REFERENCE" : asset.family}</span><strong>{asset.title}</strong><small>{asset.campaignName || "Sem campanha"} · {formatDate(asset.createdAt)}</small></div><button type="button" aria-label="Remover ativo" onClick={() => deleteAsset(asset)}><Trash2 size={14} /></button></div>
                  <div className="v2-asset-actions"><button type="button" onClick={() => setSelectedAssetId(asset.id)}>Selecionar</button>{asset.origin !== "reference" && <><button type="button" onClick={() => setAssetStatus(asset, "approved")}><Check size={12} /> Aprovar</button><button type="button" onClick={() => setAssetStatus(asset, "discarded")}>Descartar</button></>}</div>
                </article>
              ))}</div> : <div className="v2-library-empty"><FolderOpen size={30} /><h3>{assets.length ? "Nenhum ativo corresponde ao filtro." : "A biblioteca está vazia."}</h3><p>Gere imagens ou importe referências para começar a construir seu acervo.</p><button type="button" className="v2-button primary" onClick={() => setTab("campaign")}><Plus size={14} /> Nova campanha</button></div>}
              <div className="v2-storage-note"><Shield size={14} /> IndexedDB local · {referenceCount} referências · sem armazenamento em nuvem nesta versão.</div>
            </section>
          )}

          {tab === "brand" && (
            <div className="v2-brand-layout">
              <section className="v2-panel v2-brand-intro"><span className="v2-overline">NAPSE / CREATIVE FOUNDATIONS</span><h2>Uma identidade.<br /><em>Múltiplas expressões.</em></h2><p>A direção visual deve comunicar engenharia, inteligência aplicada e capacidade operacional — sem recorrer ao repertório genérico de IA.</p><div className="v2-brand-principles"><div><strong>Clareza antes do efeito</strong><span>Uma ideia dominante por composição.</span></div><div><strong>Estrutura com intenção</strong><span>Grades, sistemas e formas orgânicas controladas.</span></div><div><strong>Prova antes de promessa</strong><span>Não inventar dashboards, números ou resultados.</span></div></div></section>
              <section className="v2-panel v2-brand-system"><div className="v2-panel-heading"><div><span className="v2-overline">OFFICIAL PALETTE</span><h2>Color system</h2></div></div><div className="v2-palette-grid">{palette.map(([name, hex]) => <div key={hex}><span style={{ backgroundColor: hex }} /><strong>{name}</strong><code>{hex}</code></div>)}</div><div className="v2-brand-rules"><div><span>ART DIRECTION</span><ul><li>Organic systems engineering</li><li>Precisão espacial e grades editoriais</li><li>Luz volumétrica contida, sem neon</li><li>Tipografia aplicada depois da geração</li></ul></div><div><span>ANTI-DIRECTION</span><ul><li>Sem robôs, cérebros ou circuitos clichês</li><li>Sem roxo, rosa ou azul elétrico</li><li>Sem provas ou interfaces fabricadas</li><li>Sem complexidade decorativa gratuita</li></ul></div></div><a href="https://github.com/Napse-Digital/napse-foundations/tree/main/creative-engine" target="_blank" rel="noreferrer">Abrir Creative Engine Foundations <ExternalLink size={13} /></a></section>
              <section className="v2-panel v2-family-reference"><span className="v2-overline">FAMILY LIBRARY</span><h2>As oito famílias visuais</h2><div>{families.map((item) => <article key={item.id}><span>{item.id}</span><strong>{item.title}</strong><p>{item.principle}</p></article>)}</div></section>
            </div>
          )}

          {tab === "history" && (
            <section className="v2-panel v2-history-panel">
              <div className="v2-library-toolbar"><div><span className="v2-overline">GENERATION LOG</span><h2>{runs.length} execuções registradas</h2><p>Histórico local de lotes, seeds e chamadas remotas.</p></div></div>
              <div className="v2-usage-grid"><div><span>REQUISIÇÕES REMOTAS REGISTRADAS</span><strong>{remoteRequests}</strong><small>Contagem local de chamadas enviadas, não saldo oficial da Cloudflare.</small></div><div><span>ATIVOS GERADOS</span><strong>{assets.filter((asset) => asset.origin !== "reference").length}</strong><small>Inclui arquivos ainda em revisão e descartados.</small></div><div><span>REFERÊNCIAS</span><strong>{referenceCount}</strong><small>Arquivos importados manualmente.</small></div><div><span>BRIEFINGS SALVOS</span><strong>{campaigns.length}</strong><small>Reutilizáveis neste navegador.</small></div></div>
              {runs.length ? <div className="v2-run-list">{runs.map((run) => <article key={run.id}><div className="v2-run-status"><i className={run.status} /><span>{run.status === "success" ? "Concluído" : run.status === "partial" ? "Parcial" : "Falhou"}</span></div><div className="v2-run-main"><strong>{run.campaignName}</strong><p>{run.family} · {run.provider === "remote" ? "FLUX / remoto" : "Offline SVG"} · {run.completed}/{run.requested} variações</p><small>{formatDate(run.startedAt)}{run.seed !== undefined ? " · Seed " + run.seed : " · Seed aleatória"}</small>{run.error && <small className="v2-run-error">{run.error}</small>}</div><div className="v2-run-count"><strong>{run.remoteRequests}</strong><span>requisições remotas</span></div></article>)}</div> : <div className="v2-library-empty"><History size={28} /><h3>Nenhuma execução registrada.</h3><p>Os lotes gerados serão registrados aqui, inclusive os que falharem parcialmente.</p><button type="button" className="v2-button primary" onClick={() => setTab("campaign")}>Abrir campanhas</button></div>}
            </section>
          )}
        </div>
        <footer className="v2-footer"><span>NAPSE CREATIVE OPERATIONS / INTERNAL WORKSPACE</span><span>LOCAL-FIRST · HUMAN REVIEW · NO AUTO-PUBLISHING</span></footer>
      </section>
    </main>
  );
}
