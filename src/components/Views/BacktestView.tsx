import React, { useEffect, useMemo, useRef, useState } from 'react';
import JSZip from 'jszip';
import styled from 'styled-components';
import {
    ArrowDown,
    ArrowUp,
    Copy,
    Download,
    Edit3,
    Eye,
    Image as ImageIcon,
    LayoutTemplate,
    Plus,
    Save,
    Search,
    SlidersHorizontal,
    Star,
    Trash2,
    X,
} from 'lucide-react';
import { BacktestEntry, BacktestFieldType, BacktestTemplate, BacktestTemplateField } from '@/types';
import { BACKTEST_ENTRIES_KEY, BACKTEST_TEMPLATES_KEY, getJSON, setJSON } from '@/lib/utils/storage';
import { deleteImageFromDB, saveImageToDB } from '@/lib/db';
import { downloadBlob, getImageUrlFromDB, revokeObjectURL } from '@/lib/utils/imageUtils';

type ResultFilter = 'all' | 'win' | 'loss';
type SortMode = 'newest' | 'oldest';
type EntryDraft = {
    values: Record<string, string | number | boolean>;
    notes: string;
    tags: string;
    screenshotFile: File | null;
    screenshotPreview: string;
};

const FIELD_TYPES: { value: BacktestFieldType; label: string }[] = [
    { value: 'text', label: 'Text' },
    { value: 'number', label: 'Number' },
    { value: 'select', label: 'Dropdown' },
    { value: 'boolean', label: 'Yes / No' },
    { value: 'date', label: 'Date' },
    { value: 'textarea', label: 'Notes' },
];

const createId = (prefix: string) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

const starterTemplate = (): BacktestTemplate => ({
    id: 'template_panditfx_model_review',
    name: 'EMA Strategy',
    isDefault: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    fields: [
        { id: 'field_bias', label: 'HTF Bias', type: 'select', options: ['Bullish', 'Bearish'], required: false },
        { id: 'field_sweep', label: 'Liquidity Sweep', type: 'select', options: ['Yes', 'No'], required: false },
        { id: 'field_confirmation', label: 'Confirmation Candle', type: 'select', options: ['Bull Confirm', 'Bear Confirm', 'No Confirm'], required: false },
        { id: 'field_ema_trend', label: 'EMA Trend', type: 'select', options: ['Up', 'Down', 'Range'], required: false },
        { id: 'field_result', label: 'Result', type: 'select', options: ['Win', 'Loss'], required: true },
        { id: 'field_rr', label: 'RR', type: 'number', required: false },
    ],
});

const emptyDraft = (): EntryDraft => ({ values: {}, notes: '', tags: '', screenshotFile: null, screenshotPreview: '' });

const newField = (): BacktestTemplateField => ({
    id: createId('field'),
    label: '',
    type: 'text',
    options: [],
    required: false,
});

const findResultField = (template?: BacktestTemplate | null) =>
    template?.fields.find(field => /result|outcome|win.?loss/i.test(field.label));

const findRrField = (template?: BacktestTemplate | null) =>
    template?.fields.find(field => /\brr\b|risk.?reward|r:r|r multiple/i.test(field.label));

const stringifyValue = (value: unknown) => {
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (value === null || value === undefined || value === '') return '-';
    return String(value);
};

const normalizeResult = (value: unknown): 'win' | 'loss' | null => {
    const normalized = String(value ?? '').trim().toLowerCase();
    if (['win', 'won', 'w', 'profit', 'profitable', 'tp'].includes(normalized)) return 'win';
    if (['loss', 'lost', 'l', 'fail', 'failed', 'sl'].includes(normalized)) return 'loss';
    return null;
};

const parseTags = (tags: string) =>
    tags.split(',').map(tag => tag.trim()).filter(Boolean);

const escapeXml = (value: unknown) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

const getColumnName = (index: number) => {
    let column = '';
    let n = index + 1;

    while (n > 0) {
        const remainder = (n - 1) % 26;
        column = String.fromCharCode(65 + remainder) + column;
        n = Math.floor((n - 1) / 26);
    }

    return column;
};

const buildXlsx = async (headers: string[], rows: string[][]) => {
    const zip = new JSZip();
    const allRows = [headers, ...rows];
    const sheetRows = allRows.map((row, rowIndex) => {
        const cells = row.map((cell, columnIndex) => {
            const ref = `${getColumnName(columnIndex)}${rowIndex + 1}`;
            return `<c r="${ref}" t="inlineStr"><is><t>${escapeXml(cell)}</t></is></c>`;
        }).join('');

        return `<row r="${rowIndex + 1}">${cells}</row>`;
    }).join('');

    zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`);
    zip.folder('_rels')?.file('.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`);
    zip.folder('xl')?.file('workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="Backtest" sheetId="1" r:id="rId1"/></sheets>
</workbook>`);
    zip.folder('xl')?.folder('_rels')?.file('workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`);
    zip.folder('xl')?.file('styles.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts>
  <fills count="1"><fill><patternFill patternType="none"/></fill></fills>
  <borders count="1"><border/></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs>
</styleSheet>`);
    zip.folder('xl')?.folder('worksheets')?.file('sheet1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>${sheetRows}</sheetData>
</worksheet>`);

    return zip.generateAsync({
        type: 'blob',
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        compression: 'DEFLATE',
    });
};

const normalizeTemplates = (templates: BacktestTemplate[]) =>
    templates.map(template => {
        if (template.id === 'template_panditfx_model_review') {
            return {
                ...starterTemplate(),
                isDefault: template.isDefault ?? true,
                createdAt: template.createdAt,
            };
        }

        return {
            ...template,
            fields: template.fields.filter(field => field.id !== 'field_trade_no'),
        };
    });

