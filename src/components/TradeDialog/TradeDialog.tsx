import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Save, Upload, TrendingUp, TrendingDown, Calendar as CalendarIcon, Plus } from 'lucide-react';
import {
    DialogOverlay,
    Dialog,
    DialogTitle,
    FormGroup,
    Label,
    NotesEditor,
    TemplateControls,
    TemplateSelect,
    TemplateStatus,
    TemplateActions,
    TemplateButton,
    TemplateNameInput,
    TemplatePreview,
    StatusToggle,
    StatusButton,
    TextArea,
    ImagePreview,
    PreviewImage,
    FileInput,
    UploadButton,
    DialogActions,
    Button
} from './TradeDialog.styles';

interface TradeDialogProps {
    formData: {
        status: 'win' | 'loss' | 'none';
        image: string;
        notes: string;
    };
    handleInputChange: (field: string, value: string) => void;
    handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    handleFormSubmit: (e: React.FormEvent) => void;
    closeDialog: () => void;
    setSelectedFile: (file: File | null) => void;
    isEditing?: boolean;
}

const TEMPLATE_STORAGE_KEY = 'tradeNoteTemplates';

type NoteTemplate = {
    id: string;
    name: string;
    content: string;
};

const normalizeTemplate = (template: unknown, index: number): NoteTemplate | null => {
    if (typeof template === 'string') {
        const content = template.trim();
        if (!content) return null;

        const derivedName = content.split('\n')[0].trim().slice(0, 42) || `Template ${index + 1}`;
        return {
            id: `template_${index}_${content.slice(0, 16).replace(/\s+/g, '_')}`,
            name: derivedName,
            content,
        };
    }

    if (template && typeof template === 'object') {
        const candidate = template as Partial<NoteTemplate>;
        const content = typeof candidate.content === 'string' ? candidate.content.trim() : '';
        if (!content) return null;

        const name = typeof candidate.name === 'string' && candidate.name.trim()
            ? candidate.name.trim()
            : content.split('\n')[0].trim().slice(0, 42) || `Template ${index + 1}`;

        return {
            id: typeof candidate.id === 'string' && candidate.id.trim() ? candidate.id : `template_${index}_${content.slice(0, 16).replace(/\s+/g, '_')}`,
            name,
            content,
        };
    }

    return null;
};

