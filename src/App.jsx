import { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { Calendar, Plus, FileText, Trash2, Grid, List, Zap, TrendingUp, TrendingDown, Save, Upload, X, ZoomIn } from 'lucide-react';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  padding: 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
`;

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;
  gap: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 50%, #0066ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  letter-spacing: -0.5px;
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 2rem;
    text-align: center;
  }
`;

const ControlsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
    gap: 15px;
  }
`;

const ViewToggle = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  padding: 6px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  width: auto;
`;

const ToggleButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  border: none;
  border-radius: 12px;
  background: ${props => props.active ? 'linear-gradient(135deg, #0066ff 0%, #0099ff 100%)' : 'transparent'};
  color: ${props => props.active ? 'white' : '#94a3b8'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  white-space: nowrap;

  &:hover {
    background: ${props => props.active ? 'linear-gradient(135deg, #0055ee 0%, #0088ee 100%)' : 'rgba(255, 255, 255, 0.05)'};
    transform: translateY(-1px);
  }
`;

const AddJournalButton = styled.button`
  padding: 14px 24px;
  border: none;
  border-radius: 16px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #0066ff 0%, #0099ff 100%);
  color: white;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  white-space: nowrap;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(0, 102, 255, 0.3);
  }

  @media (max-width: 768px) {
    padding: 12px 20px;
    font-size: 0.95rem;
  }
`;

const DialogOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
`;

const Dialog = styled.div`
  background: rgba(26, 26, 46, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 30px;
  width: 100%;
  max-width: 500px;
  backdrop-filter: blur(20px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
`;

const DialogTitle = styled.h2`
  color: #e2e8f0;
  margin: 0 0 25px 0;
  font-size: 1.8rem;
  font-weight: 700;
  text-align: center;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  color: #cbd5e1;
  margin-bottom: 8px;
  font-weight: 600;
  font-size: 0.95rem;
`;

const StatusToggle = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 20px;
`;

const StatusButton = styled.button`
  padding: 16px;
  border: 2px solid ${props => props.active ? 'transparent' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 12px;
  background: ${props => props.active ? 
    (props.variant === 'win' ? 
      'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 
      props.variant === 'loss' ?
      'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' :
      'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)') : 
    'rgba(255, 255, 255, 0.05)'};
  color: ${props => props.active ? 'white' : '#94a3b8'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    border-color: ${props => props.active ? 'transparent' : 'rgba(255, 255, 255, 0.2)'};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: #e2e8f0;
  font-size: 1rem;
  resize: vertical;
  min-height: 100px;
  transition: all 0.3s ease;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #0066ff;
    background: rgba(255, 255, 255, 0.08);
  }

  &::placeholder {
    color: #64748b;
  }
`;

const ImagePreview = styled.div`
  width: 100%;
  max-height: 300px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px dashed rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  margin-bottom: 15px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.08);
  }
`;

const PreviewImage = styled.img`
  width: 100%;
  height: auto;
  max-height: 300px;
  object-fit: contain;
`;

const FileInput = styled.input`
  display: none;
`;

const UploadButton = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  margin-bottom: 15px;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-1px);
  }
`;

const DialogActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 25px;
`;

const Button = styled.button`
  padding: 16px;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &.primary {
    background: linear-gradient(135deg, #0066ff 0%, #0099ff 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 102, 255, 0.3);
    }
  }

  &.secondary {
    background: rgba(255, 255, 255, 0.05);
    color: #94a3b8;
    border: 1px solid rgba(255, 255, 255, 0.1);
    
    &:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-2px);
    }
  }
`;

const Table = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  overflow: visible;
  position: relative;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 120px 1fr 100px;
  align-items: center;
  padding: 24px 30px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  position: relative;
  transition: all 0.3s ease;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: rgba(255, 255, 255, 0.03);
  }
`;

const DateCell = styled.div`
  font-weight: 700;
  color: #e2e8f0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
`;

const BubblesContainer = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  min-height: 44px;
  position: relative;