const assignTradeNumbers = (entries: BacktestEntry[]) => {
    const grouped = entries.reduce<Record<string, BacktestEntry[]>>((acc, entry) => {
        acc[entry.templateId] = [...(acc[entry.templateId] || []), entry];
        return acc;
    }, {});

    return entries.map(entry => {
        if (typeof entry.tradeNumber === 'number') return entry;
        const templateEntries = [...(grouped[entry.templateId] || [])].sort((a, b) => a.createdAt - b.createdAt);
        return {
            ...entry,
            tradeNumber: templateEntries.findIndex(item => item.id === entry.id) + 1,
        };
    });
};

const BacktestView: React.FC = () => {
    const [templates, setTemplates] = useState<BacktestTemplate[]>(() => {
        const saved = getJSON<BacktestTemplate[]>(BACKTEST_TEMPLATES_KEY);
        return saved && saved.length > 0 ? normalizeTemplates(saved) : [starterTemplate()];
    });
    const [entries, setEntries] = useState<BacktestEntry[]>(() => assignTradeNumbers(getJSON<BacktestEntry[]>(BACKTEST_ENTRIES_KEY) || []));
    const defaultTemplateId = templates.find(template => template.isDefault)?.id || templates[0]?.id || '';
    const [selectedTemplateId, setSelectedTemplateId] = useState(defaultTemplateId);
    const [resultFilter, setResultFilter] = useState<ResultFilter>('all');
    const [sortMode, setSortMode] = useState<SortMode>('newest');
    const [search, setSearch] = useState('');
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [showEntryModal, setShowEntryModal] = useState(false);
    const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
    const [detailsEntryId, setDetailsEntryId] = useState<string | null>(null);
    const [entryDraft, setEntryDraft] = useState<EntryDraft>(() => emptyDraft());
    const [showTemplates, setShowTemplates] = useState(false);
    const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
    const [templateDraft, setTemplateDraft] = useState<BacktestTemplate>(() => ({
        id: createId('template'),
        name: '',
        fields: [newField()],
        createdAt: Date.now(),
        updatedAt: Date.now(),
    }));
    const [screenshotUrls, setScreenshotUrls] = useState<Record<string, string>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);

    const selectedTemplate = templates.find(template => template.id === selectedTemplateId) || templates[0] || null;
    const detailsEntry = entries.find(entry => entry.id === detailsEntryId) || null;
    const detailsTemplate = templates.find(template => template.id === detailsEntry?.templateId) || null;

    useEffect(() => setJSON(BACKTEST_TEMPLATES_KEY, templates), [templates]);
    useEffect(() => setJSON(BACKTEST_ENTRIES_KEY, entries), [entries]);

    useEffect(() => {
        if (selectedTemplateId || templates.length === 0) return;
        setSelectedTemplateId(templates[0].id);
    }, [selectedTemplateId, templates]);

    useEffect(() => {
        const loadScreenshots = async () => {
            const next: Record<string, string> = {};
            for (const entry of entries) {
                if (!entry.screenshotId) continue;
                const url = await getImageUrlFromDB(entry.screenshotId);
                if (url) next[entry.screenshotId] = url;
            }

            setScreenshotUrls(prev => {
                Object.values(prev).forEach(revokeObjectURL);
                return next;
            });
        };

        loadScreenshots();
        return () => {
            setScreenshotUrls(prev => {
                Object.values(prev).forEach(revokeObjectURL);
                return {};
            });
        };
    }, [entries]);

    const getEntryResult = (entry: BacktestEntry) => {
        const template = templates.find(item => item.id === entry.templateId);
        const resultField = findResultField(template);
        return resultField ? normalizeResult(entry.values[resultField.id]) : null;
    };

    const getEntryRr = (entry: BacktestEntry) => {
        const template = templates.find(item => item.id === entry.templateId);
        const rrField = findRrField(template);
        if (!rrField) return null;
        const value = Number(entry.values[rrField.id]);
        return Number.isFinite(value) ? value : null;
    };

    const filteredEntries = useMemo(() => {
        const term = search.trim().toLowerCase();

        return entries
            .filter(entry => selectedTemplateId === 'all' || entry.templateId === selectedTemplateId)
            .filter(entry => resultFilter === 'all' || getEntryResult(entry) === resultFilter)
            .filter(entry => {
                if (!term) return true;
                const haystack = [
                    entry.tradeNumber,
                    entry.notes,
                    entry.tags.join(' '),
                    ...Object.values(entry.values).map(String),
                ].join(' ').toLowerCase();
                return haystack.includes(term);
            })
            .sort((a, b) => sortMode === 'newest' ? b.createdAt - a.createdAt : a.createdAt - b.createdAt);
    }, [entries, resultFilter, search, selectedTemplateId, sortMode, templates]);

    const stats = useMemo(() => {
        const wins = filteredEntries.filter(entry => getEntryResult(entry) === 'win').length;
        const losses = filteredEntries.filter(entry => getEntryResult(entry) === 'loss').length;
        const rrValues = filteredEntries.map(getEntryRr).filter((value): value is number => value !== null);
        const totalRr = rrValues.reduce((sum, value) => sum + value, 0);

        return {
            totalTrades: filteredEntries.length,
            wins,
            losses,
            winRate: wins + losses > 0 ? `${Math.round((wins / (wins + losses)) * 100)}%` : '-',
            totalRr: rrValues.length > 0 ? totalRr.toFixed(2) : '-',
            averageRr: rrValues.length > 0 ? (totalRr / rrValues.length).toFixed(2) : '-',
        };
    }, [filteredEntries, templates]);

    const visibleFields = selectedTemplateId === 'all'
        ? []
        : selectedTemplate?.fields || [];
    const tableFields: BacktestTemplateField[] = selectedTemplateId === 'all'
        ? [
            { id: '__trade_no', label: 'Trade No.', type: 'text', required: false },
            { id: '__template', label: 'Template', type: 'text', required: false },
            { id: '__result', label: 'Result', type: 'text', required: false },
            { id: '__rr', label: 'RR', type: 'text', required: false },
        ]
        : [
            { id: '__trade_no', label: 'Trade No.', type: 'text', required: false },
            ...visibleFields,
        ];

    const openAddEntry = (seedEntry?: BacktestEntry) => {
        const template = seedEntry ? templates.find(item => item.id === seedEntry.templateId) : selectedTemplate;
        if (!template) {
            setShowTemplates(true);
            return;
        }

        setSelectedTemplateId(template.id);
        setEditingEntryId(null);
        setEntryDraft(seedEntry ? {
            values: { ...seedEntry.values },
            notes: seedEntry.notes,
            tags: seedEntry.tags.join(', '),
            screenshotFile: null,
            screenshotPreview: seedEntry.screenshotId ? screenshotUrls[seedEntry.screenshotId] || '' : '',
        } : emptyDraft());
        setShowEntryModal(true);
    };

    const openEditEntry = (entry: BacktestEntry) => {
        const template = templates.find(item => item.id === entry.templateId);
        if (!template) return;

        setSelectedTemplateId(template.id);
        setEditingEntryId(entry.id);
        setEntryDraft({
            values: { ...entry.values },
            notes: entry.notes,
            tags: entry.tags.join(', '),
            screenshotFile: null,
            screenshotPreview: entry.screenshotId ? screenshotUrls[entry.screenshotId] || '' : '',
        });
        setShowEntryModal(true);
    };

    const closeEntryModal = () => {
        if (entryDraft.screenshotFile) revokeObjectURL(entryDraft.screenshotPreview);
        setShowEntryModal(false);
        setEditingEntryId(null);
        setEntryDraft(emptyDraft());
    };

    const saveEntry = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!selectedTemplate) return;

        for (const field of selectedTemplate.fields) {
            const value = entryDraft.values[field.id];
            if (field.required && (value === undefined || value === null || value === '')) {
                alert(`${field.label} is required.`);
                return;
            }
        }

        const existingEntry = editingEntryId ? entries.find(entry => entry.id === editingEntryId) : null;
        const entryId = editingEntryId || createId('backtest');
        const nextTradeNumber = existingEntry?.tradeNumber || (
            Math.max(0, ...entries
                .filter(entry => entry.templateId === selectedTemplate.id)
                .map(entry => entry.tradeNumber || 0)) + 1
        );
        let screenshotId = existingEntry?.screenshotId || null;

        if (entryDraft.screenshotFile) {
            if (screenshotId) await deleteImageFromDB(screenshotId);
            screenshotId = `backtest_img_${entryId}`;
            await saveImageToDB(screenshotId, entryDraft.screenshotFile);
        }

        const savedEntry: BacktestEntry = {
            id: entryId,
            templateId: selectedTemplate.id,
            tradeNumber: nextTradeNumber,
            values: entryDraft.values,
            notes: entryDraft.notes.trim(),
            tags: parseTags(entryDraft.tags),
            screenshotId,
            createdAt: existingEntry?.createdAt || Date.now(),
            updatedAt: Date.now(),
        };

        setEntries(prev => editingEntryId
            ? prev.map(entry => entry.id === editingEntryId ? savedEntry : entry)
            : [savedEntry, ...prev]);
        closeEntryModal();
    };

    const deleteEntry = async (entry: BacktestEntry) => {
        if (!window.confirm('Delete this backtest entry?')) return;
        if (entry.screenshotId) await deleteImageFromDB(entry.screenshotId);
        setEntries(prev => prev.filter(item => item.id !== entry.id));
    };

    const beginTemplateCreate = () => {
        setEditingTemplateId(null);
        setTemplateDraft({
            id: createId('template'),
            name: '',
            fields: [newField()],
            createdAt: Date.now(),
            updatedAt: Date.now(),
        });
        setShowTemplates(true);
    };

    const beginTemplateEdit = (template: BacktestTemplate) => {
        setEditingTemplateId(template.id);
        setTemplateDraft(JSON.parse(JSON.stringify(template)));
        setShowTemplates(true);
    };

    const saveTemplate = () => {
        const name = templateDraft.name.trim();
        const fields = templateDraft.fields
            .map(field => ({
                ...field,
                label: field.label.trim(),
                options: field.type === 'select' ? (field.options || []).map(option => option.trim()).filter(Boolean) : [],
            }))
            .filter(field => field.label);

        if (!name) {
            alert('Add a template name.');
            return;
        }

        if (fields.length === 0) {
            alert('Add at least one field.');
            return;
        }

        const nextTemplate: BacktestTemplate = {
            ...templateDraft,
            name,
            fields,
            updatedAt: Date.now(),
        };

        setTemplates(prev => {
            if (editingTemplateId) return prev.map(template => template.id === editingTemplateId ? nextTemplate : template);
            return [nextTemplate, ...prev];
        });
        setSelectedTemplateId(nextTemplate.id);
        setEditingTemplateId(nextTemplate.id);
    };

    const deleteTemplate = (template: BacktestTemplate) => {
        if (entries.some(entry => entry.templateId === template.id)) {
            alert('This template has entries. Delete those entries first or duplicate the template before changing your structure.');
            return;
        }
        if (!window.confirm('Delete this template?')) return;
        setTemplates(prev => prev.filter(item => item.id !== template.id));
        if (selectedTemplateId === template.id) setSelectedTemplateId('all');
    };

    const duplicateTemplate = (template: BacktestTemplate) => {
        const copy: BacktestTemplate = {
            ...JSON.parse(JSON.stringify(template)),
            id: createId('template'),
            name: `${template.name} Copy`,
            isDefault: false,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            fields: template.fields.map(field => ({ ...field, id: createId('field') })),
        };
        setTemplates(prev => [copy, ...prev]);
        setSelectedTemplateId(copy.id);
        beginTemplateEdit(copy);
    };

    const setDefaultTemplate = (templateId: string) => {
        setTemplates(prev => prev.map(template => ({ ...template, isDefault: template.id === templateId })));
        setSelectedTemplateId(templateId);
    };

    const updateDraftField = (fieldId: string, update: Partial<BacktestTemplateField>) => {
        setTemplateDraft(prev => ({
            ...prev,
            fields: prev.fields.map(field => field.id === fieldId ? { ...field, ...update } : field),
        }));
    };

    const moveField = (index: number, direction: -1 | 1) => {
        setTemplateDraft(prev => {
            const next = [...prev.fields];
            const target = index + direction;
            if (target < 0 || target >= next.length) return prev;
            [next[index], next[target]] = [next[target], next[index]];
            return { ...prev, fields: next };
        });
    };

    const renderFieldInput = (field: BacktestTemplateField) => {
        const value = entryDraft.values[field.id];
        const setValue = (nextValue: string | number | boolean) => {
            setEntryDraft(prev => ({ ...prev, values: { ...prev.values, [field.id]: nextValue } }));
        };

        if (field.type === 'textarea') {
            return <TextArea value={String(value || '')} required={field.required} onChange={event => setValue(event.target.value)} />;
        }

        if (field.type === 'select') {
            return (
                <InputSelect value={String(value || '')} required={field.required} onChange={event => setValue(event.target.value)}>
                    <option value="">Select</option>
                    {(field.options || []).map(option => <option key={option} value={option}>{option}</option>)}
                </InputSelect>
            );
        }

        if (field.type === 'boolean') {
            return (
                <BooleanGroup>
                    <ChoiceButton type="button" $active={value === true} onClick={() => setValue(true)}>Yes</ChoiceButton>
                    <ChoiceButton type="button" $active={value === false} onClick={() => setValue(false)}>No</ChoiceButton>
                </BooleanGroup>
            );
        }

        return (
            <Input
                type={field.type === 'date' ? 'date' : field.type === 'number' ? 'number' : 'text'}
                step={field.type === 'number' ? '0.01' : undefined}
                value={String(value || '')}
                required={field.required}
                onChange={event => setValue(field.type === 'number' ? event.target.value : event.target.value)}
            />
        );
    };

    const getExportValue = (entry: BacktestEntry, field: BacktestTemplateField) => {
        const template = templates.find(item => item.id === entry.templateId);

        if (field.id === '__trade_no') return stringifyValue(entry.tradeNumber);
        if (field.id === '__template') return template?.name || '-';
        if (field.id === '__result') return stringifyValue(getEntryResult(entry));
        if (field.id === '__rr') return stringifyValue(getEntryRr(entry));
        return stringifyValue(entry.values[field.id]);
    };

    const exportBacktestToExcel = async () => {
        if (filteredEntries.length === 0) {
            alert('No backtest entries to export.');
            return;
        }

        const headers = [
            ...tableFields.map(field => field.label),
            'Tags',
            'Notes',
            'Created At',
        ];
        const rows = filteredEntries.map(entry => [
            ...tableFields.map(field => getExportValue(entry, field)),
            entry.tags.join(', '),
            entry.notes,
            new Date(entry.createdAt).toLocaleString(),
        ]);
        const blob = await buildXlsx(headers, rows);
        const templateName = selectedTemplateId === 'all'
            ? 'all_templates'
            : (selectedTemplate?.name || 'backtest').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
        const date = new Date().toISOString().split('T')[0];

        downloadBlob(blob, `panditfx_backtest_${templateName}_${date}.xlsx`);
    };

    return (
        <BacktestShell>
            <BacktestHeader>
                <HeaderControlRow>
                    <ControlCluster>
                        <ControlLabel>Template</ControlLabel>
                        <TemplateSelect value={selectedTemplateId} onChange={event => setSelectedTemplateId(event.target.value)}>
                            <option value="all">All templates</option>
                            {templates.map(template => <option key={template.id} value={template.id}>{template.name}</option>)}
                        </TemplateSelect>
                    </ControlCluster>
                    <HeaderIconActions>
                        <IconOnlyButton type="button" onClick={() => setShowTemplates(true)} aria-label="Manage templates" title="Manage templates">
                            <LayoutTemplate size={17} />
                        </IconOnlyButton>
                        <IconOnlyButton type="button" onClick={() => openAddEntry()} aria-label="Add entry" title="Add entry">
                            <Plus size={17} />
                        </IconOnlyButton>
                        <IconOnlyButton type="button" onClick={exportBacktestToExcel} aria-label="Export Excel" title="Export Excel">
                            <Download size={17} />
                        </IconOnlyButton>
                    </HeaderIconActions>
                </HeaderControlRow>
            </BacktestHeader>

            <StatsGrid>
                <StatCard><StatValue>{stats.totalTrades}</StatValue><StatLabel>Total Trades</StatLabel></StatCard>
                <StatCard><StatValue>{stats.wins}</StatValue><StatLabel>Wins</StatLabel></StatCard>
                <StatCard><StatValue>{stats.losses}</StatValue><StatLabel>Losses</StatLabel></StatCard>
                <StatCard><StatValue>{stats.winRate}</StatValue><StatLabel>Win Rate</StatLabel></StatCard>
                <StatCard><StatValue>{stats.totalRr}</StatValue><StatLabel>Total RR</StatLabel></StatCard>
                <StatCard><StatValue>{stats.averageRr}</StatValue><StatLabel>Average RR</StatLabel></StatCard>
            </StatsGrid>

            <FilterBar>
                <SearchBox>
                    <Search size={16} />
                    <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search notes, tags, or fields" />
                </SearchBox>
                <MobileFilterButton
                    type="button"
                    aria-label="Show filters"
                    title="Filters"
                    $active={showMobileFilters}
                    onClick={() => setShowMobileFilters(prev => !prev)}
                >
                    <SlidersHorizontal size={17} />
                </MobileFilterButton>
                <FilterControls $open={showMobileFilters}>
                    <InputSelect value={resultFilter} onChange={event => setResultFilter(event.target.value as ResultFilter)}>
                        <option value="all">All results</option>
                        <option value="win">Wins</option>
                        <option value="loss">Losses</option>
                    </InputSelect>
                    <InputSelect value={sortMode} onChange={event => setSortMode(event.target.value as SortMode)}>
                        <option value="newest">Newest first</option>
                        <option value="oldest">Oldest first</option>
                    </InputSelect>
                </FilterControls>
            </FilterBar>

            <TableWrap>
                {filteredEntries.length > 0 ? (
                    <DynamicTable $columns={Math.max(tableFields.length, 1)}>
                        <TableHead $columns={Math.max(tableFields.length, 1)}>
                            {tableFields.map(field => (
                                <TableCell key={field.id}>{field.label}</TableCell>
                            ))}
                            <TableCell>Tags</TableCell>
                            <TableCell>Notes</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableHead>
                        {filteredEntries.map(entry => {
                            const template = templates.find(item => item.id === entry.templateId);
                            return (
                                <TableBodyRow key={entry.id} $columns={Math.max(tableFields.length, 1)}>
                                    {tableFields.map(field => {
                                        if (field.id === '__trade_no') return <TableCell key={field.id}>{entry.tradeNumber || '-'}</TableCell>;
                                        if (field.id === '__template') return <TableCell key={field.id}>{template?.name || '-'}</TableCell>;
                                        if (field.id === '__result') return <TableCell key={field.id}>{stringifyValue(getEntryResult(entry))}</TableCell>;
                                        if (field.id === '__rr') return <TableCell key={field.id}>{stringifyValue(getEntryRr(entry))}</TableCell>;
                                        return <TableCell key={field.id}>{stringifyValue(entry.values[field.id])}</TableCell>;
                                    })}
                                    <TableCell>{entry.tags.length > 0 ? entry.tags.map(tag => <Tag key={tag}>{tag}</Tag>) : '-'}</TableCell>
                                    <TableCell>{entry.notes || '-'}</TableCell>
                                    <ActionCell>
                                        <IconButton type="button" aria-label="Open details" onClick={() => setDetailsEntryId(entry.id)}><Eye size={15} /></IconButton>
                                        <IconButton type="button" aria-label="Duplicate entry" onClick={() => openAddEntry(entry)}><Copy size={15} /></IconButton>
                                        <IconButton type="button" aria-label="Edit entry" onClick={() => openEditEntry(entry)}><Edit3 size={15} /></IconButton>
                                        <IconButton type="button" aria-label="Delete entry" onClick={() => deleteEntry(entry)}><Trash2 size={15} /></IconButton>
                                    </ActionCell>
                                </TableBodyRow>
                            );
                        })}
                    </DynamicTable>
                ) : (
                    <EmptyState>
                        <LayoutTemplate size={44} />
                        <h3>No backtest entries yet</h3>
                        <p>Create a template, then add your first replay or model test.</p>
                        <PrimaryButton type="button" onClick={() => openAddEntry()}><Plus size={16} /> Add Entry</PrimaryButton>
                    </EmptyState>
                )}
            </TableWrap>

            {showEntryModal && selectedTemplate && (
                <ModalOverlay onClick={closeEntryModal}>
                    <ModalCard onClick={event => event.stopPropagation()}>
                        <CloseButton type="button" onClick={closeEntryModal}><X size={16} /></CloseButton>
                        <ModalTitle>{editingEntryId ? 'Edit Backtest Entry' : 'Add Backtest Entry'}</ModalTitle>
                        <ModalSubtitle>{selectedTemplate.name}</ModalSubtitle>
                        <form onSubmit={saveEntry}>
                            <EntryGrid>
                                {selectedTemplate.fields.map(field => (
                                    <FormGroup key={field.id} $wide={field.type === 'textarea'}>
                                        <Label>{field.label}{field.required ? ' *' : ''}</Label>
                                        {renderFieldInput(field)}
                                    </FormGroup>
                                ))}
                                <FormGroup>
                                    <Label>Tags / Setup</Label>
                                    <Input value={entryDraft.tags} onChange={event => setEntryDraft(prev => ({ ...prev, tags: event.target.value }))} placeholder="SMT, NY AM, IFVG" />
                                </FormGroup>
                                <FormGroup $wide>
                                    <Label>Lessons / Notes</Label>
                                    <TextArea value={entryDraft.notes} onChange={event => setEntryDraft(prev => ({ ...prev, notes: event.target.value }))} />
                                </FormGroup>
                                <FormGroup $wide>
                                    <Label>Screenshot</Label>
                                    <UploadZone type="button" onClick={() => fileInputRef.current?.click()}>
                                        {entryDraft.screenshotPreview ? <PreviewImage src={entryDraft.screenshotPreview} alt="Backtest screenshot preview" /> : <><ImageIcon size={20} /> Upload chart screenshot</>}
                                    </UploadZone>
                                    <HiddenFile ref={fileInputRef} type="file" accept="image/*" onChange={event => {
                                        const file = event.target.files?.[0] || null;
                                        if (!file) return;
                                        if (entryDraft.screenshotFile) revokeObjectURL(entryDraft.screenshotPreview);
                                        setEntryDraft(prev => ({ ...prev, screenshotFile: file, screenshotPreview: URL.createObjectURL(file) }));
                                    }} />
                                </FormGroup>
                            </EntryGrid>
                            <ModalActions>
                                <GhostButton type="button" onClick={closeEntryModal}>Cancel</GhostButton>
                                <PrimaryButton type="submit"><Save size={16} /> Save Entry</PrimaryButton>
                            </ModalActions>
                        </form>
                    </ModalCard>
                </ModalOverlay>
            )}

            {showTemplates && (
                <ModalOverlay onClick={() => setShowTemplates(false)}>
                    <TemplateManager onClick={event => event.stopPropagation()}>
                        <CloseButton type="button" onClick={() => setShowTemplates(false)}><X size={16} /></CloseButton>
                        <ModalTitle>Template Manager</ModalTitle>
                        <TemplateLayout>
                            <TemplateList>
                                <PrimaryButton type="button" onClick={beginTemplateCreate}><Plus size={16} /> New Template</PrimaryButton>
                                {templates.map(template => (
                                    <TemplateListItem key={template.id} $active={templateDraft.id === template.id}>
                                        <div>
                                            <strong>{template.name}</strong>
                                            <span>{template.fields.length} fields{template.isDefault ? ' • default' : ''}</span>
                                        </div>
                                        <TemplateActions>
                                            <IconButton type="button" onClick={() => setDefaultTemplate(template.id)} aria-label="Set default"><Star size={15} /></IconButton>
                                            <IconButton type="button" onClick={() => duplicateTemplate(template)} aria-label="Duplicate template"><Copy size={15} /></IconButton>
                                            <IconButton type="button" onClick={() => beginTemplateEdit(template)} aria-label="Edit template"><Edit3 size={15} /></IconButton>
                                            <IconButton type="button" onClick={() => deleteTemplate(template)} aria-label="Delete template"><Trash2 size={15} /></IconButton>
                                        </TemplateActions>
                                    </TemplateListItem>
                                ))}
                            </TemplateList>

                            <TemplateEditor>
                                <FormGroup>
                                    <Label>Template Name</Label>
                                    <Input value={templateDraft.name} onChange={event => setTemplateDraft(prev => ({ ...prev, name: event.target.value }))} placeholder="London Sweep Model" />
                                </FormGroup>
                                <FieldList>
                                    {templateDraft.fields.map((field, index) => (
                                        <FieldBuilderRow key={field.id}>
                                            <Input value={field.label} onChange={event => updateDraftField(field.id, { label: event.target.value })} placeholder="Field label" />
                                            <InputSelect value={field.type} onChange={event => updateDraftField(field.id, { type: event.target.value as BacktestFieldType })}>
                                                {FIELD_TYPES.map(type => <option key={type.value} value={type.value}>{type.label}</option>)}
                                            </InputSelect>
                                            {field.type === 'select' && (
                                                <Input value={(field.options || []).join(', ')} onChange={event => updateDraftField(field.id, { options: event.target.value.split(',') })} placeholder="Options separated by commas" />
                                            )}
                                            <RequiredLabel>
                                                <input type="checkbox" checked={field.required} onChange={event => updateDraftField(field.id, { required: event.target.checked })} />
                                                Required
                                            </RequiredLabel>
                                            <RowButtons>
                                                <IconButton type="button" onClick={() => moveField(index, -1)} aria-label="Move up"><ArrowUp size={14} /></IconButton>
                                                <IconButton type="button" onClick={() => moveField(index, 1)} aria-label="Move down"><ArrowDown size={14} /></IconButton>
                                                <IconButton type="button" onClick={() => setTemplateDraft(prev => ({ ...prev, fields: prev.fields.filter(item => item.id !== field.id) }))} aria-label="Remove field"><Trash2 size={14} /></IconButton>
                                            </RowButtons>
                                        </FieldBuilderRow>
                                    ))}
                                </FieldList>
                                <TemplateEditorActions>
                                    <GhostButton type="button" onClick={() => setTemplateDraft(prev => ({ ...prev, fields: [...prev.fields, newField()] }))}><Plus size={16} /> Add Field</GhostButton>
                                    <PrimaryButton type="button" onClick={saveTemplate}><Save size={16} /> Save Template</PrimaryButton>
                                </TemplateEditorActions>
                            </TemplateEditor>
                        </TemplateLayout>
                    </TemplateManager>
                </ModalOverlay>
            )}

            {detailsEntry && detailsTemplate && (
                <ModalOverlay onClick={() => setDetailsEntryId(null)}>
                    <ModalCard onClick={event => event.stopPropagation()}>
                        <CloseButton type="button" onClick={() => setDetailsEntryId(null)}><X size={16} /></CloseButton>
                        <ModalTitle>Backtest Details</ModalTitle>
                        <ModalSubtitle>{detailsTemplate.name}</ModalSubtitle>
                        {detailsEntry.screenshotId && screenshotUrls[detailsEntry.screenshotId] && (
                            <DetailImage src={screenshotUrls[detailsEntry.screenshotId]} alt="Backtest screenshot" />
                        )}
                        <DetailGrid>
                            <DetailItem>
                                <span>Trade No.</span>
                                <strong>{detailsEntry.tradeNumber || '-'}</strong>
                            </DetailItem>
                            {detailsTemplate.fields.map(field => (
                                <DetailItem key={field.id}>
                                    <span>{field.label}</span>
                                    <strong>{stringifyValue(detailsEntry.values[field.id])}</strong>
                                </DetailItem>
                            ))}
                        </DetailGrid>
                        {detailsEntry.tags.length > 0 && <TagLine>{detailsEntry.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}</TagLine>}
                        {detailsEntry.notes && <NotesBlock>{detailsEntry.notes}</NotesBlock>}
                    </ModalCard>
                </ModalOverlay>
            )}
        </BacktestShell>
    );
};