const TradeDialog: React.FC<TradeDialogProps> = ({
    formData,
    handleInputChange,
    handleImageUpload,
    handleFormSubmit,
    closeDialog,
    setSelectedFile,
    isEditing = false,
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [templates, setTemplates] = useState<NoteTemplate[]>(() => {
        if (typeof window === 'undefined') return [];

        try {
            const savedTemplates = localStorage.getItem(TEMPLATE_STORAGE_KEY);
            if (!savedTemplates) return [];

            const parsed = JSON.parse(savedTemplates) as unknown[];
            return parsed
                .map((template, index) => normalizeTemplate(template, index))
                .filter((template): template is NoteTemplate => Boolean(template));
        } catch (error) {
            console.error('Error loading note templates:', error);
            return [];
        }
    });
    const [templateName, setTemplateName] = useState('');
    const [selectedTemplateId, setSelectedTemplateId] = useState('');

    useEffect(() => {
        try {
            localStorage.setItem(TEMPLATE_STORAGE_KEY, JSON.stringify(templates));
        } catch (error) {
            console.error('Error saving note templates:', error);
        }
    }, [templates]);

    const canSaveTemplate = useMemo(() => formData.notes.trim().length > 0, [formData.notes]);
    const selectedTemplate = templates.find(template => template.id === selectedTemplateId) || null;

    const saveTemplate = () => {
        const template = formData.notes.trim();
        if (!template) return;

        const firstLine = template.split('\n')[0].trim();
        const name = templateName.trim() || firstLine.slice(0, 42) || `Template ${templates.length + 1}`;
        const nextTemplate: NoteTemplate = {
            id: `template_${Date.now().toString(36)}`,
            name,
            content: template,
        };

        setTemplates(prev => {
            const next = [nextTemplate, ...prev.filter(item => item.content !== template)];
            return next.slice(0, 10);
        });

        setTemplateName('');
        setSelectedTemplateId(nextTemplate.id);
    };

    const insertTemplate = (template: string) => {
        const existingNotes = formData.notes.trim();
        const nextNotes = existingNotes ? `${existingNotes}\n${template}` : template;
        handleInputChange('notes', nextNotes);
    };

    return (
        <DialogOverlay onClick={closeDialog}>
            <Dialog onClick={(e) => e.stopPropagation()}>
                <DialogTitle>{isEditing ? 'Edit Journal Entry' : 'Add Journal Entry'}</DialogTitle>
                <form onSubmit={handleFormSubmit}>
                    <FormGroup>
                        <Label>Trade Status</Label>
                        <StatusToggle>
                            <StatusButton
                                type="button"
                                $active={formData.status === 'win'}
                                onClick={() => handleInputChange('status', 'win')}
                            >
                                <TrendingUp size={20} color="#22C55E" />
                                Win
                            </StatusButton>
                            <StatusButton
                                type="button"
                                $active={formData.status === 'loss'}
                                onClick={() => handleInputChange('status', 'loss')}
                            >
                                <TrendingDown size={20} color="#EF4444" />
                                Loss
                            </StatusButton>
                            <StatusButton
                                type="button"
                                $active={formData.status === 'none'}
                                onClick={() => handleInputChange('status', 'none')}
                            >
                                <CalendarIcon size={20} color="#A1A1AA" />
                                No Trade
                            </StatusButton>
                        </StatusToggle>
                    </FormGroup>

                    <FormGroup>
                        <Label>Chart Screenshot (Optional)</Label>
                        {formData.image ? (
                            <ImagePreview
                                onClick={() => {
                                    handleInputChange('image', '');
                                    setSelectedFile(null);
                                    if (formData.image.startsWith('blob:')) {
                                        URL.revokeObjectURL(formData.image);
                                    }
                                }}
                            >
                                <PreviewImage src={formData.image} alt="Preview" />
                            </ImagePreview>
                        ) : (
                            <>
                                <UploadButton htmlFor="file-input">
                                    <Upload size={20} />
                                    Choose Screenshot
                                </UploadButton>
                                <FileInput
                                    id="file-input"
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    onChange={handleImageUpload}
                                />
                            </>
                        )}
                    </FormGroup>

                    <FormGroup>
                        <Label>Trade Notes (Optional)</Label>
                        <NotesEditor>
                            <TextArea
                                placeholder="How did you feel? What was the setup?..."
                                value={formData.notes}
                                onChange={(e) => handleInputChange('notes', e.target.value)}
                            />

                            <TemplateNameInput
                                value={templateName}
                                onChange={(e) => setTemplateName(e.target.value)}
                                placeholder="Template name, optional"
                            />

                            <TemplateControls>
                                <TemplateStatus>
                                    {templates.length > 0
                                        ? `${templates.length} saved template${templates.length === 1 ? '' : 's'}`
                                        : 'No saved templates yet'}
                                </TemplateStatus>

                                <TemplateSelect
                                    value={selectedTemplateId}
                                    onChange={(e) => setSelectedTemplateId(e.target.value)}
                                    disabled={templates.length === 0}
                                >
                                    <option value="">Choose template</option>
                                    {templates.map((template) => (
                                        <option key={template.id} value={template.id}>
                                            {template.name} - {template.content.slice(0, 36)}
                                        </option>
                                    ))}
                                </TemplateSelect>

                                <TemplatePreview>
                                    {selectedTemplate
                                        ? selectedTemplate.content
                                        : 'Select a template to preview its content.'}
                                </TemplatePreview>

                                <TemplateActions>
                                    <TemplateButton
                                        type="button"
                                        className="ghost"
                                        onClick={saveTemplate}
                                        disabled={!canSaveTemplate}
                                    >
                                        <Plus size={16} />
                                        Save
                                    </TemplateButton>
                                    <TemplateButton
                                        type="button"
                                        onClick={() => selectedTemplate && insertTemplate(selectedTemplate.content)}
                                        disabled={!selectedTemplate}
                                    >
                                        Insert
                                    </TemplateButton>
                                </TemplateActions>
                            </TemplateControls>
                        </NotesEditor>
                    </FormGroup>

                    <DialogActions>
                        <Button
                            type="button"
                            className="secondary"
                            onClick={closeDialog}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" className="primary">
                            <Save size={18} />
                            {isEditing ? 'Update Entry' : 'Save Entry'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </DialogOverlay>
    );
};

export default TradeDialog;
