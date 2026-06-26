import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Save, Upload,Check,TriangleAlert, Calendar as CalendarIcon, X } from 'lucide-react';
import VoiceReflection from '../VoiceReflection/VoiceReflection';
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
    selectedFiles: File[] | null;
    handleInputChange: (field: string, value: string) => void;
    handleImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    handleFormSubmit: (e: React.FormEvent) => void;
    closeDialog: () => void;
    setSelectedFiles: (files: File[] | null) => void;
    isEditing?: boolean;
    onVoiceNoteChange: (blob: Blob | null) => void;
    initialVoiceBlob?: Blob | null;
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
    selectedFiles,
    handleInputChange,
    handleImageUpload,
    handleFormSubmit,
    closeDialog,
    setSelectedFiles,
    isEditing = false,
    onVoiceNoteChange,
    initialVoiceBlob,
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
    const [selectedPreviewUrls, setSelectedPreviewUrls] = useState<string[]>([]);

    useEffect(() => {
        if (!selectedFiles || selectedFiles.length === 0) {
            setSelectedPreviewUrls([]);
            return;
        }

        const urls = selectedFiles.map(file => URL.createObjectURL(file));
        setSelectedPreviewUrls(urls);

        return () => {
            urls.forEach(url => URL.revokeObjectURL(url));
        };
    }, [selectedFiles]);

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
                                <Check size={20} color="#22C55E" />
                                Rules Followed
                            </StatusButton>
                            <StatusButton
                                type="button"
                                $active={formData.status === 'loss'}
                                onClick={() => handleInputChange('status', 'loss')}
                            >
                                <TriangleAlert size={20} color="#EF4444" />
                                Rules Not Followed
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
                        {selectedFiles && selectedFiles.length > 0 ? (
                            <ImagePreview
                                onClick={() => {
                                    handleInputChange('image', '');
                                    setSelectedFiles(null);
                                    revokeObjectURL(formData.image);
                                }}
                            >
                                {selectedPreviewUrls.length > 1 ? (
                                    <div style={{ position: 'relative', width: '100%', maxWidth: 360, height: 220, margin: '0 auto' }}>
                                        <div style={{ position: 'absolute', inset: '18px 22px 0 0', borderRadius: 14, background: 'rgba(255,255,255,0.04)', transform: 'rotate(-2deg)' }} />
                                        <div style={{ position: 'absolute', inset: '10px 12px 8px 10px', borderRadius: 14, background: 'rgba(255,255,255,0.06)', transform: 'rotate(1deg)' }} />
                                        {selectedPreviewUrls.slice(0, 3).map((url, index) => (
                                            <img
                                                key={url}
                                                src={url}
                                                alt={`Selected preview ${index + 1}`}
                                                style={{
                                                    position: 'absolute',
                                                    inset: `${index * 8}px ${index * 8}px auto auto`,
                                                    width: `calc(100% - ${index * 16}px)`,
                                                    height: `calc(100% - ${index * 16}px)`,
                                                    objectFit: 'cover',
                                                    borderRadius: 12,
                                                    boxShadow: '0 18px 40px rgba(0, 0, 0, 0.35)',
                                                    zIndex: 10 + index,
                                                    transform: `rotate(${index === 0 ? -3 : index === 1 ? 2 : -1}deg)`,
                                                }}
                                            />
                                        ))}
                                        {selectedPreviewUrls.length > 3 && (
                                            <div style={{ position: 'absolute', right: 12, top: 12, background: 'rgba(0,0,0,0.5)', color: 'white', padding: '6px 10px', borderRadius: 999, fontSize: 12, zIndex: 50 }}>
                                                +{selectedPreviewUrls.length - 3}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <PreviewImage src={selectedPreviewUrls[0]} alt="Preview" />
                                )}
                            </ImagePreview>
                        ) : formData.image ? (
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

                    <FormGroup>
                        <VoiceReflection
                            onVoiceNoteChange={onVoiceNoteChange}
                            initialBlob={initialVoiceBlob}
                        />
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