const BacktestShell = styled.div`
  width: min(1320px, 100%);
  margin: 0 auto;
`;

const BacktestHeader = styled.div`
  display: grid;
  gap: 12px;
  margin-bottom: 20px;
`;

const HeaderControlRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 10px;
`;

const HeaderIconActions = styled.div`
  display: flex;
  gap: 8px;
`;

const ControlCluster = styled.div`
  display: grid;
  gap: 8px;
  min-width: min(340px, 100%);
`;

const ControlLabel = styled.div`
  color: rgba(255,255,255,0.48);
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
`;

const buttonBase = `
  border-radius: 14px;
  padding: 10px 14px;
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.82rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
`;

const PrimaryButton = styled.button`
  ${buttonBase}
  border: 1px solid rgba(255,255,255,0.24);
  background: rgba(255,255,255,0.92);
  color: #050505;

  &:hover {
    background: #ffffff;
    transform: translateY(-1px);
  }
`;

const GhostButton = styled.button`
  ${buttonBase}
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.05);
  color: white;

  &:hover {
    background: rgba(255,255,255,0.1);
    border-color: rgba(255,255,255,0.18);
  }
`;

const IconOnlyButton = styled(GhostButton)`
  width: 42px;
  min-width: 42px;
  padding: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  margin-bottom: 18px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
