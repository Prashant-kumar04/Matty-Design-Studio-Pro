import React, { useState, useRef, useEffect } from 'react';
import { 
  Square, Circle as CircleIcon, Type, Download, Trash2, Undo, Redo, 
  Image as ImageIcon, Sparkles, Grid, Copy, Star, Palette, Layers, 
  ZoomIn, ZoomOut, MousePointer2, Wand2, Eye, 
  Filter, Save, Plus, X, LogOut, Mail, Lock, User,
  Instagram, Youtube, Linkedin, Facebook, Music, Camera, Heart,
  Briefcase, Calendar, ShoppingBag, GraduationCap, FileImage,
  Triangle, Pentagon, Hexagon, Minus, ArrowRight, Slash,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  BringToFront, SendToBack, Group, Ungroup, Move, Maximize2,
  Settings, Box, Code, Zap, Bot, Loader2
} from 'lucide-react';
import DiagramRefinerModal from './components/DiagramRefinerModal.jsx';

const modernTemplates = [
  {
    id: 'instagram-post',
    name: 'Instagram Post',
    category: 'Social Media',
    icon: Instagram,
    color: 'from-purple-500 to-pink-500',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 1080, height: 1080, gradient: { start: '#667eea', end: '#764ba2' } },
      { type: 'rect', x: 90, y: 90, width: 900, height: 220, fill: '#ffffff', borderRadius: 24, opacity: 0.95 },
      { type: 'text', x: 140, y: 180, text: 'YOUR BRAND', fontSize: 72, fill: '#1a202c', fontWeight: 'bold' }
    ]
  },
  {
    id: 'youtube-thumbnail',
    name: 'YouTube Thumbnail',
    category: 'Social Media',
    icon: Youtube,
    color: 'from-red-600 to-red-400',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 1200, height: 675, gradient: { start: '#ff0000', end: '#cc0000' } },
      { type: 'rect', x: 60, y: 60, width: 1080, height: 555, fill: '#000000', borderRadius: 32, opacity: 0.7 },
      { type: 'text', x: 120, y: 280, text: 'AMAZING!', fontSize: 110, fill: '#ffff00', fontWeight: 'bold', shadow: 20 }
    ]
  },
  {
    id: 'linkedin-banner',
    name: 'LinkedIn Banner',
    category: 'Social Media',
    icon: Linkedin,
    color: 'from-blue-700 to-blue-500',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 1200, height: 400, gradient: { start: '#0077b5', end: '#00a0dc' } },
      { type: 'text', x: 100, y: 220, text: 'Professional Name', fontSize: 56, fill: '#ffffff', fontWeight: 'bold' }
    ]
  },
  {
    id: 'business-card',
    name: 'Business Card',
    category: 'Professional',
    icon: Briefcase,
    color: 'from-gray-800 to-gray-600',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 1050, height: 600, gradient: { start: '#1a202c', end: '#2d3748' } },
      { type: 'rect', x: 0, y: 0, width: 420, height: 600, fill: '#8b5cf6', opacity: 0.9 },
      { type: 'text', x: 50, y: 280, text: 'JOHN DOE', fontSize: 52, fill: '#ffffff', fontWeight: 'bold' }
    ]
  },
  {
    id: 'tiktok-video',
    name: 'TikTok Cover',
    category: 'Social Media',
    icon: Music,
    color: 'from-cyan-500 to-pink-500',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 800, height: 1200, gradient: { start: '#00f2ea', end: '#ff0050' } },
      { type: 'text', x: 100, y: 650, text: 'TRENDING', fontSize: 90, fill: '#ffffff', fontWeight: 'bold', shadow: 25 }
    ]
  },
  {
    id: 'facebook-cover',
    name: 'Facebook Cover',
    category: 'Social Media',
    icon: Facebook,
    color: 'from-blue-600 to-indigo-600',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 820, height: 312, gradient: { start: '#4267B2', end: '#5b7bc5' } },
      { type: 'text', x: 80, y: 190, text: 'Welcome', fontSize: 64, fill: '#ffffff', fontWeight: 'bold' }
    ]
  },
  {
    id: 'event-poster',
    name: 'Event Poster',
    category: 'Marketing',
    icon: Calendar,
    color: 'from-orange-500 to-pink-600',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 900, height: 1200, gradient: { start: '#f093fb', end: '#f5576c' } },
      { type: 'text', x: 100, y: 650, text: 'MUSIC FEST', fontSize: 102, fill: '#ffffff', fontWeight: 'bold' }
    ]
  },
  {
    id: 'product-promo',
    name: 'Product Promo',
    category: 'Marketing',
    icon: ShoppingBag,
    color: 'from-emerald-500 to-teal-500',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 1200, height: 800, gradient: { start: '#10b981', end: '#14b8a6' } },
      { type: 'text', x: 140, y: 440, text: 'NEW PRODUCT', fontSize: 86, fill: '#ffffff', fontWeight: 'bold' }
    ]
  },
  {
    id: 'podcast-cover',
    name: 'Podcast Cover',
    category: 'Media',
    icon: Music,
    color: 'from-violet-600 to-purple-600',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 1200, height: 1200, gradient: { start: '#7c3aed', end: '#9333ea' } },
      { type: 'text', x: 200, y: 650, text: 'THE PODCAST', fontSize: 120, fill: '#ffffff', fontWeight: 'bold' }
    ]
  },
  {
    id: 'wedding-invite',
    name: 'Wedding Invite',
    category: 'Events',
    icon: Heart,
    color: 'from-rose-400 to-pink-400',
    elements: [
      { type: 'rect', x: 0, y: 0, width: 700, height: 1000, gradient: { start: '#fb7185', end: '#f472b6' } },
      { type: 'rect', x: 80, y: 80, width: 540, height: 840, fill: '#ffffff', borderRadius: 24, opacity: 0.96 },
      { type: 'text', x: 200, y: 550, text: 'JOHN & JANE', fontSize: 58, fill: '#1a202c', fontWeight: 'bold' }
    ]
  },
  {
    id: 'flowchart',
    name: 'Flowchart',
    category: 'Diagram',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
    elements: [
      { type: 'rect', x: 200, y: 100, width: 200, height: 100, fill: '#3b82f6', borderRadius: 12 },
      { type: 'text', x: 240, y: 165, text: 'START', fontSize: 32, fill: '#ffffff', fontWeight: 'bold' },
      { type: 'arrow', x: 300, y: 200, x2: 300, y2: 280, fill: '#3b82f6', strokeWidth: 3 },
      { type: 'rect', x: 200, y: 280, width: 200, height: 100, fill: '#10b981', borderRadius: 12 },
      { type: 'text', x: 230, y: 345, text: 'PROCESS', fontSize: 28, fill: '#ffffff', fontWeight: 'bold' },
      { type: 'arrow', x: 300, y: 380, x2: 300, y2: 460, fill: '#3b82f6', strokeWidth: 3 },
      { type: 'rect', x: 200, y: 460, width: 200, height: 100, fill: '#ef4444', borderRadius: 12 },
      { type: 'text', x: 250, y: 525, text: 'END', fontSize: 32, fill: '#ffffff', fontWeight: 'bold' }
    ]
  },
  {
    id: 'mindmap',
    name: 'Mind Map',
    category: 'Diagram',
    icon: GraduationCap,
    color: 'from-purple-500 to-pink-500',
    elements: [
      { type: 'circle', x: 700, y: 450, radius: 80, fill: '#8b5cf6' },
      { type: 'text', x: 660, y: 460, text: 'IDEA', fontSize: 32, fill: '#ffffff', fontWeight: 'bold' },
      { type: 'line', x: 620, y: 430, x2: 480, y2: 350, fill: '#8b5cf6', strokeWidth: 3 },
      { type: 'circle', x: 400, y: 300, radius: 60, fill: '#3b82f6' },
      { type: 'text', x: 370, y: 310, text: 'A', fontSize: 28, fill: '#ffffff', fontWeight: 'bold' },
      { type: 'line', x: 700, y: 370, x2: 700, y2: 220, fill: '#8b5cf6', strokeWidth: 3 },
      { type: 'circle', x: 700, y: 180, radius: 60, fill: '#10b981' },
      { type: 'text', x: 675, y: 190, text: 'B', fontSize: 28, fill: '#ffffff', fontWeight: 'bold' },
      { type: 'line', x: 780, y: 430, x2: 920, y2: 350, fill: '#8b5cf6', strokeWidth: 3 },
      { type: 'circle', x: 1000, y: 300, radius: 60, fill: '#f59e0b' },
      { type: 'text', x: 970, y: 310, text: 'C', fontSize: 28, fill: '#ffffff', fontWeight: 'bold' }
    ]
  }
];

