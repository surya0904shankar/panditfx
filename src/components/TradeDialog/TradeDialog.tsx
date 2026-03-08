import React, { useRef } from 'react';
import { Save, Upload, TrendingUp, TrendingDown, Calendar as CalendarIcon } from 'lucide-react';
import {
    DialogOverlay,
    Dialog,
    DialogTitle,
    FormGroup,
    Label,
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
}

const TradeDialog: React.FC<TradeDialogProps> = ({
    formData,
    handleInputChange,
    handleImageUpload,
    handleFormSubmit,
    closeDialog,
    setSelectedFile,
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <DialogOverlay onClick={closeDialog}>
            <Dialog onClick={(e) => e.stopPropagation()}>
                <DialogTitle>Add Journal Entry</DialogTitle>
                <form onSubmit={handleFormSubmit}>
                    <FormGroup>
                        <Label>Trade Status</Label>
                        <StatusToggle>
                            <StatusButton
                                type="button"
                                active={formData.status === 'win'}
                                onClick={() => handleInputChange('status', 'win')}
                            >
                                <TrendingUp size={20} color="#22C55E" />
                                Win
                            </StatusButton>
                            <StatusButton
                                type="button"
                                active={formData.status === 'loss'}
                                onClick={() => handleInputChange('status', 'loss')}
                            >
                                <TrendingDown size={20} color="#EF4444" />
                                Loss
                            </StatusButton>
                            <StatusButton
                                type="button"
                                active={formData.status === 'none'}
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
                        <TextArea
                            placeholder="How did you feel? What was the setup?..."
                            value={formData.notes}
                            onChange={(e) => handleInputChange('notes', e.target.value)}
                        />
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
                            Save Entry
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </DialogOverlay>
    );
};

export default TradeDialog;