`;

const StatCard = styled.div`
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.035);
  border-radius: 8px;
  padding: 16px;
  backdrop-filter: blur(12px);
  text-align: center;
  display: grid;
  place-items: center;

  @media (max-width: 420px) {
    padding: 12px 8px;
  }
`;

const StatValue = styled.div`
  color: white;
  font-size: 1.35rem;
  font-weight: 850;

  @media (max-width: 420px) {
    font-size: 1.08rem;
  }
`;

const StatLabel = styled.div`
  color: rgba(255,255,255,0.46);
  font-size: 0.76rem;
  font-weight: 700;
  margin-top: 4px;

  @media (max-width: 420px) {
    font-size: 0.64rem;
  }
`;

const FilterBar = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 10px;
  margin-bottom: 18px;
  align-items: center;

  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr) auto;
  }
`;

const FilterControls = styled.div<{ $open: boolean }>`
  display: grid;
  grid-template-columns: 180px 180px;
  gap: 10px;

  @media (max-width: 820px) {
    grid-column: 1 / -1;
    grid-template-columns: 1fr;
    display: ${props => props.$open ? 'grid' : 'none'};
  }
`;

const inputStyles = `
  width: 100%;
  min-height: 42px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.045);
  color: white;
  padding: 10px 12px;
  outline: none;
  font-size: 0.88rem;

  &:focus {
    border-color: rgba(255,255,255,0.26);
    background: rgba(255,255,255,0.07);
  }

  &::placeholder {
    color: rgba(255,255,255,0.32);
  }
`;