`;

const BubbleWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const Bubble = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
  
  background: ${props => {
    switch (props.status) {
      case 'win': return 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      case 'loss': return 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
      default: return 'rgba(255, 255, 255, 0.08)';
    }
  }};
  
  color: ${props => props.status ? 'white' : '#64748b'};
  box-shadow: ${props => props.status ? '0 4px 15px rgba(0, 0, 0, 0.2)' : 'none'};
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
  }
  
  &:hover {
    transform: scale(1.2);
    border-color: ${props => props.status ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)'};
    box-shadow: ${props => props.status ? 
      '0 8px 25px rgba(0, 0, 0, 0.3)' : 
      '0 4px 15px rgba(255, 255, 255, 0.1)'};
    
    &::before {
      left: 100%;
    }
  }
`;

const PostsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-bottom: 40px;
`;

const PostCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background: ${props => 
      props.status === 'win' 
        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' 
        : props.status === 'loss'
        ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
        : 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)'};
  }

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(255, 255, 255, 0.2);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }
`;

const PostHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${props => 
    props.status === 'win' 
      ? 'rgba(16, 185, 129, 0.1)' 
      : props.status === 'loss'
      ? 'rgba(239, 68, 68, 0.1)'
      : 'rgba(99, 102, 241, 0.1)'};
  border: 1px solid ${props => 
    props.status === 'win' 
      ? 'rgba(16, 185, 129, 0.3)' 
      : props.status === 'loss'
      ? 'rgba(239, 68, 68, 0.3)'
      : 'rgba(99, 102, 241, 0.3)'};
  border-radius: 12px;
  
  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props => 
      props.status === 'win' 
        ? '#10b981' 
        : props.status === 'loss'
        ? '#ef4444'
        : '#6366f1'};
    animation: pulse 2s infinite;
  }
  
  .status-text {
    color: ${props => 
      props.status === 'win' 
        ? '#10b981' 
        : props.status === 'loss'
        ? '#ef4444'
        : '#6366f1'};
    font-weight: 600;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

const PostContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ImageSection = styled.div`
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
  }
`;

const ImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.7) 0%,
    transparent 30%,
    transparent 70%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  align-items: flex-start;
  justify-content: center;
  opacity: 0;
  transition: all 0.3s ease;
  pointer-events: none;
  
  ${ImageSection}:hover & {
    opacity: 1;
  }
  
  .zoom-hint {
    background: rgba(255, 255, 255, 0.9);
    color: #1a1a2e;
    padding: 10px 16px;
    border-radius: 25px;
    margin-top: 15px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 0.85rem;
    backdrop-filter: blur(10px);
    transform: translateY(-10px);
    transition: all 0.3s ease;
    pointer-events: none;
  }
  
  ${ImageSection}:hover & .zoom-hint {
    transform: translateY(0);
  }
`;

const NotesSection = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  overflow: hidden;
  ${props => !props.hasImage && `
    margin-top: 0;
  `}
`;

const NotesHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #e2e8f0;
  font-weight: 600;
  font-size: 0.95rem;
`;

const NotesContent = styled.div`
  padding: 20px;
  color: #cbd5e1;
  font-size: 1rem;
  line-height: 1.7;
  background: rgba(255, 255, 255, 0.02);
`;

const PostImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 16px;
  display: block;
  transition: all 0.3s ease;
  pointer-events: none;
`;

const PostDeleteButton = styled.button`
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
  padding: 8px 16px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  font-size: 0.85rem;
  
  &:hover {
    background: rgba(239, 68, 68, 0.2);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
  }
`;

// Updated Tooltip Container for bottom positioning
const TooltipContainer = styled.div.attrs(props => ({
  style: {
    left: `${props.x}px`,
    top: `${props.y}px`,
  }
}))`
  position: fixed;
  z-index: 1000;
  pointer-events: ${props => props.visible ? 'auto' : 'none'};
  transform: translate(-50%, 0);
  margin-top: 15px;
  transition: all 0.2s ease;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4));
`;