export default function MattyDesignStudioPro() {
  const [authView, setAuthView] = useState('login');
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authError, setAuthError] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  
  const [designs, setDesigns] = useState([]);
  const [currentDesign, setCurrentDesign] = useState(null);
  const [elements, setElements] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [tool, setTool] = useState('select');
  const [history, setHistory] = useState([[]]);
  const [historyStep, setHistoryStep] = useState(0);
  const [canvasBg, setCanvasBg] = useState('#ffffff');
  const [gradientBg, setGradientBg] = useState(null);
  const [gridEnabled, setGridEnabled] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showImageGen, setShowImageGen] = useState(false);
  const [showAIDiagram, setShowAIDiagram] = useState(false);
  const [imagePrompt, setImagePrompt] = useState('');
  const [diagramPrompt, setDiagramPrompt] = useState('');
  const [diagramLayout, setDiagramLayout] = useState('flow'); // 'flow' | 'grid' | 'mindmap'
  const [diagramSpacing, setDiagramSpacing] = useState(100); // px spacing between nodes
  const [diagramTheme, setDiagramTheme] = useState('vibrant'); // 'vibrant' | 'light' | 'dark'
  const [diagramStraighten, setDiagramStraighten] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showDesignDialog, setShowDesignDialog] = useState(false);
  const [designName, setDesignName] = useState('');
  const [showLayersPanel, setShowLayersPanel] = useState(true);
  const [zoom, setZoom] = useState(1);
  const canvasRef = useRef();
  const fileInputRef = useRef();
  const [draggedElement, setDraggedElement] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [showTemplates, setShowTemplates] = useState(false);
  const [loginAnimating, setLoginAnimating] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('matty_user_pro');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      const savedDesigns = localStorage.getItem(`matty_designs_pro_${userData.id}`);
      if (savedDesigns) {
        setDesigns(JSON.parse(savedDesigns));
      }
    }
  }, []);

  useEffect(() => {
    drawCanvas();
  }, [elements, selectedIds, canvasBg, gradientBg, gridEnabled, zoom]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Delete' && selectedIds.length > 0) deleteElements();
      else if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key === 'y') { e.preventDefault(); redo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key === 'd') { e.preventDefault(); duplicateElements(); }
      else if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); saveCurrentDesign(); }
      else if ((e.ctrlKey || e.metaKey) && e.key === 'a') { e.preventDefault(); selectAll(); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIds, historyStep, elements]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    
    if (!email || !password) {
      setAuthError('Please fill in all fields');
      return;
    }

    setIsAuthLoading(true);
    
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('matty_users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
    setLoginAnimating(true);
    setTimeout(() => {
          setUser(user);
          localStorage.setItem('matty_user_pro', JSON.stringify(user));
          const savedDesigns = localStorage.getItem(`matty_designs_pro_${user.id}`);
          if (savedDesigns) {
            setDesigns(JSON.parse(savedDesigns));
          }
          setIsAuthLoading(false);
          setLoginAnimating(false);
          showNotification(`Welcome back, ${user.name}!`);
        }, 800);
      } else {
        setAuthError('Invalid email or password');
        setIsAuthLoading(false);
      }
    }, 1000);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setAuthError('');
    
    if (!name || !email || !password) {
      setAuthError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters');
      return;
    }

    setIsAuthLoading(true);
    
      setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('matty_users') || '[]');
      
      if (users.find(u => u.email === email)) {
        setAuthError('Email already registered');
        setIsAuthLoading(false);
        return;
      }

      const newUser = {
        id: `user_${Date.now()}`,
        name,
        email,
        password,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=8b5cf6&color=fff&size=128`,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('matty_users', JSON.stringify(users));
      
      setLoginAnimating(true);
      setTimeout(() => {
        setUser(newUser);
        localStorage.setItem('matty_user_pro', JSON.stringify(newUser));
        setIsAuthLoading(false);
        setLoginAnimating(false);
        showNotification(`Welcome to Matty Studio, ${name}!`);
    }, 800);
    }, 1000);
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
        setUser(null);
      localStorage.removeItem('matty_user_pro');
        setElements([]);
        setDesigns([]);
        setCurrentDesign(null);
      setSelectedIds([]);
      showNotification('Logged out successfully');
    }
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 1400, 900);
    
    if (gradientBg) {
      const gradient = ctx.createLinearGradient(0, 0, 1400, 900);
      gradient.addColorStop(0, gradientBg.start);
      gradient.addColorStop(1, gradientBg.end);
      ctx.fillStyle = gradient;
    } else {
      ctx.fillStyle = canvasBg;
    }
    ctx.fillRect(0, 0, 1400, 900);
    ctx.restore();

    if (gridEnabled) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 1400; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 900);
        ctx.stroke();
      }
      for (let i = 0; i < 900; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(1400, i);
        ctx.stroke();
      }
    }

    elements.forEach((element) => {
      ctx.save();
      
      if (element.opacity !== undefined) {
        ctx.globalAlpha = element.opacity;
      }
      
      if (element.rotation) {
        const centerX = element.type === 'circle' ? element.x : element.x + (element.width || 0) / 2;
        const centerY = element.type === 'circle' ? element.y : element.y + (element.height || 0) / 2;
        ctx.translate(centerX, centerY);
        ctx.rotate((element.rotation * Math.PI) / 180);
        ctx.translate(-centerX, -centerY);
      }

      if (element.type === 'rect') {
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = element.shadow;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        }
        
        if (element.gradient) {
          const gradient = ctx.createLinearGradient(
            element.x, element.y, 
            element.x + element.width, element.y + element.height
          );
          gradient.addColorStop(0, element.gradient.start);
          gradient.addColorStop(1, element.gradient.end);
          ctx.fillStyle = gradient;
        } else {
          ctx.fillStyle = element.fill;
        }
        
        if (element.borderRadius) {
          ctx.beginPath();
          ctx.roundRect(element.x, element.y, element.width, element.height, element.borderRadius);
          ctx.fill();
        } else {
          ctx.fillRect(element.x, element.y, element.width, element.height);
        }
        
        if (selectedIds.includes(element.id)) {
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 4]);
          ctx.strokeRect(element.x - 2, element.y - 2, element.width + 4, element.height + 4);
        }
      } else if (element.type === 'circle') {
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = element.shadow;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        }
        
        if (element.gradient) {
          const gradient = ctx.createRadialGradient(
            element.x, element.y, 0,
            element.x, element.y, element.radius
          );
          gradient.addColorStop(0, element.gradient.start);
          gradient.addColorStop(1, element.gradient.end);
          ctx.fillStyle = gradient;
        } else {
          ctx.fillStyle = element.fill;
        }
        
        ctx.beginPath();
        ctx.arc(element.x, element.y, element.radius, 0, 2 * Math.PI);
        ctx.fill();
        
        if (selectedIds.includes(element.id)) {
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 4]);
          ctx.stroke();
        }
      } else if (element.type === 'triangle') {
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = element.shadow;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        }
        
        ctx.fillStyle = element.fill;
        ctx.beginPath();
        ctx.moveTo(element.x + element.width / 2, element.y);
        ctx.lineTo(element.x + element.width, element.y + element.height);
        ctx.lineTo(element.x, element.y + element.height);
        ctx.closePath();
        ctx.fill();
        
        if (selectedIds.includes(element.id)) {
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 4]);
          ctx.stroke();
        }
      } else if (element.type === 'star') {
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = element.shadow;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        }
        
        ctx.fillStyle = element.fill;
        const cx = element.x + element.width / 2;
        const cy = element.y + element.height / 2;
        const outerRadius = Math.min(element.width, element.height) / 2;
        const innerRadius = outerRadius / 2.5;
        
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const radius = i % 2 === 0 ? outerRadius : innerRadius;
          const angle = (i * Math.PI) / 5 - Math.PI / 2;
          const x = cx + radius * Math.cos(angle);
          const y = cy + radius * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        
        if (selectedIds.includes(element.id)) {
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 4]);
          ctx.stroke();
        }
      } else if (element.type === 'pentagon') {
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = element.shadow;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        }
        
        ctx.fillStyle = element.fill;
        const cx = element.x + element.width / 2;
        const cy = element.y + element.height / 2;
        const radius = Math.min(element.width, element.height) / 2;
        
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const x = cx + radius * Math.cos(angle);
          const y = cy + radius * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        
        if (selectedIds.includes(element.id)) {
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 4]);
          ctx.stroke();
        }
      } else if (element.type === 'hexagon') {
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = element.shadow;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        }
        
        ctx.fillStyle = element.fill;
        const cx = element.x + element.width / 2;
        const cy = element.y + element.height / 2;
        const radius = Math.min(element.width, element.height) / 2;
        
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (i * 2 * Math.PI) / 6;
          const x = cx + radius * Math.cos(angle);
          const y = cy + radius * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        
        if (selectedIds.includes(element.id)) {
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 4]);
          ctx.stroke();
        }
      } else if (element.type === 'line') {
        ctx.strokeStyle = element.fill;
        ctx.lineWidth = element.strokeWidth || 3;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(element.x, element.y);
        ctx.lineTo(element.x2, element.y2);
        ctx.stroke();
        
        if (selectedIds.includes(element.id)) {
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 5;
          ctx.setLineDash([8, 4]);
          ctx.stroke();
        }
      } else if (element.type === 'arrow') {
        ctx.strokeStyle = element.fill;
        ctx.fillStyle = element.fill;
        ctx.lineWidth = element.strokeWidth || 3;
        ctx.setLineDash([]);
        
        ctx.beginPath();
        ctx.moveTo(element.x, element.y);
        ctx.lineTo(element.x2, element.y2);
        ctx.stroke();
        
        const angle = Math.atan2(element.y2 - element.y, element.x2 - element.x);
        const arrowLength = 20;
        ctx.beginPath();
        ctx.moveTo(element.x2, element.y2);
        ctx.lineTo(
          element.x2 - arrowLength * Math.cos(angle - Math.PI / 6),
          element.y2 - arrowLength * Math.sin(angle - Math.PI / 6)
        );
        ctx.moveTo(element.x2, element.y2);
        ctx.lineTo(
          element.x2 - arrowLength * Math.cos(angle + Math.PI / 6),
          element.y2 - arrowLength * Math.sin(angle + Math.PI / 6)
        );
        ctx.stroke();
        
        if (selectedIds.includes(element.id)) {
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 5;
          ctx.setLineDash([8, 4]);
          ctx.beginPath();
          ctx.moveTo(element.x, element.y);
          ctx.lineTo(element.x2, element.y2);
          ctx.stroke();
        }
      } else if (element.type === 'text') {
        if (element.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
          ctx.shadowBlur = element.shadow;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;
        }
        
        ctx.fillStyle = element.fill;
        ctx.font = `${element.fontWeight || 'normal'} ${element.fontSize}px ${element.fontFamily || 'Arial'}`;
        ctx.textAlign = element.textAlign || 'left';
        ctx.fillText(element.text, element.x, element.y);
        
        if (selectedIds.includes(element.id)) {
          const textWidth = ctx.measureText(element.text).width;
          ctx.shadowColor = 'transparent';
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 4]);
          ctx.strokeRect(element.x - 5, element.y - element.fontSize - 5, textWidth + 10, element.fontSize + 10);
        }
      } else if (element.type === 'image' && element.img) {
        ctx.drawImage(element.img, element.x, element.y, element.width, element.height);
        if (selectedIds.includes(element.id)) {
          ctx.strokeStyle = '#8b5cf6';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 4]);
          ctx.strokeRect(element.x - 2, element.y - 2, element.width + 4, element.height + 4);
        }
      }
      
      ctx.restore();
    });
  };

  const addToHistory = (newElements) => {
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push([...newElements]);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  };

  const undo = () => {
    if (historyStep > 0) {
      const newStep = historyStep - 1;
      setHistoryStep(newStep);
      setElements([...history[newStep]]);
    }
  };

  const redo = () => {
    if (historyStep < history.length - 1) {
      const newStep = historyStep + 1;
      setHistoryStep(newStep);
      setElements([...history[newStep]]);
    }
  };

  const addElement = (type) => {
    const newElement = {
      id: Date.now(),
      type,
      x: 200,
      y: 200,
      fill: '#3b82f6',
      opacity: 1,
      rotation: 0
    };

    if (type === 'rect') {
      newElement.width = 200;
      newElement.height = 150;
      newElement.borderRadius = 0;
    } else if (type === 'circle') {
      newElement.radius = 75;
      newElement.x = 300;
      newElement.y = 300;
    } else if (type === 'triangle') {
      newElement.width = 150;
      newElement.height = 150;
    } else if (type === 'star') {
      newElement.width = 150;
      newElement.height = 150;
    } else if (type === 'pentagon') {
      newElement.width = 150;
      newElement.height = 150;
    } else if (type === 'hexagon') {
      newElement.width = 150;
      newElement.height = 150;
    } else if (type === 'line') {
      newElement.x2 = 400;
      newElement.y2 = 200;
      newElement.strokeWidth = 3;
    } else if (type === 'arrow') {
      newElement.x2 = 400;
      newElement.y2 = 200;
      newElement.strokeWidth = 3;
    } else if (type === 'text') {
      newElement.text = 'Edit Text';
      newElement.fontSize = 24;
      newElement.fontWeight = 'normal';
      newElement.fontFamily = 'Arial';
      newElement.fill = '#000000';
      newElement.y = 224;
    }

    const updatedElements = [...elements, newElement];
    setElements(updatedElements);
    addToHistory(updatedElements);
    setTool('select');
    setSelectedIds([newElement.id]);
    showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} added!`);
  };

  const updateElement = (id, updates) => {
    const updatedElements = elements.map(el => el.id === id ? { ...el, ...updates } : el);
    setElements(updatedElements);
    addToHistory(updatedElements);
  };

  const deleteElements = () => {
    if (selectedIds.length > 0) {
      const updatedElements = elements.filter(el => !selectedIds.includes(el.id));
      setElements(updatedElements);
      addToHistory(updatedElements);
      setSelectedIds([]);
      showNotification(`${selectedIds.length} element(s) deleted!`);
    }
  };

  const duplicateElements = () => {
    if (selectedIds.length > 0) {
      const newElements = selectedIds.map(id => {
        const element = elements.find(el => el.id === id);
      if (element) {
          return { ...element, id: Date.now() + Math.random(), x: element.x + 20, y: element.y + 20 };
        }
        return null;
      }).filter(Boolean);
      
      const updatedElements = [...elements, ...newElements];
        setElements(updatedElements);
        addToHistory(updatedElements);
      setSelectedIds(newElements.map(el => el.id));
      showNotification(`${newElements.length} element(s) duplicated!`);
    }
  };

  const selectAll = () => {
    setSelectedIds(elements.map(el => el.id));
    showNotification('All elements selected');
  };

  const handleCanvasMouseDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / zoom;
    const y = (e.clientY - rect.top) / zoom;

    if (tool === 'select') {
      let clickedElement = null;
      for (let i = elements.length - 1; i >= 0; i--) {
        const el = elements[i];
        if (el.type === 'rect') {
          if (x >= el.x && x <= el.x + el.width && y >= el.y && y <= el.y + el.height) {
            clickedElement = el;
            break;
          }
        } else if (el.type === 'circle') {
          const distance = Math.sqrt((x - el.x) ** 2 + (y - el.y) ** 2);
          if (distance <= el.radius) {
            clickedElement = el;
            break;
          }
        } else if (el.type === 'triangle' || el.type === 'star' || el.type === 'pentagon' || el.type === 'hexagon') {
          if (x >= el.x && x <= el.x + el.width && y >= el.y && y <= el.y + el.height) {
            clickedElement = el;
            break;
          }
        } else if (el.type === 'text') {
          const ctx = canvasRef.current.getContext('2d');
          ctx.font = `${el.fontSize}px ${el.fontFamily || 'Arial'}`;
          const textWidth = ctx.measureText(el.text).width;
          if (x >= el.x && x <= el.x + textWidth && y >= el.y - el.fontSize && y <= el.y) {
            clickedElement = el;
            break;
          }
        } else if (el.type === 'image') {
          if (x >= el.x && x <= el.x + el.width && y >= el.y && y <= el.y + el.height) {
            clickedElement = el;
            break;
          }
        } else if (el.type === 'line' || el.type === 'arrow') {
          const dist = distanceToLine(x, y, el.x, el.y, el.x2, el.y2);
          if (dist < 10) {
            clickedElement = el;
            break;
          }
        }
      }

      if (clickedElement) {
        if (e.shiftKey) {
          if (selectedIds.includes(clickedElement.id)) {
            setSelectedIds(selectedIds.filter(id => id !== clickedElement.id));
          } else {
            setSelectedIds([...selectedIds, clickedElement.id]);
          }
        } else {
          setSelectedIds([clickedElement.id]);
        }
        setDraggedElement(clickedElement);
        setDragOffset({ x: x - clickedElement.x, y: y - clickedElement.y });
      } else {
        setSelectedIds([]);
      }
    } else if (['rect', 'circle', 'triangle', 'star', 'pentagon', 'hexagon', 'text', 'line', 'arrow'].includes(tool)) {
      addElement(tool);
    }
  };

  const distanceToLine = (px, py, x1, y1, x2, y2) => {
    const A = px - x1;
    const B = py - y1;
    const C = x2 - x1;
    const D = y2 - y1;
    const dot = A * C + B * D;
    const lenSq = C * C + D * D;
    let param = -1;
    if (lenSq !== 0) param = dot / lenSq;
    let xx, yy;
    if (param < 0) { xx = x1; yy = y1; }
    else if (param > 1) { xx = x2; yy = y2; }
    else { xx = x1 + param * C; yy = y1 + param * D; }
    const dx = px - xx;
    const dy = py - yy;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleCanvasMouseMove = (e) => {
    if (draggedElement && tool === 'select' && selectedIds.length > 0) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / zoom;
      const y = (e.clientY - rect.top) / zoom;
      
      const deltaX = x - dragOffset.x - draggedElement.x;
      const deltaY = y - dragOffset.y - draggedElement.y;
      
      selectedIds.forEach(id => {
        const el = elements.find(e => e.id === id);
        if (el) {
          if (el.type === 'line' || el.type === 'arrow') {
            updateElement(id, {
              x: el.x + deltaX,
              y: el.y + deltaY,
              x2: el.x2 + deltaX,
              y2: el.y2 + deltaY
            });
          } else {
            updateElement(id, {
              x: el.x + deltaX,
              y: el.y + deltaY
            });
          }
        }
      });
      
      setDraggedElement({
        ...draggedElement,
        x: x - dragOffset.x,
        y: y - dragOffset.y
      });
    }
  };

  const handleCanvasMouseUp = () => {
    setDraggedElement(null);
  };

  const newDesign = () => {
    if (elements.length > 0) {
      if (!confirm('Start a new design? Current canvas will be cleared.')) return;
    }
    setElements([]);
    setHistory([[]]);
    setHistoryStep(0);
    setSelectedIds([]);
    setCanvasBg('#ffffff');
    setGradientBg(null);
    setCurrentDesign(null);
    showNotification('New canvas ready!');
  };

  const saveCurrentDesign = () => {
    if (elements.length === 0) {
      showNotification('Nothing to save!', 'error');
      return;
    }
    setDesignName(currentDesign?.name || '');
    setShowDesignDialog(true);
  };

  const saveUserDesigns = (userId, designsList) => {
    localStorage.setItem(`matty_designs_pro_${userId}`, JSON.stringify(designsList));
  };

  const confirmSaveDesign = () => {
    const finalName = designName.trim() || (currentDesign ? currentDesign.name : 'Untitled Design');

    if (currentDesign) {
      const updatedDesign = {
        ...currentDesign,
        name: finalName,
        elements: [...elements],
        canvasBg,
        gradientBg,
        timestamp: new Date().toISOString()
      };
      const updatedDesigns = designs.map(d => d.id === currentDesign.id ? updatedDesign : d);
      setDesigns(updatedDesigns);
      saveUserDesigns(user.id, updatedDesigns);
      setCurrentDesign(updatedDesign);
      showNotification('Design updated successfully!');
    } else {
      const newDesign = {
        id: Date.now(),
        name: finalName,
        elements: [...elements],
        canvasBg,
        gradientBg,
        timestamp: new Date().toISOString()
      };
      const updatedDesigns = [...designs, newDesign];
      setDesigns(updatedDesigns);
      saveUserDesigns(user.id, updatedDesigns);
      setCurrentDesign(newDesign);
      showNotification('Design saved successfully!');
    }
    
    setShowDesignDialog(false);
    setDesignName('');
  };

  const loadDesign = (design) => {
    if (elements.length > 0 && currentDesign?.id !== design.id) {
      if (!confirm(`Load "${design.name}"? Current canvas will be replaced.`)) return;
    }
    
    const loadedElements = design.elements.map(el => {
      if (el.type === 'image' && el.img) {
        const img = new Image();
        img.src = el.img.src || el.img;
        return { ...el, img };
      }
      return el;
    });
    
    setElements(loadedElements);
    setCanvasBg(design.canvasBg);
    setGradientBg(design.gradientBg);
    setCurrentDesign(design);
    setHistory([[]]);
    setHistoryStep(0);
    addToHistory(loadedElements);
    setSelectedIds([]);
    showNotification(`Loaded: ${design.name}`);
  };

  const exportCanvas = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `${currentDesign?.name || 'design'}.png`;
    link.href = canvas.toDataURL();
    link.click();
    showNotification('Design exported!');
  };

  const generateImage = async () => {
    if (!imagePrompt.trim()) {
      showNotification('Please enter a prompt', 'error');
      return;
    }

    setIsGenerating(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      let imageDataUrl = '';

      if (apiKey) {
        try {
          // Preferred: Google Image Generation API (Imagen)
          // Endpoint (v1beta) is subject to change; this tries the imagegeneration model
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagegeneration:generate?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: imagePrompt }]}]
            })
          });
          if (!res.ok) {
            const errText = await res.text();
            console.error('Gemini imagegeneration error:', errText);
            throw new Error('Gemini imagegeneration failed');
          }
          const data = await res.json();
          const candidates = data?.candidates || [];
          for (const c of candidates) {
            const parts = c?.content?.parts || [];
            for (const p of parts) {
              if (p.inline_data?.mime_type?.startsWith('image/') && p.inline_data?.data) {
                imageDataUrl = `data:${p.inline_data.mime_type};base64,${p.inline_data.data}`;
                break;
              }
            }
            if (imageDataUrl) break;
          }
        } catch (err) {
          console.error('Gemini image generation request failed:', err);
        }
      } else {
        console.warn('VITE_GEMINI_API_KEY not set; using fallback generator');
      }

      // Fallback to a reliable public generator if Gemini didn’t return an image
      if (!imageDataUrl) {
        const encoded = encodeURIComponent(imagePrompt);
        imageDataUrl = `https://image.pollinations.ai/prompt/${encoded}?width=512&height=512&seed=${Date.now()}&nologo=true`;
      }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const newElement = {
        id: Date.now(),
        type: 'image',
          x: 200,
          y: 200,
        width: 400,
        height: 400,
        img,
        opacity: 1,
        rotation: 0
      };
      const updatedElements = [...elements, newElement];
      setElements(updatedElements);
      addToHistory(updatedElements);
      setIsGenerating(false);
      setShowImageGen(false);
      setImagePrompt('');
      showNotification('AI image generated!');
    };
    img.onerror = () => {
      setIsGenerating(false);
      showNotification('Failed to generate image', 'error');
    };
      img.src = imageDataUrl;
    } catch (e) {
      console.error('AI Image generation error:', e);
      setIsGenerating(false);
      showNotification('Failed to generate image', 'error');
    }
  };

  const generateAIDiagram = async () => {
    if (!diagramPrompt.trim()) {
      showNotification('Please describe your diagram', 'error');
      return;
    }

    if (elements.length === 0) {
      showNotification('Please draw a rough sketch first', 'error');
      return;
    }

    setIsGenerating(true);
    const applyTheme = (els) => {
      const themeColors = {
        vibrant: ['#8b5cf6','#10b981','#f59e0b','#ef4444','#06b6d4'],
        light: ['#e5e7eb','#d1d5db','#f3f4f6','#e5e7eb','#d1d5db'],
        dark: ['#334155','#1f2937','#0f172a','#1e293b','#334155']
      };
      const palette = themeColors[diagramTheme] || themeColors.vibrant;
      let colorIdx = 0;
      return els.map(el => {
        if (el.type === 'rect' || el.type === 'circle') {
          const nextColor = palette[colorIdx % palette.length];
          colorIdx += 1;
          return { ...el, fill: nextColor, shadow: 10 };
        }
        if (el.type === 'text') {
          return { ...el, fontWeight: 'bold', shadow: 5 };
        }
        return el;
      });
    };

    const layoutFallback = (els) => {
      const nodes = els.filter(e => e.type === 'rect' || e.type === 'circle' || e.type === 'text' || e.type === 'image');
      const others = els.filter(e => !(e.type === 'rect' || e.type === 'circle' || e.type === 'text' || e.type === 'image'));

      const spacing = Math.max(60, Math.min(240, diagramSpacing));
      const startX = 120;
      const startY = 120;

      let laid = [];
      if (diagramLayout === 'grid') {
        const cols = Math.max(2, Math.ceil(Math.sqrt(nodes.length)));
        nodes.forEach((el, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const w = el.width || 180;
          const h = el.height || (el.type === 'text' ? 48 : 120);
          laid.push({ ...el, x: startX + col * (w + spacing), y: startY + row * (h + spacing) });
        });
      } else if (diagramLayout === 'mindmap') {
        const cx = 600, cy = 400;
        const radius = Math.max(200, nodes.length * 20);
        nodes.forEach((el, i) => {
          const angle = (i / Math.max(1, nodes.length)) * Math.PI * 2;
          const w = el.width || 180;
          const h = el.height || (el.type === 'text' ? 48 : 120);
          const x = cx + Math.cos(angle) * radius - w/2;
          const y = cy + Math.sin(angle) * radius - h/2;
          laid.push({ ...el, x: Math.round(x), y: Math.round(y) });
        });
      } else { // flow (vertical)
        let y = startY;
        nodes.forEach((el, i) => {
          const w = el.width || 240;
          const h = el.height || (el.type === 'text' ? 56 : 140);
          laid.push({ ...el, x: startX, y });
          y += h + spacing;
        });
      }

      if (diagramStraighten) {
        laid = laid.map(el => ({ ...el, x: Math.round(el.x / 20) * 20, y: Math.round(el.y / 20) * 20 }));
      }
      return applyTheme([...laid, ...others]);
    };

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        const refined = layoutFallback(elements);
        setElements(refined);
        addToHistory(refined);
        setIsGenerating(false);
        setShowAIDiagram(false);
        setDiagramPrompt('');
        showNotification('Diagram refined locally');
        return;
      }

      // Serialize current elements to describe positions succinctly
      const summary = elements.map(el => {
        if (el.type === 'rect') return `rect x=${el.x} y=${el.y} w=${el.width} h=${el.height}`;
        if (el.type === 'circle') return `circle x=${el.x} y=${el.y} r=${el.radius}`;
        if (el.type === 'text') return `text x=${el.x} y=${el.y} size=${el.fontSize || 24}`;
        if (el.type === 'image') return `image x=${el.x} y=${el.y} w=${el.width} h=${el.height}`;
        if (el.type === 'line' || el.type === 'arrow') return `${el.type} x1=${el.x} y1=${el.y} x2=${el.x2} y2=${el.y2}`;
        return el.type;
      }).join('\n');

      const model = 'gemini-1.5-flash';
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            role: 'user',
            parts: [{ text: `You are a diagram layout assistant. Task: ${diagramPrompt}. Desired layout: ${diagramLayout}. Spacing: ${diagramSpacing}px. Theme: ${diagramTheme}. Keep element types unchanged and preserve array order. Return a JSON array of updates (one per element by index) with keys among: x,y,width,height,radius,fontSize,fontWeight,shadow,borderRadius,strokeWidth,color,fill. Elements:\n${summary}` }]
          }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 2048 }
        })
      });
      if (!res.ok) throw new Error('Gemini request failed');
      const data = await res.json();
      let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      // Try to extract JSON from code blocks or inline
      const codeBlockMatch = text.match(/```json\s*([\s\S]*?)```/i) || text.match(/```\s*([\s\S]*?)```/);
      if (codeBlockMatch) text = codeBlockMatch[1];
      const arrayMatch = text.match(/\[([\s\S]*?)\]/);
      if (arrayMatch) text = arrayMatch[0];
      const updates = JSON.parse(text);

      let refined = elements.map((el, idx) => ({ ...el, ...(updates[idx] || {}) }));
      // If Gemini didn’t update much, apply theme/straighten and spacing minimal adjustments
      if (!updates || !Array.isArray(updates) || updates.filter(Boolean).length === 0) {
        refined = layoutFallback(elements);
      } else {
        refined = applyTheme(refined);
        if (diagramStraighten) {
          refined = refined.map(el => ({ ...el, x: Math.round((el.x || 0) / 20) * 20, y: Math.round((el.y || 0) / 20) * 20 }));
        }
      }
      setElements(refined);
      addToHistory(refined);
      setIsGenerating(false);
      setShowAIDiagram(false);
      setDiagramPrompt('');
      showNotification('Diagram refined with AI!');
    } catch (e) {
      console.error('AI diagram refine failed, using local fallback', e);
      const refined = layoutFallback(elements);
      setElements(refined);
      addToHistory(refined);
      setIsGenerating(false);
      setShowAIDiagram(false);
      setDiagramPrompt('');
      showNotification('Diagram refined locally');
    }
  };

  const uploadImage = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const newElement = {
            id: Date.now(),
            type: 'image',
            x: 200,
            y: 200,
            width: img.width > 400 ? 400 : img.width,
            height: img.height > 400 ? 400 : img.height,
            img,
            opacity: 1,
            rotation: 0
          };
          const updatedElements = [...elements, newElement];
          setElements(updatedElements);
          addToHistory(updatedElements);
          showNotification('Image uploaded!');
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const applyFilter = (filterType) => {
    const imageElements = elements.filter(el => selectedIds.includes(el.id) && el.type === 'image');
    if (imageElements.length === 0) {
      showNotification('Please select an image first', 'error');
      return;
    }

    imageElements.forEach(selected => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = selected.width;
    canvas.height = selected.height;
    ctx.drawImage(selected.img, 0, 0, selected.width, selected.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    if (filterType === 'grayscale') {
      for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        data[i] = data[i + 1] = data[i + 2] = avg;
      }
    } else if (filterType === 'sepia') {
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
        data[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
        data[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
      }
    } else if (filterType === 'invert') {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i];
        data[i + 1] = 255 - data[i + 1];
        data[i + 2] = 255 - data[i + 2];
      }
    } else if (filterType === 'brightness') {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] + 50);
        data[i + 1] = Math.min(255, data[i + 1] + 50);
        data[i + 2] = Math.min(255, data[i + 2] + 50);
      }
    } else if (filterType === 'contrast') {
      const factor = 1.5;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, Math.max(0, factor * (data[i] - 128) + 128));
        data[i + 1] = Math.min(255, Math.max(0, factor * (data[i + 1] - 128) + 128));
        data[i + 2] = Math.min(255, Math.max(0, factor * (data[i + 2] - 128) + 128));
      }
      } else if (filterType === 'blur') {
        const tempData = new Uint8ClampedArray(data);
        const width = canvas.width;
        for (let i = 0; i < data.length; i += 4) {
          const x = (i / 4) % width;
          const y = Math.floor((i / 4) / width);
          let r = 0, g = 0, b = 0, count = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx;
              const ny = y + dy;
              if (nx >= 0 && nx < width && ny >= 0 && ny < canvas.height) {
                const ni = (ny * width + nx) * 4;
                r += tempData[ni];
                g += tempData[ni + 1];
                b += tempData[ni + 2];
                count++;
              }
            }
          }
          data[i] = r / count;
          data[i + 1] = g / count;
          data[i + 2] = b / count;
        }
    }

    ctx.putImageData(imageData, 0, 0);
    const newImg = new Image();
    newImg.onload = () => {
        updateElement(selected.id, { img: newImg });
      showNotification(`${filterType} filter applied!`);
    };
    newImg.src = canvas.toDataURL();
    });
  };

  const alignElements = (direction) => {
    if (selectedIds.length < 2) {
      showNotification('Select at least 2 elements', 'error');
      return;
    }

    const selected = elements.filter(el => selectedIds.includes(el.id));
    
    if (direction === 'left') {
      const minX = Math.min(...selected.map(el => el.x));
      selected.forEach(el => updateElement(el.id, { x: minX }));
    } else if (direction === 'center') {
      const centerX = selected.reduce((sum, el) => sum + el.x + (el.width || el.radius || 0) / 2, 0) / selected.length;
      selected.forEach(el => {
        const elWidth = el.width || el.radius * 2 || 0;
        updateElement(el.id, { x: centerX - elWidth / 2 });
      });
    } else if (direction === 'right') {
      const maxX = Math.max(...selected.map(el => el.x + (el.width || el.radius * 2 || 0)));
      selected.forEach(el => {
        const elWidth = el.width || el.radius * 2 || 0;
        updateElement(el.id, { x: maxX - elWidth });
      });
    } else if (direction === 'top') {
      const minY = Math.min(...selected.map(el => el.y));
      selected.forEach(el => updateElement(el.id, { y: minY }));
    } else if (direction === 'middle') {
      const centerY = selected.reduce((sum, el) => sum + el.y + (el.height || el.radius || 0) / 2, 0) / selected.length;
      selected.forEach(el => {
        const elHeight = el.height || el.radius * 2 || 0;
        updateElement(el.id, { y: centerY - elHeight / 2 });
      });
    } else if (direction === 'bottom') {
      const maxY = Math.max(...selected.map(el => el.y + (el.height || el.radius * 2 || 0)));
      selected.forEach(el => {
        const elHeight = el.height || el.radius * 2 || 0;
        updateElement(el.id, { y: maxY - elHeight });
      });
    }
    
    showNotification(`Elements aligned ${direction}!`);
  };

  const bringToFront = () => {
    if (selectedIds.length === 0) return;
    const selected = elements.filter(el => selectedIds.includes(el.id));
    const others = elements.filter(el => !selectedIds.includes(el.id));
    const updatedElements = [...others, ...selected];
    setElements(updatedElements);
    addToHistory(updatedElements);
    showNotification('Brought to front!');
  };

  const sendToBack = () => {
    if (selectedIds.length === 0) return;
    const selected = elements.filter(el => selectedIds.includes(el.id));
    const others = elements.filter(el => !selectedIds.includes(el.id));
    const updatedElements = [...selected, ...others];
    setElements(updatedElements);
    addToHistory(updatedElements);
    showNotification('Sent to back!');
  };

  const applyTemplate = (template) => {
    if (elements.length > 0) {
      if (!confirm('Load this template? Current canvas will be replaced.')) return;
    }
    
    const templateElements = template.elements.map((el, idx) => ({
      ...el,
      id: Date.now() + idx
    }));
    
    setElements(templateElements);
    setHistory([[]]);
    setHistoryStep(0);
    addToHistory(templateElements);
    setShowTemplates(false);
    setCurrentDesign(null);
    showNotification(`${template.name} template loaded!`);
  };

  const selectedElement = selectedIds.length === 1 ? elements.find(el => el.id === selectedIds[0]) : null;

  if (!user) {
    return (
      <div className={`w-full h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-8 transition-all duration-700 ${
        loginAnimating ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
      }`}>
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 max-w-md w-full border-2 border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-16 h-16 text-yellow-400 animate-pulse" />
            </div>
            <h1 className="text-5xl font-black text-white mb-3 tracking-tight">
              Matty Studio Pro
            </h1>
            <p className="text-lg text-purple-200 font-medium">
              Professional Design Tool with AI
            </p>
          </div>

          {authView === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-purple-200 text-sm font-semibold mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition"
                    placeholder="your@email.com"
                    disabled={isAuthLoading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-purple-200 text-sm font-semibold mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition"
                    placeholder="••••••••"
                    disabled={isAuthLoading}
                  />
                </div>
              </div>

              {authError && (
                <div className="bg-red-500/20 border-2 border-red-400 rounded-xl p-3 text-red-100 text-sm font-semibold">
                  {authError}
                </div>
              )}

            <button
                type="submit"
                disabled={isAuthLoading}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg font-bold rounded-xl transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isAuthLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Logging in...</span>
                </>
              ) : (
                  <span>Login</span>
              )}
            </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => { setAuthView('signup'); setAuthError(''); }}
                  className="text-purple-200 hover:text-white font-semibold transition"
                  disabled={isAuthLoading}
                >
                  Don't have an account? <span className="text-yellow-400">Sign up</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="space-y-5">
              <div>
                <label className="block text-purple-200 text-sm font-semibold mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition"
                    placeholder="John Doe"
                    disabled={isAuthLoading}
                  />
              </div>
              </div>

              <div>
                <label className="block text-purple-200 text-sm font-semibold mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition"
                    placeholder="your@email.com"
                    disabled={isAuthLoading}
                  />
            </div>
          </div>

              <div>
                <label className="block text-purple-200 text-sm font-semibold mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border-2 border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition"
                    placeholder="••••••••"
                    disabled={isAuthLoading}
                  />
                </div>
              </div>

              {authError && (
                <div className="bg-red-500/20 border-2 border-red-400 rounded-xl p-3 text-red-100 text-sm font-semibold">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={isAuthLoading}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white text-lg font-bold rounded-xl transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isAuthLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  <span>Create Account</span>
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => { setAuthView('login'); setAuthError(''); }}
                  className="text-purple-200 hover:text-white font-semibold transition"
                  disabled={isAuthLoading}
                >
                  Already have an account? <span className="text-yellow-400">Login</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {notification && (
        <div className={`fixed top-8 right-8 z-50 px-8 py-4 rounded-2xl shadow-2xl backdrop-blur-xl border-2 transform transition-all ${
          notification.type === 'success'
            ? 'bg-green-500/20 border-green-400 text-green-100'
            : 'bg-red-500/20 border-red-400 text-red-100'
        }`}>
          <p className="font-bold text-lg">{notification.message}</p>
        </div>
      )}

      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-purple-950 border-b-4 border-purple-600 shadow-2xl">
        <div className="flex justify-between items-center px-6 py-3">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-9 h-9 text-yellow-400 animate-pulse" />
            <div>
              <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                Matty Studio Pro
              </h1>
              {currentDesign && (
                <p className="text-xs text-purple-300 font-medium">
                  {currentDesign.name}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowTemplates(true)}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold rounded-lg transition-all shadow-lg transform hover:scale-105 flex items-center space-x-2"
            >
              <FileImage className="w-4 h-4" />
              <span>Templates</span>
            </button>
            <button
              onClick={newDesign}
              className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold rounded-lg transition-all shadow-lg transform hover:scale-105 flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>New</span>
            </button>
            {elements.length > 0 && (
              <button
                onClick={saveCurrentDesign}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold rounded-lg transition-all shadow-lg transform hover:scale-105 flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{currentDesign ? 'Update' : 'Save'}</span>
              </button>
            )}
            
            <div className="flex items-center space-x-2 px-3 py-2 bg-purple-900/40 backdrop-blur-sm rounded-lg border border-purple-400/30">
              <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full ring-2 ring-purple-300 shadow-lg" />
              <span className="text-white font-bold text-sm">{user?.name}</span>
              
              <button
                onClick={handleLogout}
                className="p-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg transition-all transform hover:scale-110 group"
                title="Logout"
              >
                <LogOut className="w-4 h-4 text-red-300 group-hover:text-red-200" />
              </button>
            </div>

            <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600/30">
              <button
                onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
              >
                <ZoomOut className="w-4 h-4 text-white" />
              </button>
              <span className="text-white font-bold text-sm min-w-12 text-center">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom(Math.min(2, zoom + 0.1))}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
              >
                <ZoomIn className="w-4 h-4 text-white" />
              </button>
            </div>

            <button
              onClick={exportCanvas}
              className="px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg transition flex items-center space-x-2 border border-slate-600/30"
            >
              <Download className="w-4 h-4 text-green-400" />
              <span className="text-white font-bold text-sm">Export</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-20 bg-gradient-to-b from-slate-900 to-purple-950 flex flex-col items-center py-6 space-y-3 border-r-2 border-purple-600/50 shadow-2xl overflow-y-auto">
          <button
            onClick={() => setTool('select')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'select' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Select (V)"
          >
            <MousePointer2 className="w-5 h-5 text-white" />
          </button>
          
          <div className="h-px w-14 bg-slate-700/50" />
          
          <button
            onClick={() => setTool('rect')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'rect' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Rectangle (R)"
          >
            <Square className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('circle')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'circle' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Circle (C)"
          >
            <CircleIcon className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('triangle')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'triangle' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Triangle"
          >
            <Triangle className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('star')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'star' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Star"
          >
            <Star className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('pentagon')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'pentagon' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Pentagon"
          >
            <Pentagon className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('hexagon')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'hexagon' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Hexagon"
          >
            <Hexagon className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('line')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'line' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Line (L)"
          >
            <Minus className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('arrow')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'arrow' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Arrow (A)"
          >
            <ArrowRight className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setTool('text')}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              tool === 'text' 
                ? 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-2xl ring-2 ring-purple-400' 
                : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Text (T)"
          >
            <Type className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-all transform hover:scale-110"
            title="Upload Image"
          >
            <ImageIcon className="w-5 h-5 text-white" />
          </button>
          
          <div className="h-px w-14 bg-slate-700/50" />
          
          <button
            onClick={() => setShowImageGen(true)}
            className="p-3 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 transition-all transform hover:scale-110 shadow-xl"
            title="AI Image Generator"
          >
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </button>
          <button
            onClick={async () => {
              // Render current canvas to dataURL and open advanced refiner
              const canvas = canvasRef.current;
              const bg = canvas.toDataURL('image/png');
              setAIDiagramBackground(bg);
              setShowAIDiagram(true);
            }}
            className="p-3 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-110 shadow-xl"
            title="AI Diagram Refiner"
          >
            <Bot className="w-5 h-5 text-white animate-pulse" />
          </button>
          
          <div className="h-px w-14 bg-slate-700/50" />
          
          <button
            onClick={() => setGridEnabled(!gridEnabled)}
            className={`p-3 rounded-xl transition-all transform hover:scale-110 ${
              gridEnabled ? 'bg-blue-600 shadow-xl' : 'bg-slate-800/50 hover:bg-slate-700/50'
            }`}
            title="Toggle Grid"
          >
            <Grid className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="bg-slate-900/80 backdrop-blur-sm border-b-2 border-purple-600/30 px-4 py-3 flex justify-between items-center shadow-lg">
            <div className="flex space-x-2">
              <button
                onClick={undo}
                disabled={historyStep <= 0}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all transform hover:scale-105"
                title="Undo (Ctrl+Z)"
              >
                <Undo className="w-4 h-4" />
              </button>
              <button
                onClick={redo}
                disabled={historyStep >= history.length - 1}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all transform hover:scale-105"
                title="Redo (Ctrl+Y)"
              >
                <Redo className="w-4 h-4" />
              </button>
              <button
                onClick={duplicateElements}
                disabled={selectedIds.length === 0}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all transform hover:scale-105"
                title="Duplicate (Ctrl+D)"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={deleteElements}
                disabled={selectedIds.length === 0}
                className="p-2 bg-red-600/80 hover:bg-red-600 disabled:opacity-30 text-white rounded-lg transition-all transform hover:scale-105"
                title="Delete (Del)"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => alignElements('left')}
                disabled={selectedIds.length < 2}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Align Left"
              >
                <AlignLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => alignElements('center')}
                disabled={selectedIds.length < 2}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Align Center"
              >
                <AlignCenter className="w-4 h-4" />
              </button>
              <button
                onClick={() => alignElements('right')}
                disabled={selectedIds.length < 2}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Align Right"
              >
                <AlignRight className="w-4 h-4" />
              </button>
              <div className="h-6 w-px bg-slate-700" />
              <button
                onClick={() => alignElements('top')}
                disabled={selectedIds.length < 2}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Align Top"
              >
                <AlignJustify className="w-4 h-4 transform -rotate-90" />
              </button>
              <button
                onClick={() => alignElements('middle')}
                disabled={selectedIds.length < 2}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Align Middle"
              >
                <AlignCenter className="w-4 h-4 transform rotate-90" />
              </button>
              <button
                onClick={() => alignElements('bottom')}
                disabled={selectedIds.length < 2}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Align Bottom"
              >
                <AlignJustify className="w-4 h-4 transform rotate-90" />
              </button>
              <div className="h-6 w-px bg-slate-700" />
              <button
                onClick={bringToFront}
                disabled={selectedIds.length === 0}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Bring to Front"
              >
                <BringToFront className="w-4 h-4" />
              </button>
              <button
                onClick={sendToBack}
                disabled={selectedIds.length === 0}
                className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white rounded-lg transition-all"
                title="Send to Back"
              >
                <SendToBack className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-slate-800/70 px-3 py-2 rounded-lg">
                <Layers className="w-4 h-4 text-purple-400" />
                <span className="text-white font-medium text-sm">{elements.length} Elements</span>
              </div>
              {selectedIds.length > 0 && (
                <div className="flex items-center space-x-2 bg-purple-600/70 px-3 py-2 rounded-lg">
                  <span className="text-white font-medium text-sm">{selectedIds.length} Selected</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-6 overflow-auto">
            <div className="shadow-2xl rounded-xl overflow-hidden" style={{ transform: `scale(${zoom})` }}>
              <canvas
                ref={canvasRef}
                width={1400}
                height={900}
                onMouseDown={handleCanvasMouseDown}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                className="cursor-crosshair"
              />
            </div>
          </div>
        </div>

        {showLayersPanel && (
          <div className="w-80 bg-gradient-to-b from-slate-900 to-purple-950 border-l-2 border-purple-600/50 p-4 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold text-lg flex items-center space-x-2">
                <Layers className="w-5 h-5 text-purple-400" />
                <span>Layers</span>
              </h3>
              <button
                onClick={() => setShowLayersPanel(false)}
                className="p-2 hover:bg-slate-800 rounded-lg transition"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="space-y-2 mb-4">
              {elements.map((el, idx) => (
                <button
                  key={el.id}
                  onClick={() => {
                    if (selectedIds.includes(el.id)) {
                      setSelectedIds(selectedIds.filter(id => id !== el.id));
                    } else {
                      setSelectedIds([...selectedIds, el.id]);
                    }
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    selectedIds.includes(el.id)
                      ? 'bg-gradient-to-r from-purple-600 to-purple-700 shadow-xl ring-2 ring-purple-400'
                      : 'bg-slate-800/50 hover:bg-slate-700/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {el.type === 'rect' && <Square className="w-4 h-4 text-white" />}
                      {el.type === 'circle' && <CircleIcon className="w-4 h-4 text-white" />}
                      {el.type === 'triangle' && <Triangle className="w-4 h-4 text-white" />}
                      {el.type === 'star' && <Star className="w-4 h-4 text-white" />}
                      {el.type === 'pentagon' && <Pentagon className="w-4 h-4 text-white" />}
                      {el.type === 'hexagon' && <Hexagon className="w-4 h-4 text-white" />}
                      {el.type === 'line' && <Minus className="w-4 h-4 text-white" />}
                      {el.type === 'arrow' && <ArrowRight className="w-4 h-4 text-white" />}
                      {el.type === 'text' && <Type className="w-4 h-4 text-white" />}
                      {el.type === 'image' && <ImageIcon className="w-4 h-4 text-white" />}
                      <span className="text-white font-medium text-sm">
                        {el.type.charAt(0).toUpperCase() + el.type.slice(1)} {elements.length - idx}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {selectedElement && (
              <div className="border-t-2 border-purple-600/30 pt-4">
                <h4 className="text-white font-bold text-base mb-3 flex items-center space-x-2">
                  <Palette className="w-4 h-4 text-purple-400" />
                  <span>Properties</span>
                </h4>

                <div className="space-y-3">
                  {(selectedElement.type === 'rect' || selectedElement.type === 'image') && (
                    <>
                      <div>
                        <label className="text-purple-300 text-xs font-medium block mb-1">Width</label>
                        <input
                          type="range"
                          min="10"
                          max="1400"
                          value={selectedElement.width}
                          onChange={(e) => updateElement(selectedIds[0], { width: Number(e.target.value) })}
                          className="w-full"
                        />
                        <span className="text-purple-200 text-xs">{selectedElement.width}px</span>
                      </div>
                      <div>
                        <label className="text-purple-300 text-xs font-medium block mb-1">Height</label>
                        <input
                          type="range"
                          min="10"
                          max="900"
                          value={selectedElement.height}
                          onChange={(e) => updateElement(selectedIds[0], { height: Number(e.target.value) })}
                          className="w-full"
                        />
                        <span className="text-purple-200 text-xs">{selectedElement.height}px</span>
                      </div>
                    </>
                  )}

                  {selectedElement.type === 'rect' && (
                    <div>
                      <label className="text-purple-300 text-xs font-medium block mb-1">Border Radius</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={selectedElement.borderRadius || 0}
                        onChange={(e) => updateElement(selectedIds[0], { borderRadius: Number(e.target.value) })}
                        className="w-full"
                      />
                      <span className="text-purple-200 text-xs">{selectedElement.borderRadius || 0}px</span>
                    </div>
                  )}

                  {selectedElement.type === 'circle' && (
                    <div>
                      <label className="text-purple-300 text-xs font-medium block mb-1">Radius</label>
                      <input
                        type="range"
                        min="10"
                        max="400"
                        value={selectedElement.radius}
                        onChange={(e) => updateElement(selectedIds[0], { radius: Number(e.target.value) })}
                        className="w-full"
                      />
                      <span className="text-purple-200 text-xs">{selectedElement.radius}px</span>
                    </div>
                  )}

                  {selectedElement.type === 'text' && (
                    <>
                      <div>
                        <label className="text-purple-300 text-xs font-medium block mb-1">Text</label>
                        <input
                          type="text"
                          value={selectedElement.text}
                          onChange={(e) => updateElement(selectedIds[0], { text: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-800 text-white border-2 border-purple-500/30 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-purple-300 text-xs font-medium block mb-1">Font Size</label>
                        <input
                          type="range"
                          min="12"
                          max="120"
                          value={selectedElement.fontSize}
                          onChange={(e) => updateElement(selectedIds[0], { fontSize: Number(e.target.value) })}
                          className="w-full"
                        />
                        <span className="text-purple-200 text-xs">{selectedElement.fontSize}px</span>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="text-purple-300 text-xs font-medium block mb-1">Opacity</label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={selectedElement.opacity}
                      onChange={(e) => updateElement(selectedIds[0], { opacity: Number(e.target.value) })}
                      className="w-full"
                    />
                    <span className="text-purple-200 text-xs">{Math.round(selectedElement.opacity * 100)}%</span>
                  </div>

                  <div>
                    <label className="text-purple-300 text-xs font-medium block mb-1">Rotation</label>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={selectedElement.rotation || 0}
                      onChange={(e) => updateElement(selectedIds[0], { rotation: Number(e.target.value) })}
                      className="w-full"
                    />
                    <span className="text-purple-200 text-xs">{selectedElement.rotation || 0}°</span>
                  </div>

                  {selectedElement.type !== 'image' && (
                    <div>
                      <label className="text-purple-300 text-xs font-medium block mb-1">Color</label>
                      <input
                        type="color"
                        value={selectedElement.fill}
                        onChange={(e) => updateElement(selectedIds[0], { fill: e.target.value })}
                        className="w-full h-10 rounded-lg cursor-pointer"
                      />
                    </div>
                  )}

                  {selectedElement.type === 'image' && (
                    <div>
                      <label className="text-purple-300 text-xs font-medium block mb-2">Image Filters</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => applyFilter('grayscale')}
                          className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-xs font-bold transition"
                        >
                          Grayscale
                        </button>
                        <button
                          onClick={() => applyFilter('sepia')}
                          className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-xs font-bold transition"
                        >
                          Sepia
                        </button>
                        <button
                          onClick={() => applyFilter('invert')}
                          className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-xs font-bold transition"
                        >
                          Invert
                        </button>
                        <button
                          onClick={() => applyFilter('brightness')}
                          className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-xs font-bold transition"
                        >
                          Brighten
                        </button>
                        <button
                          onClick={() => applyFilter('contrast')}
                          className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-xs font-bold transition"
                        >
                          Contrast
                        </button>
                        <button
                          onClick={() => applyFilter('blur')}
                          className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-xs font-bold transition"
                        >
                          Blur
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="border-t-2 border-purple-600/30 pt-4 mt-4">
              <h4 className="text-white font-bold text-base mb-3">Canvas Background</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-purple-300 text-xs font-medium block mb-1">Solid Color</label>
                  <input
                    type="color"
                    value={canvasBg}
                    onChange={(e) => {
                      setCanvasBg(e.target.value);
                      setGradientBg(null);
                    }}
                    className="w-full h-10 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {designs.length > 0 && (
              <div className="border-t-2 border-purple-600/30 pt-4 mt-4">
                <h4 className="text-white font-bold text-base mb-3">Saved Designs</h4>
                <div className="space-y-2">
                  {designs.map(design => (
                    <button
                      key={design.id}
                      onClick={() => loadDesign(design)}
                      className="w-full text-left px-3 py-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg transition"
                    >
                      <div className="text-white font-medium text-sm">{design.name}</div>
                      <div className="text-purple-300 text-xs">{new Date(design.timestamp).toLocaleDateString()}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!showLayersPanel && (
          <button
            onClick={() => setShowLayersPanel(true)}
            className="fixed right-6 top-24 p-3 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-110"
          >
            <Layers className="w-5 h-5 text-white" />
          </button>
        )}
      </div>

      {showTemplates && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-8">
          <div className="bg-gradient-to-br from-slate-900 to-purple-950 rounded-3xl shadow-2xl max-w-5xl w-full max-h-[85vh] overflow-hidden border-4 border-purple-500/50">
            <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-black text-white mb-1">Templates</h2>
                <p className="text-white/90">Choose from {modernTemplates.length} designs</p>
              </div>
              <button
                onClick={() => setShowTemplates(false)}
                className="p-2 hover:bg-white/20 rounded-xl transition"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
            <div className="p-6 overflow-auto max-h-[calc(85vh-100px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {modernTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => applyTemplate(template)}
                    className="group bg-slate-800/50 rounded-xl p-4 border-2 border-purple-500/30 hover:border-purple-400 hover:shadow-2xl transition-all"
                  >
                    <div className={`w-full aspect-video bg-gradient-to-br ${template.color} rounded-lg mb-3 flex items-center justify-center`}>
                      <template.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-white text-base">{template.name}</h3>
                      <p className="text-purple-300 text-xs">{template.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showImageGen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-8">
          <div className="bg-gradient-to-br from-slate-900 to-purple-950 rounded-3xl shadow-2xl max-w-xl w-full p-8 border-4 border-purple-500/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-3xl font-black text-white flex items-center space-x-3">
                <Wand2 className="w-8 h-8 text-yellow-400 animate-pulse" />
                <span>AI Image Generator</span>
              </h3>
              <button
                onClick={() => setShowImageGen(false)}
                className="p-3 hover:bg-slate-800 rounded-xl transition"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
            <textarea
              placeholder="Describe the image you want to generate..."
              value={imagePrompt}
              onChange={(e) => setImagePrompt(e.target.value)}
              className="w-full px-6 py-4 bg-slate-800 text-white border-2 border-purple-500/30 rounded-2xl resize-none focus:ring-2 focus:ring-purple-500 focus:outline-none mb-6"
              rows={5}
            />
            <button
              onClick={generateImage}
              disabled={isGenerating || !imagePrompt.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-xl disabled:opacity-50 flex items-center justify-center space-x-3"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>Generate Image</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {showAIDiagram && (
        <DiagramRefinerModal
          isOpen={showAIDiagram}
          onClose={() => setShowAIDiagram(false)}
          backgroundDataUrl={aiDiagramBackground}
          onInsertImage={(img) => {
            const newElement = {
              id: Date.now(), type: 'image', x: 200, y: 200, width: 400, height: 400, img, opacity: 1, rotation: 0
            };
            const updated = [...elements, newElement];
            setElements(updated);
            addToHistory(updated);
            showNotification('Inserted refined suggestion');
          }}
        />
      )}

      {showDesignDialog && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-8">
          <div className="bg-gradient-to-br from-slate-900 to-purple-950 rounded-3xl shadow-2xl max-w-md w-full p-8 border-4 border-purple-500/50">
            <h3 className="text-3xl font-black text-white mb-6">{currentDesign ? 'Update Design' : 'Save Design'}</h3>
            <input
              type="text"
              placeholder="Enter design name..."
              value={designName}
              onChange={(e) => setDesignName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && confirmSaveDesign()}
              className="w-full px-6 py-4 bg-slate-800 text-white border-2 border-purple-500/30 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:outline-none mb-6"
              autoFocus
            />
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowDesignDialog(false);
                  setDesignName('');
                }}
                className="flex-1 px-6 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl font-bold text-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmSaveDesign}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-2xl font-bold text-lg transition shadow-xl"
              >
                {currentDesign ? 'Update' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={uploadImage}
        className="hidden"
      />
    </div>
  );
}