const Input = styled.input`${inputStyles}`;
const TextArea = styled.textarea`
  ${inputStyles}
  min-height: 104px;
  resize: vertical;
  line-height: 1.5;
`;

const InputSelect = styled.select`
  ${inputStyles}
  appearance: none;
  -webkit-appearance: none;
  padding-right: 42px;
  background-image: url("data:image/svg+xml,%3Csvg width='18' height='18' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M6 9L12 15L18 9' stroke='rgba(255,255,255,0.62)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 18px;

  option {
    background: #0b0f14;
    color: white;
  }
`;

const TemplateSelect = styled(InputSelect)`
  font-weight: 800;
`;

const SearchBox = styled.label`
  ${inputStyles}
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;

  input {
    width: 100%;
    border: 0;
    background: transparent;
    outline: none;
    color: white;
    font: inherit;
  }
`;

const MobileFilterButton = styled(IconOnlyButton)<{ $active: boolean }>`
  display: none;

  @media (max-width: 820px) {
    display: inline-flex;
    background: ${props => props.$active ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.05)'};
    border-color: ${props => props.$active ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.1)'};
  }
`;

const TableWrap = styled.div`
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(12,12,12,0.64);
  border-radius: 8px;
  overflow: auto;
  backdrop-filter: blur(12px);
`;