// Updated Tooltip for bottom positioning with arrow at top
const Tooltip = styled.div`
  background: rgba(26, 26, 46, 0.98);
  border: 1px solid ${props => 
    props.status === 'win' 
      ? 'rgba(16, 185, 129, 0.4)' 
      : props.status === 'loss'
      ? 'rgba(239, 68, 68, 0.4)'
      : 'rgba(99, 102, 241, 0.4)'};
  border-radius: 20px;
  padding: 20px;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.5),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(30px);
  width: 380px;
  min-height: 200px;
  opacity: ${props => props.visible ? 1 : 0};
  transform: ${props => props.visible ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(-10px)'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => 
      props.status === 'win' 
        ? 'linear-gradient(90deg, #10b981, #059669)' 
        : props.status === 'loss'
        ? 'linear-gradient(90deg, #ef4444, #dc2626)'
        : 'linear-gradient(90deg, #6366f1, #4f46e5)'};
  }
  
  // Arrow at the top pointing upward
  &::after {
    content: '';
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    border: 12px solid transparent;
    border-bottom-color: ${props => 
      props.status === 'win' 
        ? 'rgba(16, 185, 129, 0.4)' 
        : props.status === 'loss'
        ? 'rgba(239, 68, 68, 0.4)'
        : 'rgba(99, 102, 241, 0.4)'};
    filter: drop-shadow(0 -5px 15px rgba(0, 0, 0, 0.3));
  }
`;

const TooltipImageContainer = styled.div`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);

  &:hover {
    transform: scale(1.02);
    
    .tooltip-image-overlay {
      opacity: 1;
    }
    
    .tooltip-image-hint {
      transform: translateY(0);
    }
  }
`;

const TooltipImage = styled.img`
  width: 100%;
  height: auto;
  max-height: 200px;
  object-fit: cover;
  display: block;
`;

const TooltipImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.8) 0%,
    transparent 30%,
    transparent 70%,
    rgba(0, 0, 0, 0.8) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.3s ease;
  pointer-events: none;
`;

const TooltipImageHint = styled.div`
  background: rgba(255, 255, 255, 0.95);
  color: #1a1a2e;
  padding: 8px 16px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  font-size: 0.8rem;
  backdrop-filter: blur(10px);
  transform: translateY(-10px);
  transition: all 0.3s ease;
  pointer-events: none;
`;

const TradeNotes = styled.div`
  color: #e2e8f0;
  font-size: 0.9rem;
  line-height: 1.5;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 12px;
`;

const NotesIcon = styled.div`
  background: ${props => 
    props.status === 'win' 
      ? 'rgba(16, 185, 129, 0.1)' 
      : props.status === 'loss'
      ? 'rgba(239, 68, 68, 0.1)'
      : 'rgba(99, 102, 241, 0.1)'};
  border: 1px solid ${props => 
    props.status === 'win' 
      ? 'rgba(16, 185, 129, 0.3)' 
      : props.status === 'loss'
      ? 'rgba(239, 68, 68, 0.3)'
      : 'rgba(99, 102, 241, 0.3)'};
  border-radius: 8px;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const TooltipDeleteButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
  }
`;

const TooltipStatusBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: ${props => 
    props.status === 'win' 
      ? 'rgba(16, 185, 129, 0.1)' 
      : props.status === 'loss'
      ? 'rgba(239, 68, 68, 0.1)'
      : 'rgba(99, 102, 241, 0.1)'};
  border: 1px solid ${props => 
    props.status === 'win' 
      ? 'rgba(16, 185, 129, 0.3)' 
      : props.status === 'loss'
      ? 'rgba(239, 68, 68, 0.3)'
      : 'rgba(99, 102, 241, 0.3)'};
  border-radius: 10px;
  color: ${props => 
    props.status === 'win' 
      ? '#10b981' 
      : props.status === 'loss'
      ? '#ef4444'
      : '#6366f1'};
  font-weight: 600;
  font-size: 0.8rem;
  margin-bottom: 12px;
  width: fit-content;
`;

const StatusDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${props => 
    props.status === 'win' 
      ? '#10b981' 
      : props.status === 'loss'
      ? '#ef4444'
      : '#6366f1'};
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

const FullScreenOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 40px;
`;

const FullScreenImage = styled.img`
  max-width: 90%;
  max-height: 90%;
  border-radius: 16px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  object-fit: contain;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 30px;
  right: 30px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.1);
  }
