import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Save, Upload, TrendingUp, TrendingDown, Calendar as CalendarIcon, X } from 'lucide-react';
import {
    DialogOverlay,
    Dialog,
    DialogTitle,
    CloseIconButton,
    FormGroup,
    Label,
    NotesEditor,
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
import { getJSON, setJSON, TEMPLATE_STORAGE_KEY } from '../../lib/utils/storage';
import { revokeObjectURL } from '../../lib/utils/imageUtils';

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
    setSelectedFiles: (files: File[] | null) => void;
    isEditing?: boolean;
}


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
    setSelectedFiles,
    isEditing = false,
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [templates, setTemplates] = useState<NoteTemplate[]>(() => {
        try {
            const parsed = getJSON<unknown[]>(TEMPLATE_STORAGE_KEY) || [];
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
        setJSON(TEMPLATE_STORAGE_KEY, templates);
    }, [templates]);

    const canSaveTemplate = useMemo(() => formData.notes.trim().length > 0, [formData.notes]);
    const selectedTemplate = templates.find(template => template.id === selectedTemplateId) || null;

    const saveTemplate = (content?: string) => {
        const template = (content ?? formData.notes).trim();
        if (!template) return;

        const firstLine = template.split('\n')[0].trim();
        const name = firstLine.slice(0, 42) || `Template ${templates.length + 1}`;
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

    // Auto-save template on form submit (creates template from first line of notes)
    const onSubmit = (e: React.FormEvent) => {
        // do not preventDefault here; parent handler will handle it
        if (formData.notes && formData.notes.trim()) {
            try {
                saveTemplate(formData.notes);
            } catch (err) {
                console.error('Error auto-saving template:', err);
            }
        }

        handleFormSubmit(e);
    };

    return (
        <DialogOverlay onClick={closeDialog}>
            <Dialog onClick={(e) => e.stopPropagation()}>
                <CloseIconButton type="button" onClick={closeDialog} aria-label="Close dialog">
                    <X size={16} />
                </CloseIconButton>
                <DialogTitle>{isEditing ? 'Edit Journal Entry' : 'Add Journal Entry'}</DialogTitle>
                <form onSubmit={onSubmit}>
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
                                    setSelectedFiles(null);
                                    revokeObjectURL(formData.image);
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
                                            multiple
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

                            {/* Templates are auto-saved from the first line of notes on Save — no UI here */}
                        </NotesEditor>
                    </FormGroup>

                    <DialogActions>
                        <Button type="button" className="secondary" onClick={closeDialog}>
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