const DynamicTable = styled.div<{ $columns: number }>`
  min-width: ${props => Math.max(860, props.$columns * 150 + 380)}px;
`;

const TableHead = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${props => props.$columns}, minmax(130px, 1fr)) 160px 220px 170px;
  padding: 0 18px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  color: rgba(255,255,255,0.48);
  font-size: 0.72rem;
  font-weight: 850;
  text-transform: uppercase;
`;

const TableBodyRow = styled(TableHead)`
  color: rgba(255,255,255,0.84);
  font-size: 0.86rem;
  font-weight: 600;
  text-transform: none;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255,255,255,0.035);
  }
`;

const TableCell = styled.div`
  min-height: 58px;
  padding: 14px 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const ActionCell = styled(TableCell)`
  justify-content: flex-end;
`;

const IconButton = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.045);
  color: rgba(255,255,255,0.7);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: 0 0 auto;

  &:hover {
    color: white;
    background: rgba(255,255,255,0.1);
  }
`;

const Tag = styled.span`
  display: inline-flex;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.06);
  color: rgba(255,255,255,0.78);
  padding: 4px 8px;
  font-size: 0.72rem;
  font-weight: 800;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 70px 20px;
  color: rgba(255,255,255,0.52);

  h3 {
    color: white;
    margin: 16px 0 8px;
    font-size: 1.25rem;
  }

  p {
    margin: 0 0 18px;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(2, 6, 23, 0.58);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;

  @media (max-width: 640px) {
    align-items: center;
    padding: 12px;
    background: rgba(2, 6, 23, 0.78);
  }
`;

const ModalCard = styled.div`
  width: min(720px, 100%);
  max-height: calc(var(--vh, 1vh) * 100 - 36px);
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  border: 1px solid rgba(255,255,255,0.1);
  background:
    linear-gradient(
      135deg,
      rgba(24, 24, 27, 0.82),
      rgba(10, 10, 12, 0.7)
    );
  border-radius: 24px;
  padding: 40px;
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.05) inset,
    0 1px 0 rgba(255, 255, 255, 0.08) inset;
  backdrop-filter: blur(30px) saturate(180%);
  -webkit-backdrop-filter: blur(30px) saturate(180%);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at top left, rgba(255, 255, 255, 0.12), transparent 38%),
      radial-gradient(circle at bottom right, rgba(56, 189, 248, 0.08), transparent 42%);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04), transparent 45%);
    pointer-events: none;
  }

  > * {
    position: relative;
    z-index: 1;
  }

  @media (max-width: 640px) {
    max-height: calc(var(--vh, 1vh) * 100 - 24px);
    padding: 24px 20px 28px;
    border-radius: 24px;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: linear-gradient(135deg, rgba(24, 24, 27, 0.9), rgba(10, 10, 12, 0.86));
  }