`;

const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('TradingJournalDB', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('images')) {
        db.createObjectStore('images', { keyPath: 'id' });
      }
    };
  });
};

const saveImageToDB = async (id, file) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['images'], 'readwrite');
    const store = transaction.objectStore('images');
    const request = store.put({ id, file, timestamp: Date.now() });
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
};

const getImageFromDB = async (id) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['images'], 'readonly');
    const store = transaction.objectStore('images');
    const request = store.get(id);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      if (request.result) {
        resolve(request.result.file);
      } else {
        resolve(null);
      }
    };
  });
};

const deleteImageFromDB = async (id) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['images'], 'readwrite');
    const store = transaction.objectStore('images');
    const request = store.delete(id);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
};

function App() {
  const [trades, setTrades] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedTrades = localStorage.getItem('tradingJournal');
        if (savedTrades) {
          return JSON.parse(savedTrades);
        }
      } catch (error) {
        console.error('Error loading trades from localStorage:', error);
        localStorage.removeItem('tradingJournal');
      }
    }
    return [];
  });
  
  const [hoveredTrade, setHoveredTrade] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [viewMode, setViewMode] = useState('table');
  const [showDialog, setShowDialog] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState(null);
  const [formData, setFormData] = useState({
    status: 'none',
    image: '',
    notes: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUrls, setImageUrls] = useState({});
  const tooltipRef = useRef(null);
  const hoverTimeoutRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const loadImages = async () => {
      const urls = {};
      for (const trade of trades) {
        if (trade.imageId) {
          try {
            const file = await getImageFromDB(trade.imageId);
            if (file) {
              const url = URL.createObjectURL(file);
              urls[trade.imageId] = url;
            }
          } catch (error) {
            console.error('Error loading image from DB:', error);
          }
        }
      }
      setImageUrls(urls);
    };

    loadImages();
  }, [trades]);

  useEffect(() => {
    try {
      localStorage.setItem('tradingJournal', JSON.stringify(trades));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      alert('Storage limit reached. Please delete some old entries.');
    }
  }, [trades]);

  useEffect(() => {
    return () => {
      Object.values(imageUrls).forEach(url => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [imageUrls]);

  const openDialog = () => {
    setFormData({
      status: 'none',
      image: '',
      notes: ''
    });
    setSelectedFile(null);
    setShowDialog(true);
  };

  const closeDialog = () => {
    setShowDialog(false);
    if (formData.image && formData.image.startsWith('blob:')) {
      URL.revokeObjectURL(formData.image);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    const today = new Date().toISOString().split('T')[0];
    
    if (formData.status !== 'none') {
      const todayTrades = trades.filter(trade => trade.date === today && trade.status !== 'none');
      if (todayTrades.length >= 10) {
        alert('Daily limit of 10 trades reached!');
        return;
      }
    }

    if (formData.status === 'none' && !selectedFile && !formData.notes.trim()) {
      alert('Please add an image or notes for "No Trade" entries.');
      return;
    }

    const tradeId = Math.random().toString(36).substr(2, 9);
    
    let imageId = null;
    if (selectedFile) {
      imageId = `img_${tradeId}`;
      try {
        await saveImageToDB(imageId, selectedFile);
      } catch (error) {
        console.error('Error saving image to DB:', error);
        alert('Error saving image. Please try again.');
        return;
      }
    }

    const newTrade = {
      id: tradeId,
      date: today,
      status: formData.status,
      imageId: imageId,
      notes: formData.notes,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now()
    };
    
    setTrades(prevTrades => [...prevTrades, newTrade]);
    
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setImageUrls(prev => ({ ...prev, [imageId]: url }));
    }
    
    closeDialog();
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      const objectURL = URL.createObjectURL(file);
      handleInputChange('image', objectURL);
    }
  };

  const deleteTrade = async (tradeId) => {
    const tradeToDelete = trades.find(trade => trade.id === tradeId);
    
    if (tradeToDelete && tradeToDelete.imageId) {
      try {
        await deleteImageFromDB(tradeToDelete.imageId);
        if (imageUrls[tradeToDelete.imageId]) {
          URL.revokeObjectURL(imageUrls[tradeToDelete.imageId]);
        }
        setImageUrls(prev => {
          const newUrls = { ...prev };
          delete newUrls[tradeToDelete.imageId];
          return newUrls;
        });
      } catch (error) {
        console.error('Error deleting image from DB:', error);
      }
    }
    
    setTrades(prevTrades => prevTrades.filter(trade => trade.id !== tradeId));
    setHoveredTrade(null);
  };

  const handleBubbleHover = (trade, event) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    
    const bubbleRect = event.currentTarget.getBoundingClientRect();
    let x = bubbleRect.left + (bubbleRect.width / 2);
    const y = bubbleRect.bottom; // Position below the bubble
    
    const tooltipWidth = 380;
    const margin = 20;
    
    // Prevent tooltip from going off-screen horizontally
    if (x - tooltipWidth / 2 < margin) {
      x = tooltipWidth / 2 + margin;
    } else if (x + tooltipWidth / 2 > window.innerWidth - margin) {
      x = window.innerWidth - tooltipWidth / 2 - margin;
    }
    
    // Prevent tooltip from going off-screen vertically (bottom)
    const tooltipHeight = 250; // Approximate height
    if (y + tooltipHeight > window.innerHeight - margin) {
      // If it would go off the bottom, position above instead
      setTooltipPosition({ x, y: bubbleRect.top - 10 });
    } else {
      setTooltipPosition({ x, y });
    }
    
    setHoveredTrade(trade);
  };

  const handleBubbleLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredTrade(null);
    }, 150);
  };

  const handleTooltipEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handleTooltipLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredTrade(null);
    }, 150);
  };

  const handleImageClick = (imageUrl) => {
    setFullScreenImage(imageUrl);
  };

  const getRecentDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const getTradesForDate = (date) => {
    return trades
      .filter(trade => trade.date === date && trade.status !== 'none')
      .sort((a, b) => b.createdAt - a.createdAt);
  };

  const getJournalTradesForDate = (date) => {
    return trades
      .filter(trade => trade.date === date)
      .filter(trade => trade.imageId || trade.notes)
      .sort((a, b) => b.createdAt - a.createdAt);
  };

  const formatDateHeader = (date) => {
    const today = new Date().toISOString().split('T')[0];
    if (date === today) {
      return 'Today';
    }
    
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const recentDates = getRecentDates();
  const journalTradesByDate = recentDates.map(date => ({
    date,
    trades: getJournalTradesForDate(date)
  })).filter(day => day.trades.length > 0);

  return (
    <AppContainer>
      <Container>
        <HeaderRow>
          <Title>
            Trading Journal
          </Title>
          
          <ControlsContainer>
            <ViewToggle>
              <ToggleButton 
                active={viewMode === 'table'} 
                onClick={() => setViewMode('table')}
              >
                <Grid size={20} />
                Dashboard
              </ToggleButton>
              <ToggleButton 
                active={viewMode === 'post'} 
                onClick={() => setViewMode('post')}
              >
                <List size={20} />
                Journal
              </ToggleButton>
            </ViewToggle>
            
            <AddJournalButton onClick={openDialog}>
              <Plus size={22} />
              Add Journal Entry
            </AddJournalButton>
          </ControlsContainer>
        </HeaderRow>

        {viewMode === 'table' ? (
          <Table>
            {recentDates.map((date) => {
              const dateObj = new Date(date);
              const day = dateObj.getDate();
              const month = dateObj.toLocaleString('default', { month: 'short' });
              const isToday = date === new Date().toISOString().split('T')[0];
              
              const dateTrades = getTradesForDate(date);
              const emptySlots = 10 - dateTrades.length;

              return (
                <TableRow key={date}>
                  <DateCell>
                    {isToday && <Zap size={18} color="#00d4ff" />}
                    {!isToday && <Calendar size={18} />}
                    {day} {month}
                  </DateCell>
                  
                  <BubblesContainer>
                    {dateTrades.map((trade) => (
                      <BubbleWrapper 
                        key={trade.id}
                        onMouseEnter={(e) => handleBubbleHover(trade, e)}
                        onMouseLeave={handleBubbleLeave}
                      >
                        <Bubble status={trade.status}>
                          {trade.status === 'win' ? 'W' : 'L'}
                        </Bubble>
                      </BubbleWrapper>
                    ))}
                    {Array.from({ length: emptySlots }).map((_, index) => (
                      <Bubble key={`empty-${index}`} />
                    ))}
                  </BubblesContainer>
                  
                  <div style={{ 
                    textAlign: 'right', 
                    fontSize: '1rem', 
                    color: '#94a3b8',
                    fontWeight: '600' 
                  }}>
                    {dateTrades.length}/10
                  </div>
                </TableRow>
              );
            })}
          </Table>
        ) : (
          <PostsContainer>
            {journalTradesByDate.map((day) => (
              <div key={day.date}>
                <h3 style={{ 
                  color: '#e2e8f0', 
                  marginBottom: '20px', 
                  paddingLeft: '15px',
                  borderLeft: '4px solid #0066ff',
                  fontSize: '1.3rem',
                  fontWeight: '700'
                }}>
                  {formatDateHeader(day.date)}
                </h3>
                {day.trades.map((trade) => (
                  <PostCard key={trade.id} status={trade.status}>
                    <PostHeader>
                      <StatusIndicator status={trade.status}>
                        <div className="status-dot" />
                        <span className="status-text">
                          {trade.status === 'win' 
                            ? 'Profitable Trade' 
                            : trade.status === 'loss'
                            ? 'Learning Experience'
                            : 'No Trade'}
                        </span>
                      </StatusIndicator>
                      <PostDeleteButton onClick={() => deleteTrade(trade.id)}>
                        <Trash2 size={16} />
                        Delete
                      </PostDeleteButton>
                    </PostHeader>

                    <PostContent>
                      {trade.imageId && imageUrls[trade.imageId] && (
                        <ImageSection onClick={() => handleImageClick(imageUrls[trade.imageId])}>
                          <PostImage 
                            src={imageUrls[trade.imageId]} 
                            alt="Trade chart" 
                            onError={(e) => {
                              console.error('Error loading image:', trade.imageId);
                              e.target.style.display = 'none';
                            }}
                          />
                          <ImageOverlay>
                            <div className="zoom-hint">
                              <ZoomIn size={20} />
                              Click to view full screen
                            </div>
                          </ImageOverlay>
                        </ImageSection>
                      )}

                      {trade.notes && (
                        <NotesSection hasImage={!!trade.imageId}>
                          <NotesHeader>
                            <FileText size={18} />
                            <span>Trade Notes</span>
                          </NotesHeader>
                          <NotesContent>
                            {trade.notes}
                          </NotesContent>
                        </NotesSection>
                      )}
                    </PostContent>
                  </PostCard>
                ))}
              </div>
            ))}
            {journalTradesByDate.length === 0 && (
              <div style={{ 
                textAlign: 'center', 
                padding: '80px 20px', 
                color: '#94a3b8',
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)'
              }}>
                <Zap size={64} style={{ marginBottom: '20px', opacity: 0.5 }} />
                <h3 style={{ color: '#e2e8f0', marginBottom: '10px', fontSize: '1.5rem' }}>No Journal Entries</h3>
                <p style={{ fontSize: '1.1rem' }}>Add your first journal entry to get started!</p>
              </div>
            )}
          </PostsContainer>
        )}

        {showDialog && (
          <DialogOverlay onClick={closeDialog}>
            <Dialog onClick={(e) => e.stopPropagation()}>
              <DialogTitle>Add Journal Entry</DialogTitle>
              <form onSubmit={handleFormSubmit}>
                <StatusToggle>
                  <StatusButton
                    type="button"
                    variant="win"
                    active={formData.status === 'win'}
                    onClick={() => handleInputChange('status', 'win')}
                  >
                    <TrendingUp size={18} />
                    Win
                  </StatusButton>
                  <StatusButton
                    type="button"
                    variant="loss"
                    active={formData.status === 'loss'}
                    onClick={() => handleInputChange('status', 'loss')}
                  >
                    <TrendingDown size={18} />
                    Loss
                  </StatusButton>
                  <StatusButton
                    type="button"
                    variant="none"
                    active={formData.status === 'none'}
                    onClick={() => handleInputChange('status', 'none')}
                  >
                    <Calendar size={18} />
                    No Trade
                  </StatusButton>
                </StatusToggle>

                <FormGroup>
                  <Label>Upload Image (Optional)</Label>
                  <UploadButton htmlFor="image-upload">
                    <Upload size={18} />
                    Choose Image
                  </UploadButton>
                  <FileInput
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                  />
                </FormGroup>

                {formData.image && (
                  <ImagePreview onClick={() => {
                    handleInputChange('image', '');
                    setSelectedFile(null);
                    if (formData.image.startsWith('blob:')) {
                      URL.revokeObjectURL(formData.image);
                    }
                  }}>
                    <PreviewImage src={formData.image} alt="Preview" />
                  </ImagePreview>
                )}

                <FormGroup>
                  <Label>Notes (Optional)</Label>
                  <TextArea
                    placeholder="Add your trade notes..."
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                  />
                </FormGroup>

                <DialogActions>
                  <Button type="button" className="secondary" onClick={closeDialog}>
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
        )}

        {viewMode === 'table' && hoveredTrade && (
          <TooltipContainer 
            visible={!!hoveredTrade}
            x={tooltipPosition.x}
            y={tooltipPosition.y}
            onMouseEnter={handleTooltipEnter}
            onMouseLeave={handleTooltipLeave}
          >
            <Tooltip 
              ref={tooltipRef}
              status={hoveredTrade?.status}
              visible={!!hoveredTrade}
            >
              {hoveredTrade && (
                <>
                  <TooltipDeleteButton onClick={() => deleteTrade(hoveredTrade.id)}>
                    <Trash2 size={16} />
                  </TooltipDeleteButton>
                  
                  <TooltipStatusBadge status={hoveredTrade.status}>
                    <StatusDot status={hoveredTrade.status} />
                    {hoveredTrade.status === 'win' 
                      ? 'Profitable Trade' 
                      : hoveredTrade.status === 'loss'
                      ? 'Learning Experience'
                      : 'Market Analysis'}
                    <span style={{ marginLeft: '4px', opacity: 0.7 }}>
                      • {hoveredTrade.timestamp}
                    </span>
                  </TooltipStatusBadge>
                  
                  {hoveredTrade.imageId && imageUrls[hoveredTrade.imageId] && (
                    <TooltipImageContainer 
                      onClick={() => handleImageClick(imageUrls[hoveredTrade.imageId])}
                    >
                      <TooltipImage 
                        src={imageUrls[hoveredTrade.imageId]} 
                        alt="Trade chart" 
                        onError={(e) => {
                          console.error('Error loading image in tooltip:', hoveredTrade.imageId);
                          e.target.style.display = 'none';
                        }}
                      />
                      <TooltipImageOverlay className="tooltip-image-overlay">
                        <TooltipImageHint className="tooltip-image-hint">
                          <ZoomIn size={16} />
                          Click to expand
                        </TooltipImageHint>
                      </TooltipImageOverlay>
                    </TooltipImageContainer>
                  )}
                  
                  {hoveredTrade.notes && (
                    <TradeNotes>
                      <NotesIcon status={hoveredTrade.status}>
                        <FileText size={14} />
                      </NotesIcon>
                      <span>{hoveredTrade.notes}</span>
                    </TradeNotes>
                  )}
                  
                  {!hoveredTrade.notes && !hoveredTrade.imageId && (
                    <div style={{ 
                      textAlign: 'center', 
                      color: '#94a3b8', 
                      padding: '40px 20px',
                      fontStyle: 'italic',
                      fontSize: '0.9rem'
                    }}>
                      No additional notes or images for this trade
                    </div>
                  )}
                </>
              )}
            </Tooltip>
          </TooltipContainer>
        )}

        {fullScreenImage && (
          <FullScreenOverlay onClick={() => setFullScreenImage(null)}>
            <FullScreenImage 
              src={fullScreenImage} 
              alt="Full screen trade chart"
              onClick={(e) => e.stopPropagation()}
            />
            <CloseButton onClick={() => setFullScreenImage(null)}>
              <X size={24} />
            </CloseButton>
          </FullScreenOverlay>
        )}
      </Container>
    </AppContainer>
  );
}

export default App;