`;

const TemplateManager = styled(ModalCard)`
  width: min(1120px, 100%);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06);
  color: white;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255,255,255,0.12);
    border-color: rgba(255,255,255,0.24);
  }
`;

const ModalTitle = styled.h2`
  margin: 0;
  color: white;
  font-size: 1.5rem;
  font-weight: 750;
  letter-spacing: -0.02em;
`;

const ModalSubtitle = styled.div`
  color: rgba(255,255,255,0.46);
  font-weight: 700;
  margin: 6px 0 22px;
`;

const EntryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div<{ $wide?: boolean }>`
  display: grid;
  gap: 8px;
  grid-column: ${props => props.$wide ? '1 / -1' : 'auto'};
`;

const Label = styled.label`
  color: rgba(255,255,255,0.6);
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const BooleanGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

const ChoiceButton = styled.button<{ $active: boolean }>`
  ${buttonBase}
  border: 1px solid ${props => props.$active ? 'rgba(255,255,255,0.36)' : 'rgba(255,255,255,0.1)'};
  background: ${props => props.$active ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.045)'};
  color: white;
`;

const UploadZone = styled.button`
  min-height: 132px;
  border-radius: 16px;
  border: 1px dashed rgba(255,255,255,0.18);
  background: rgba(255,255,255,0.035);
  color: rgba(255,255,255,0.62);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255,255,255,0.055);
    border-color: rgba(255,255,255,0.28);
    color: white;
  }
`;

const HiddenFile = styled.input`
  display: none;
`;

const PreviewImage = styled.img`
  width: 100%;
  max-height: 260px;
  object-fit: cover;
  display: block;
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;

  @media (max-width: 520px) {
    display: grid;
    grid-template-columns: 1fr;

    button {
      width: 100%;
    }
  }
`;

const TemplateLayout = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 18px;
  margin-top: 22px;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
  }
`;

const TemplateList = styled.div`
  display: grid;
  align-content: start;
  gap: 10px;
`;

const TemplateListItem = styled.div<{ $active: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  border: 1px solid ${props => props.$active ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)'};
  background: ${props => props.$active ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.035)'};
  border-radius: 8px;
  padding: 12px;

  strong, span {
    display: block;
  }

  strong {
    color: white;
    font-size: 0.9rem;
  }

  span {
    color: rgba(255,255,255,0.42);
    font-size: 0.78rem;
    margin-top: 3px;
  }

  @media (max-width: 520px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const TemplateActions = styled.div`
  display: flex;
  gap: 6px;

  @media (max-width: 520px) {
    width: 100%;
    justify-content: flex-end;
    flex-wrap: wrap;
  }
`;

const TemplateEditor = styled.div`
  display: grid;
  align-content: start;
  gap: 14px;
`;

const FieldList = styled.div`
  display: grid;
  gap: 10px;
`;

const FieldBuilderRow = styled.div`
  display: grid;
  grid-template-columns: minmax(150px, 1fr) 140px minmax(160px, 1fr) auto auto;
  gap: 8px;
  align-items: center;
  padding: 10px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.03);
  border-radius: 8px;

  @media (max-width: 1050px) {
    grid-template-columns: 1fr;
  }
`;

const RequiredLabel = styled.label`
  color: rgba(255,255,255,0.68);
  font-size: 0.8rem;
  font-weight: 750;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
`;

const RowButtons = styled.div`
  display: flex;
  gap: 6px;
`;

const TemplateEditorActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;

  @media (max-width: 520px) {
    display: grid;
    grid-template-columns: 1fr;

    button {
      width: 100%;
    }
  }
`;

const DetailImage = styled.img`
  width: 100%;
  max-height: 360px;
  object-fit: contain;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(0,0,0,0.28);
  margin: 10px 0 18px;
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const DetailItem = styled.div`
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.035);
  border-radius: 8px;
  padding: 12px;

  span, strong {
    display: block;
  }

  span {
    color: rgba(255,255,255,0.42);
    font-size: 0.72rem;
    font-weight: 850;
    text-transform: uppercase;
    margin-bottom: 6px;
  }

  strong {
    color: white;
    font-size: 0.92rem;
    overflow-wrap: anywhere;
  }
`;

const TagLine = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 16px;
`;

const NotesBlock = styled.div`
  margin-top: 16px;
  color: rgba(255,255,255,0.78);
  line-height: 1.6;
  white-space: pre-wrap;
  border-top: 1px solid rgba(255,255,255,0.08);
  padding-top: 16px;
`;

export default BacktestView;
