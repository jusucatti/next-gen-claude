import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);
  const [isInputMenuOpen, setIsInputMenuOpen] = useState(false);
  const [expandedMenuItem, setExpandedMenuItem] = useState<string | null>(null);
  const [selectedMessages, setSelectedMessages] = useState<string[]>([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectionAction, setSelectionAction] = useState<'summarize' | 'translate' | null>(null);
  const [showChatHistory, setShowChatHistory] = useState(false);
  const [showNotesMenu, setShowNotesMenu] = useState(false);
  const [quickNotes, setQuickNotes] = useState<Array<{ id: string; text: string; timestamp: Date }>>([]);
  const [newNoteText, setNewNoteText] = useState('');
  const [systemLanguage, setSystemLanguage] = useState('English');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedCopilot, setSelectedCopilot] = useState('Sales & Marketing Expert');
  const [isCopilotMenuOpen, setIsCopilotMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [hoveredStarter, setHoveredStarter] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const headerMenuRef = useRef<HTMLDivElement>(null);
  const inputMenuRef = useRef<HTMLDivElement>(null);
  const notesMenuRef = useRef<HTMLDivElement>(null);

  const copilotOptions = [
    { name: 'Sales & Marketing Expert', icon: '📊', description: 'Specialized in sales strategies and marketing' },
    { name: 'Technical Support Expert', icon: '🔧', description: 'Help with technical issues and troubleshooting' },
    { name: 'Customer Service Expert', icon: '💬', description: 'Customer relationship and satisfaction focus' },
    { name: 'Billing & Finance Expert', icon: '💰', description: 'Financial queries and billing assistance' },
    { name: 'Product Specialist', icon: '🎯', description: 'In-depth product knowledge and features' },
  ];

  const resetChat = () => {
    setMessages([]);
    setInputValue('');
    setSelectedMessages([]);
    setIsSelectionMode(false);
    setSelectionAction(null);
    setExpandedMenuItem(null);
    setIsInputMenuOpen(false);
    setIsHeaderMenuOpen(false);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      if (headerMenuRef.current && !headerMenuRef.current.contains(target)) {
        setIsHeaderMenuOpen(false);
        setIsCopilotMenuOpen(false);
      }
      if (inputMenuRef.current && !inputMenuRef.current.contains(target)) {
        setIsInputMenuOpen(false);
        setExpandedMenuItem(null);
      }
      if (notesMenuRef.current && !notesMenuRef.current.contains(target)) {
        setShowNotesMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const conversationStarters = [
    { badge: "C. Concern", emoji: "❓", text: "Customer's concern:", color: "text-destructive", darkColor: "text-red-400" },
    { badge: "Bridge to FFH", emoji: "🏠", text: "Customer's context:\n{Copy and paste customer's Casa information:}", color: "text-blue-600", darkColor: "text-blue-400" },
    { badge: "Bridge to MOB", emoji: "🏠", text: "Customer's context:\n{Copy and paste customer's Casa information:}", color: "text-green-600", darkColor: "text-green-400" },
    { badge: "OS Search", emoji: "🔍", text: "Search in OS:", color: "text-accent", darkColor: "text-purple-400" }
  ];

  const getAssistantResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! I'm here to help you. What can I assist you with today?";
    }
    
    if (lowerMessage.includes('billing') || lowerMessage.includes('bill')) {
      return `**Understanding Your Billing Issue**

I can help you with that. Here's what we'll do:

**What to say:**
"I understand you're having a billing concern. Let me help you resolve this."

━━━━━━━━━━━━━━━━━━━━━━

**Next steps:**

1. Ask the customer to describe the specific billing issue
2. Verify the account information
3. Check the billing history for any discrepancies
4. Explain any charges that may be unclear

━━━━━━━━━━━━━━━━━━━━━━

**Recommended actions:**

• Pull up the customer's account details
• Review the last 3 months of billing
• Check for any recent plan changes
• Prepare to offer adjustment if error is confirmed

━━━━━━━━━━━━━━━━━━━━━━

Would you like me to guide you through any specific part of this process?`;
    }
    
    if (lowerMessage.includes('call center') || lowerMessage.includes('customer service')) {
      return `**Call Center Best Practices**

Here's how to handle this effectively:

**What to say:**
"Thank you for bringing this to my attention. I'm here to ensure we resolve this for you."

━━━━━━━━━━━━━━━━━━━━━━

**Key talking points:**

1. Acknowledge the customer's concern
2. Express empathy and understanding
3. Set clear expectations for resolution time
4. Confirm you have all necessary information

━━━━━━━━━━━━━━━━━━━━━━

**Action items:**

• Document all details in the CRM
• Escalate if needed (manager approval required for credits > $50)
• Follow up within 24-48 hours
• Send confirmation email with case number

━━━━━━━━━━━━━━━━━━━━━━

**Tone guidelines:**

✓ Professional and empathetic
✓ Solution-focused
✓ Patient and clear

━━━━━━━━━━━━━━━━━━━━━━

Is there a specific scenario you'd like me to help you script?`;
    }

    if (lowerMessage.includes('retention') || lowerMessage.includes('customer retention')) {
      return `**Customer Retention Strategies**

Here are proven approaches to improve retention:

━━━━━━━━━━━━━━━━━━━━━━

**Key metrics to track:**

• Churn rate
• Customer Lifetime Value (CLV)
• Net Promoter Score (NPS)
• Repeat purchase rate

━━━━━━━━━━━━━━━━━━━━━━

**What to implement:**

1. **Personalized communication** - Segment your audience and tailor messages
2. **Loyalty programs** - Reward repeat customers
3. **Proactive support** - Reach out before they have issues
4. **Quality onboarding** - First 90 days are critical

━━━━━━━━━━━━━━━━━━━━━━

**Quick wins:**

✓ Send personalized thank-you messages
✓ Offer exclusive perks to long-term customers
✓ Create a customer feedback loop
✓ Provide exceptional support experiences

━━━━━━━━━━━━━━━━━━━━━━

Would you like me to dive deeper into any of these areas?`;
    }

    return "I'm here to help! Could you please provide more details about your question or concern?";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getAssistantResponse(inputValue),
        sender: 'assistant',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleStarterClick = (starter: { badge: string; emoji: string; text: string; color: string; darkColor: string }) => {
    setInputValue(starter.text);
    inputRef.current?.focus();
  };

  const handleNoteAdd = () => {
    if (!newNoteText.trim()) return;

    const note = {
      id: Date.now().toString(),
      text: newNoteText,
      timestamp: new Date()
    };

    setQuickNotes(prev => [...prev, note]);
    setNewNoteText('');
  };

  return (
    <div className={`h-screen flex flex-col transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-[#0A0E27] via-[#1A1F3A] to-[#0F1429]' 
        : 'bg-[#EDEEF0]'
    }`}>
      {/* Chat History & Notes Overlay */}
      {showChatHistory && (
        <div className="fixed inset-0 backdrop-blur-md bg-black/20 flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col ${
            isDarkMode 
              ? 'bg-gradient-to-br from-[#1A1F3A] to-[#0F1429] border border-purple-500/20' 
              : 'bg-white'
          }`}>
            {/* Header */}
            <div className={`px-6 py-4 flex items-center justify-between ${
              isDarkMode 
                ? 'border-b border-purple-500/20' 
                : 'border-b border-gray-200'
            }`}>
              <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Chat History & Notes</h2>
              <button 
                onClick={() => setShowChatHistory(false)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'hover:bg-white/10' 
                    : 'hover:bg-gray-100'
                }`}
              >
                <svg className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-6">
              {/* Call History with Associated Notes */}
              <div className="space-y-4">
                {/* Current Active Session */}
                {messages.length > 0 && (
                  <div className={`rounded-xl overflow-hidden ${
                    isDarkMode
                      ? 'bg-purple-600/10 border border-purple-500/30'
                      : 'bg-purple-50 border border-purple-200'
                  }`}>
                    {/* Call Header */}
                    <div className={`p-4 ${
                      isDarkMode
                        ? 'bg-purple-600/20 border-b border-purple-500/30'
                        : 'bg-purple-100 border-b border-purple-200'
                    }`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full bg-green-500 animate-pulse`}></div>
                          <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Current Session - Active</p>
                        </div>
                        <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Now</span>
                      </div>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{messages[0].text}</p>
                      <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{messages.length} messages exchanged</p>
                    </div>
                    
                    {/* Associated Notes */}
                    <div className="p-4 space-y-2">
                      <p className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>📝 Session Notes</p>
                      {quickNotes.length > 0 ? (
                        quickNotes.map((note) => (
                          <div key={note.id} className={`p-3 rounded-lg text-sm ${
                            isDarkMode
                              ? 'bg-white/5 border border-purple-500/20 text-gray-300'
                              : 'bg-white border border-purple-200 text-gray-700'
                          }`}>
                            {note.text}
                          </div>
                        ))
                      ) : (
                        <p className={`text-xs italic ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>No notes for this session yet</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Previous Call #1 */}
                <div className={`rounded-xl overflow-hidden ${
                  isDarkMode
                    ? 'bg-white/5 border border-purple-500/20'
                    : 'bg-gray-50 border border-gray-200'
                }`}>
                  {/* Call Header */}
                  <div className={`p-4 cursor-pointer transition-colors ${
                    isDarkMode
                      ? 'hover:bg-white/10 border-b border-purple-500/20'
                      : 'hover:bg-gray-100 border-b border-gray-200'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Billing Support - Case #4521</p>
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>2 hours ago</span>
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Customer inquiry about monthly charges and subscription details</p>
                    <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Duration: 12 min • 18 messages</p>
                  </div>
                  
                  {/* Associated Notes */}
                  <div className="p-4 space-y-2">
                    <p className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>📝 Call Notes</p>
                    <div className={`p-3 rounded-lg ${
                      isDarkMode
                        ? 'bg-yellow-500/10 border border-yellow-500/30'
                        : 'bg-yellow-50 border border-yellow-200'
                    }`}>
                      <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-800'}`}>⚠️ Follow-up Required</p>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer requested callback within 24 hours regarding billing adjustment of $47.99. Escalated to billing department.</p>
                      <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Added at 2:15 PM</p>
                    </div>
                    <div className={`p-3 rounded-lg ${
                      isDarkMode
                        ? 'bg-blue-500/10 border border-blue-500/30'
                        : 'bg-blue-50 border border-blue-200'
                    }`}>
                      <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-800'}`}>ℹ️ Account Info</p>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>VIP customer - Premium support tier. Account active since 2018. Previous billing issues: None.</p>
                      <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Added at 1:45 PM</p>
                    </div>
                  </div>
                </div>

                {/* Previous Call #2 */}
                <div className={`rounded-xl overflow-hidden ${
                  isDarkMode
                    ? 'bg-white/5 border border-purple-500/20'
                    : 'bg-gray-50 border border-gray-200'
                }`}>
                  {/* Call Header */}
                  <div className={`p-4 cursor-pointer transition-colors ${
                    isDarkMode
                      ? 'hover:bg-white/10 border-b border-purple-500/20'
                      : 'hover:bg-gray-100 border-b border-gray-200'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Technical Issue - Case #4520</p>
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>4 hours ago</span>
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Network connectivity problems reported by customer from Dallas office</p>
                    <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Duration: 8 min • 14 messages</p>
                  </div>
                  
                  {/* Associated Notes */}
                  <div className="p-4 space-y-2">
                    <p className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>📝 Call Notes</p>
                    <div className={`p-3 rounded-lg ${
                      isDarkMode
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-green-50 border border-green-200'
                    }`}>
                      <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-green-400' : 'text-green-800'}`}>✓ Resolved</p>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Issue resolved by restarting router. Provided customer with troubleshooting guide for future reference.</p>
                      <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Added at 11:30 AM</p>
                    </div>
                  </div>
                </div>

                {/* Previous Call #3 */}
                <div className={`rounded-xl overflow-hidden ${
                  isDarkMode
                    ? 'bg-white/5 border border-purple-500/20'
                    : 'bg-gray-50 border border-gray-200'
                }`}>
                  {/* Call Header */}
                  <div className={`p-4 cursor-pointer transition-colors ${
                    isDarkMode
                      ? 'hover:bg-white/10 border-b border-purple-500/20'
                      : 'hover:bg-gray-100 border-b border-gray-200'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Product Information - Case #4515</p>
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Yesterday</span>
                    </div>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Customer asking about new features in Pro plan and upgrade options</p>
                    <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Duration: 15 min • 22 messages</p>
                  </div>
                  
                  {/* Associated Notes */}
                  <div className="p-4 space-y-2">
                    <p className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>📝 Call Notes</p>
                    <div className={`p-3 rounded-lg ${
                      isDarkMode
                        ? 'bg-purple-500/10 border border-purple-500/30'
                        : 'bg-purple-50 border border-purple-200'
                    }`}>
                      <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-purple-400' : 'text-purple-800'}`}>💡 Sales Opportunity</p>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Customer interested in upgrading to Pro plan. Sent pricing information and feature comparison. Follow up in 1 week.</p>
                      <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Added yesterday at 3:20 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className={`px-6 py-4 flex justify-end gap-3 ${
              isDarkMode ? 'border-t border-purple-500/20' : 'border-t border-gray-200'
            }`}>
              <button 
                onClick={() => setShowChatHistory(false)}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  isDarkMode
                    ? 'text-gray-300 hover:bg-white/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Close
              </button>
              <button className={`px-4 py-2 text-sm text-white rounded-lg transition-colors ${
                isDarkMode
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500'
                  : 'bg-[#7C3AED] hover:bg-[#6D2EC7]'
              }`}>
                Export History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Navigation / Header */}
      <header className={`relative z-20 px-4 md:px-6 py-3 md:py-4 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-[#0F1429]/80 backdrop-blur-xl border-b border-purple-500/20' 
          : 'bg-white border-b border-gray-200'
      }`}>
        <div className="flex items-center justify-between">
          {/* Left: Product Name */}
          <div className="flex items-center">
            <span 
              className={`text-base md:text-xl font-bold cursor-pointer ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-purple-400 via-purple-500 to-blue-400 bg-clip-text text-transparent' 
                  : 'bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#7C3AED] bg-clip-text text-transparent'
              }`}
              onClick={resetChat}
            >
              Agent Assist
            </span>
          </div>

          {/* Right: New Chat Button + Menu */}
          <div className="flex items-center gap-3">
            {/* New Chat Button - Now visible */}
            <button 
              onClick={resetChat}
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all flex items-center gap-2 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-purple-300 hover:from-purple-600/30 hover:to-blue-600/30 border border-purple-500/30' 
                  : 'bg-gradient-to-r from-purple-50 to-blue-50 text-[#7C3AED] hover:from-purple-100 hover:to-blue-100 border border-purple-200'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden md:inline">New Chat</span>
            </button>

            {/* Menu Dropdown - Vertical dots */}
            <div className="relative" ref={headerMenuRef}>
              <button 
                onClick={() => setIsHeaderMenuOpen(!isHeaderMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode 
                    ? 'text-gray-400 hover:text-white hover:bg-white/10' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="5" cy="12" r="2"/>
                  <circle cx="12" cy="12" r="2"/>
                  <circle cx="19" cy="12" r="2"/>
                </svg>
              </button>

              {/* Dropdown Menu */}
              {isHeaderMenuOpen && (
                <div className={`absolute right-0 top-full mt-2 w-64 rounded-lg shadow-xl py-2 z-50 ${
                  isDarkMode 
                    ? 'dark-surface border border-purple-500/30' 
                    : 'bg-white border border-gray-200'
                }`}>
                  {/* Copilot Selection */}
                  <div className={`${isDarkMode ? 'border-b border-purple-500/20' : 'border-b border-gray-200'}`}>
                    <button 
                      onClick={() => setIsCopilotMenuOpen(!isCopilotMenuOpen)}
                      className={`w-full px-4 py-3 transition-colors text-left ${
                        isDarkMode 
                          ? 'hover:bg-white/5' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <p className={`text-xs mb-1.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Active Copilot</p>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="text-lg flex-shrink-0">{copilotOptions.find(c => c.name === selectedCopilot)?.icon || '📊'}</span>
                          <span className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                            {selectedCopilot}
                          </span>
                        </div>
                        <svg 
                          className={`w-4 h-4 flex-shrink-0 transition-transform ${isCopilotMenuOpen ? 'rotate-180' : ''} ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-500'
                          }`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>
                    
                    {/* Copilot Dropdown */}
                    {isCopilotMenuOpen && (
                      <div className={`py-2 ${isDarkMode ? 'bg-black/20 border-t border-purple-500/20' : 'bg-gray-50 border-t border-gray-100'}`}>
                        {copilotOptions.map((copilot) => (
                          <button
                            key={copilot.name}
                            onClick={() => {
                              setSelectedCopilot(copilot.name);
                              setIsCopilotMenuOpen(false);
                            }}
                            className={`w-full px-4 py-3 text-left transition-colors ${
                              selectedCopilot === copilot.name
                                ? isDarkMode
                                  ? 'bg-purple-600/30 border-l-2 border-purple-500'
                                  : 'bg-purple-50 border-l-2 border-[#7C3AED]'
                                : isDarkMode
                                  ? 'hover:bg-white/5'
                                  : 'hover:bg-white'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="text-lg flex-shrink-0">{copilot.icon}</span>
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm font-medium mb-0.5 ${
                                  selectedCopilot === copilot.name
                                    ? isDarkMode
                                      ? 'text-purple-300'
                                      : 'text-[#7C3AED]'
                                    : isDarkMode
                                      ? 'text-gray-200'
                                      : 'text-gray-900'
                                }`}>
                                  {copilot.name}
                                </p>
                                <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                  {copilot.description}
                                </p>
                              </div>
                              {selectedCopilot === copilot.name && (
                                <svg className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Menu Options */}
                  <button 
                    onClick={() => {
                      setShowChatHistory(true);
                      setIsHeaderMenuOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors flex items-center gap-3 ${
                      isDarkMode 
                        ? 'text-gray-300 hover:bg-white/10' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Chat History & Notes
                  </button>

                  <button 
                    onClick={() => {
                      setMessages([]);
                      setInputValue('');
                      setIsHeaderMenuOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors flex items-center gap-3 ${
                      isDarkMode 
                        ? 'text-gray-300 hover:bg-white/10' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Clear Chat
                  </button>

                  <div className={`my-1 ${isDarkMode ? 'border-t border-purple-500/20' : 'border-t border-gray-200'}`}></div>

                  {/* System Language Selector */}
                  <div className={`${isDarkMode ? 'border-b border-purple-500/20' : 'border-b border-gray-200'}`}>
                    <button 
                      onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                      className={`w-full px-4 py-3 transition-colors text-left ${
                        isDarkMode 
                          ? 'hover:bg-white/5' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <p className={`text-xs mb-1.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>System Language</p>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="text-lg flex-shrink-0">
                            {systemLanguage === 'English' && '🇬🇧'}
                            {systemLanguage === 'Français' && '🇫🇷'}
                            {systemLanguage === 'Español' && '🇪🇸'}
                            {systemLanguage === 'Deutsch' && '🇩🇪'}
                            {systemLanguage === 'Italiano' && '🇮🇹'}
                          </span>
                          <span className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>
                            {systemLanguage}
                          </span>
                        </div>
                        <svg 
                          className={`w-4 h-4 flex-shrink-0 transition-transform ${isLanguageMenuOpen ? 'rotate-180' : ''} ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-500'
                          }`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>
                    
                    {/* Language Dropdown */}
                    {isLanguageMenuOpen && (
                      <div className={`py-2 ${isDarkMode ? 'bg-black/20 border-t border-purple-500/20' : 'bg-gray-50 border-t border-gray-100'}`}>
                        <button
                          onClick={() => {
                            setSystemLanguage('English');
                            setIsLanguageMenuOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left transition-colors ${
                            systemLanguage === 'English'
                              ? isDarkMode
                                ? 'bg-purple-600/30 border-l-2 border-purple-500'
                                : 'bg-purple-50 border-l-2 border-[#7C3AED]'
                              : isDarkMode
                                ? 'hover:bg-white/5'
                                : 'hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="text-lg flex-shrink-0">🇬🇧</span>
                              <span className={`text-sm font-medium ${
                                systemLanguage === 'English'
                                  ? isDarkMode
                                    ? 'text-purple-300'
                                    : 'text-[#7C3AED]'
                                  : isDarkMode
                                    ? 'text-gray-200'
                                    : 'text-gray-900'
                              }`}>
                                English
                              </span>
                            </div>
                            {systemLanguage === 'English' && (
                              <svg className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </button>

                        <button
                          onClick={() => {
                            setSystemLanguage('Français');
                            setIsLanguageMenuOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left transition-colors ${
                            systemLanguage === 'Français'
                              ? isDarkMode
                                ? 'bg-purple-600/30 border-l-2 border-purple-500'
                                : 'bg-purple-50 border-l-2 border-[#7C3AED]'
                              : isDarkMode
                                ? 'hover:bg-white/5'
                                : 'hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="text-lg flex-shrink-0">🇫🇷</span>
                              <span className={`text-sm font-medium ${
                                systemLanguage === 'Français'
                                  ? isDarkMode
                                    ? 'text-purple-300'
                                    : 'text-[#7C3AED]'
                                  : isDarkMode
                                    ? 'text-gray-200'
                                    : 'text-gray-900'
                              }`}>
                                Français
                              </span>
                            </div>
                            {systemLanguage === 'Français' && (
                              <svg className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </button>

                        <button
                          onClick={() => {
                            setSystemLanguage('Español');
                            setIsLanguageMenuOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left transition-colors ${
                            systemLanguage === 'Español'
                              ? isDarkMode
                                ? 'bg-purple-600/30 border-l-2 border-purple-500'
                                : 'bg-purple-50 border-l-2 border-[#7C3AED]'
                              : isDarkMode
                                ? 'hover:bg-white/5'
                                : 'hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="text-lg flex-shrink-0">🇪🇸</span>
                              <span className={`text-sm font-medium ${
                                systemLanguage === 'Español'
                                  ? isDarkMode
                                    ? 'text-purple-300'
                                    : 'text-[#7C3AED]'
                                  : isDarkMode
                                    ? 'text-gray-200'
                                    : 'text-gray-900'
                              }`}>
                                Español
                              </span>
                            </div>
                            {systemLanguage === 'Español' && (
                              <svg className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </button>

                        <button
                          onClick={() => {
                            setSystemLanguage('Deutsch');
                            setIsLanguageMenuOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left transition-colors ${
                            systemLanguage === 'Deutsch'
                              ? isDarkMode
                                ? 'bg-purple-600/30 border-l-2 border-purple-500'
                                : 'bg-purple-50 border-l-2 border-[#7C3AED]'
                              : isDarkMode
                                ? 'hover:bg-white/5'
                                : 'hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="text-lg flex-shrink-0">🇩🇪</span>
                              <span className={`text-sm font-medium ${
                                systemLanguage === 'Deutsch'
                                  ? isDarkMode
                                    ? 'text-purple-300'
                                    : 'text-[#7C3AED]'
                                  : isDarkMode
                                    ? 'text-gray-200'
                                    : 'text-gray-900'
                              }`}>
                                Deutsch
                              </span>
                            </div>
                            {systemLanguage === 'Deutsch' && (
                              <svg className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </button>

                        <button
                          onClick={() => {
                            setSystemLanguage('Italiano');
                            setIsLanguageMenuOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left transition-colors ${
                            systemLanguage === 'Italiano'
                              ? isDarkMode
                                ? 'bg-purple-600/30 border-l-2 border-purple-500'
                                : 'bg-purple-50 border-l-2 border-[#7C3AED]'
                              : isDarkMode
                                ? 'hover:bg-white/5'
                                : 'hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="text-lg flex-shrink-0">🇮🇹</span>
                              <span className={`text-sm font-medium ${
                                systemLanguage === 'Italiano'
                                  ? isDarkMode
                                    ? 'text-purple-300'
                                    : 'text-[#7C3AED]'
                                  : isDarkMode
                                    ? 'text-gray-200'
                                    : 'text-gray-900'
                              }`}>
                                Italiano
                              </span>
                            </div>
                            {systemLanguage === 'Italiano' && (
                              <svg className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className={`my-1 ${isDarkMode ? 'border-t border-purple-500/20' : 'border-t border-gray-200'}`}></div>

                  {/* Dark Mode Toggle */}
                  <button 
                    onClick={() => {
                      setIsDarkMode(prev => !prev);
                    }}
                    type="button"
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors flex items-center justify-between ${
                      isDarkMode 
                        ? 'text-gray-300 hover:bg-white/10' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isDarkMode ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                      )}
                      <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                    </div>
                    <div className={`w-10 h-5 rounded-full transition-colors ${isDarkMode ? 'bg-purple-500' : 'bg-gray-300'} relative`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${isDarkMode ? 'left-5' : 'left-0.5'}`}></div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div className="flex-1 relative overflow-auto">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
          {/* Messages */}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`mb-6 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    : isDarkMode
                    ? 'dark-card text-gray-100'
                    : 'bg-white border border-gray-200 text-gray-800 shadow-md'
                }`}
              >
                {message.sender === 'assistant' ? (
                  <div className="text-sm md:text-base leading-relaxed space-y-3">
                    {message.text.split('\n\n').map((paragraph, idx) => {
                      // Title with **
                      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                        const title = paragraph.replace(/\*\*/g, '');
                        return (
                          <div 
                            key={idx} 
                            className={`text-lg font-bold pb-2 ${
                              isDarkMode 
                                ? 'text-purple-300 border-b border-purple-500/30' 
                                : 'text-purple-700 border-b border-purple-200'
                            }`}
                          >
                            {title}
                          </div>
                        );
                      }
                      
                      // Section separator
                      if (paragraph.includes('━━━━━━━━━━━━━━━━━━━━━━')) {
                        return <div key={idx} className={`border-t-2 ${isDarkMode ? 'border-blue-500/30' : 'border-blue-200'} my-3`}></div>;
                      }
                      
                      // "What to say:" section
                      if (paragraph.includes('**What to say:**')) {
                        const content = paragraph.replace('**What to say:**', '').trim().replace(/"/g, '');
                        return (
                          <div key={idx} className={`p-3 rounded-lg ${isDarkMode ? 'bg-blue-900/30 border-l-4 border-blue-400' : 'bg-blue-50 border-l-4 border-blue-500'}`}>
                            <div className={`text-xs font-semibold mb-1 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>💬 What to say:</div>
                            <div className={`italic ${isDarkMode ? 'text-blue-100' : 'text-blue-900'}`}>"{content}"</div>
                          </div>
                        );
                      }
                      
                      // "Next steps:" or "Key talking points:" section
                      if (paragraph.includes('**Next steps:**') || paragraph.includes('**Key talking points:**')) {
                        const lines = paragraph.split('\n').filter(l => l.trim());
                        const title = lines[0].replace(/\*\*/g, '');
                        const items = lines.slice(1);
                        return (
                          <div key={idx} className={`p-3 rounded-lg ${isDarkMode ? 'bg-green-900/30 border-l-4 border-green-400' : 'bg-green-50 border-l-4 border-green-500'}`}>
                            <div className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-green-300' : 'text-green-700'}`}>📋 {title}</div>
                            <ol className={`space-y-1 ml-4 list-decimal ${isDarkMode ? 'text-green-100' : 'text-green-900'}`}>
                              {items.map((item, i) => (
                                <li key={i}>{item.replace(/^\d+\.\s*/, '')}</li>
                              ))}
                            </ol>
                          </div>
                        );
                      }
                      
                      // "Recommended actions:" or "Action items:" section
                      if (paragraph.includes('**Recommended actions:**') || paragraph.includes('**Action items:**')) {
                        const lines = paragraph.split('\n').filter(l => l.trim());
                        const title = lines[0].replace(/\*\*/g, '');
                        const items = lines.slice(1);
                        return (
                          <div key={idx} className={`p-3 rounded-lg ${isDarkMode ? 'bg-amber-900/30 border-l-4 border-amber-400' : 'bg-amber-50 border-l-4 border-amber-500'}`}>
                            <div className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-amber-300' : 'text-amber-700'}`}>⚡ {title}</div>
                            <ul className={`space-y-1 ml-4 list-disc ${isDarkMode ? 'text-amber-100' : 'text-amber-900'}`}>
                              {items.map((item, i) => (
                                <li key={i}>{item.replace(/^•\s*/, '')}</li>
                              ))}
                            </ul>
                          </div>
                        );
                      }
                      
                      // "Key metrics to track:" or similar sections
                      if (paragraph.includes('**Key metrics')) {
                        const lines = paragraph.split('\n').filter(l => l.trim());
                        const title = lines[0].replace(/\*\*/g, '');
                        const items = lines.slice(1);
                        return (
                          <div key={idx} className={`p-3 rounded-lg ${isDarkMode ? 'bg-indigo-900/30 border-l-4 border-indigo-400' : 'bg-indigo-50 border-l-4 border-indigo-500'}`}>
                            <div className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-indigo-300' : 'text-indigo-700'}`}>📊 {title}</div>
                            <ul className={`space-y-1 ml-4 list-disc ${isDarkMode ? 'text-indigo-100' : 'text-indigo-900'}`}>
                              {items.map((item, i) => (
                                <li key={i}>{item.replace(/^•\s*/, '')}</li>
                              ))}
                            </ul>
                          </div>
                        );
                      }
                      
                      // "What to implement:" section
                      if (paragraph.includes('**What to implement:**')) {
                        const lines = paragraph.split('\n').filter(l => l.trim());
                        const items = lines.slice(1);
                        return (
                          <div key={idx} className={`p-3 rounded-lg ${isDarkMode ? 'bg-cyan-900/30 border-l-4 border-cyan-400' : 'bg-cyan-50 border-l-4 border-cyan-500'}`}>
                            <div className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>🚀 What to implement:</div>
                            <ol className={`space-y-2 ml-4 list-decimal ${isDarkMode ? 'text-cyan-100' : 'text-cyan-900'}`}>
                              {items.map((item, i) => {
                                const [boldPart, ...rest] = item.replace(/^\d+\.\s*/, '').split(' - ');
                                return (
                                  <li key={i}>
                                    <span className="font-semibold">{boldPart.replace(/\*\*/g, '')}</span>
                                    {rest.length > 0 && <span> - {rest.join(' - ')}</span>}
                                  </li>
                                );
                              })}
                            </ol>
                          </div>
                        );
                      }
                      
                      // "Quick wins:" or "Tone guidelines:" section
                      if (paragraph.includes('**Quick wins:**') || paragraph.includes('**Tone guidelines:**')) {
                        const lines = paragraph.split('\n').filter(l => l.trim());
                        const title = lines[0].replace(/\*\*/g, '');
                        const items = lines.slice(1);
                        return (
                          <div key={idx} className={`p-3 rounded-lg ${isDarkMode ? 'bg-emerald-900/30 border-l-4 border-emerald-400' : 'bg-emerald-50 border-l-4 border-emerald-500'}`}>
                            <div className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>✨ {title}</div>
                            <ul className={`space-y-1 ml-4 ${isDarkMode ? 'text-emerald-100' : 'text-emerald-900'}`}>
                              {items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className={isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}>✓</span>
                                  <span>{item.replace(/^✓\s*/, '')}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      }
                      
                      // Regular paragraph
                      return (
                        <div key={idx} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                          {paragraph}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-sm md:text-base whitespace-pre-wrap leading-relaxed">
                    {message.text}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Chat Input Container */}
      <div className="px-4 md:px-6 pb-4 md:pb-6 pt-3 md:pt-4">

        {/* Notes Button when there are messages */}
        {messages.length > 0 && (
          <div className="max-w-4xl mx-auto mb-3 flex justify-end">
            <div className="relative" ref={notesMenuRef}>
              <button 
                onClick={() => setShowNotesMenu(!showNotesMenu)}
                className={`shadow-md px-3 md:px-6 py-2 md:py-2.5 rounded-full text-sm md:text-base font-medium transition-all hover:shadow-lg ${
                  isDarkMode
                    ? 'dark-card text-gray-200 hover:border-purple-500/40'
                    : 'bg-white hover:bg-gray-50 text-gray-700'
                }`}
              >
                Notes
              </button>

              {/* Quick Notes Menu */}
              {showNotesMenu && (
                <div className={`absolute right-0 bottom-full mb-2 w-80 rounded-xl shadow-xl z-50 overflow-hidden ${
                  isDarkMode 
                    ? 'dark-surface border border-purple-500/30' 
                    : 'bg-white border border-gray-200'
                }`}>
                  {/* Header */}
                  <div className={`px-4 py-3 ${
                    isDarkMode
                      ? 'border-b border-purple-500/20 bg-gradient-to-r from-purple-600/20 to-blue-600/20'
                      : 'border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50'
                  }`}>
                    <h3 className={`text-sm font-semibold flex items-center gap-2 ${
                      isDarkMode ? 'text-gray-100' : 'text-gray-900'
                    }`}>
                      <svg className={`w-4 h-4 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Quick Notes
                    </h3>
                  </div>

                  {/* Notes List */}
                  <div className={`max-h-64 overflow-y-auto p-3 space-y-2 ${isDarkMode ? 'dark-scrollbar' : ''}`}>
                    {quickNotes.length > 0 ? (
                      quickNotes.map((note) => (
                        <div key={note.id} className={`p-3 rounded-lg group transition-colors ${
                          isDarkMode
                            ? 'bg-yellow-500/10 border border-yellow-500/30 hover:bg-yellow-500/20'
                            : 'bg-yellow-50 border border-yellow-200 hover:bg-yellow-100'
                        }`}>
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {note.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                            <button 
                              onClick={() => setQuickNotes(quickNotes.filter(n => n.id !== note.id))}
                              className={`opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500 ${
                                isDarkMode ? 'text-gray-500' : 'text-gray-400'
                              }`}
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                          <p className={`text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>{note.text}</p>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center">
                        <svg className={`w-12 h-12 mx-auto mb-2 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No notes yet</p>
                        <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Start adding quick notes below</p>
                      </div>
                    )}
                  </div>

                  {/* Add Note Section */}
                  <div className={`p-3 ${
                    isDarkMode
                      ? 'border-t border-purple-500/20 bg-black/20'
                      : 'border-t border-gray-200 bg-gray-50'
                  }`}>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add a quick note..."
                        value={newNoteText}
                        onChange={(e) => setNewNoteText(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleNoteAdd();
                          }
                        }}
                        className={`flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent ${
                          isDarkMode
                            ? 'bg-white/5 border-purple-500/30 text-gray-200 placeholder-gray-500 focus:ring-purple-500'
                            : 'border-gray-300 focus:ring-[#7C3AED]'
                        }`}
                      />
                      <button
                        onClick={handleNoteAdd}
                        className={`px-3 py-2 text-white rounded-lg transition-colors flex items-center justify-center ${
                          isDarkMode
                            ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500'
                            : 'bg-[#7C3AED] hover:bg-[#6D2EC7]'
                        }`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-3 flex gap-2">
                      <button className={`flex-1 px-3 py-1.5 text-xs border rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                        isDarkMode
                          ? 'bg-white/5 border-purple-500/30 text-gray-300 hover:bg-white/10'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                        Important
                      </button>
                      <button className={`flex-1 px-3 py-1.5 text-xs border rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                        isDarkMode
                          ? 'bg-white/5 border-purple-500/30 text-gray-300 hover:bg-white/10'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Follow-up
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Greeting Section + Notes Button - Only show when no messages */}
        {messages.length === 0 && (
          <>
            <div className="max-w-4xl mx-auto mb-3 md:mb-4 flex items-end justify-between gap-4">
              <div className="flex-1">
                <p className={`text-xs md:text-sm mb-1 md:mb-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Hi there!</p>
                <h1 className={`text-2xl md:text-3xl lg:text-4xl font-semibold ${
                  isDarkMode 
                    ? 'gradient-text-dark' 
                    : 'bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] bg-clip-text text-transparent'
                }`}>
                  How can I help you?
                </h1>
              </div>
              
              {/* Notes Button - Always visible */}
              <div className="relative" ref={notesMenuRef}>
                <button 
                  onClick={() => setShowNotesMenu(!showNotesMenu)}
                  className={`shadow-md px-3 md:px-6 py-2 md:py-2.5 rounded-full text-sm md:text-base font-medium transition-all hover:shadow-lg flex-shrink-0 ${
                    isDarkMode
                      ? 'dark-card text-gray-200 hover:border-purple-500/40'
                      : 'bg-white hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  Notes
                </button>

                {/* Quick Notes Menu */}
                {showNotesMenu && (
                  <div className={`absolute right-0 bottom-full mb-2 w-80 rounded-xl shadow-xl z-50 overflow-hidden ${
                    isDarkMode 
                      ? 'dark-surface border border-purple-500/30' 
                      : 'bg-white border border-gray-200'
                  }`}>
                    {/* Header */}
                    <div className={`px-4 py-3 ${
                      isDarkMode
                        ? 'border-b border-purple-500/20 bg-gradient-to-r from-purple-600/20 to-blue-600/20'
                        : 'border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50'
                    }`}>
                      <h3 className={`text-sm font-semibold flex items-center gap-2 ${
                        isDarkMode ? 'text-gray-100' : 'text-gray-900'
                      }`}>
                        <svg className={`w-4 h-4 ${isDarkMode ? 'text-purple-400' : 'text-[#7C3AED]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Quick Notes
                      </h3>
                    </div>

                    {/* Notes List */}
                    <div className={`max-h-64 overflow-y-auto p-3 space-y-2 ${isDarkMode ? 'dark-scrollbar' : ''}`}>
                      {quickNotes.length > 0 ? (
                        quickNotes.map((note) => (
                          <div key={note.id} className={`p-3 rounded-lg group transition-colors ${
                            isDarkMode
                              ? 'bg-yellow-500/10 border border-yellow-500/30 hover:bg-yellow-500/20'
                              : 'bg-yellow-50 border border-yellow-200 hover:bg-yellow-100'
                          }`}>
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {note.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                              </p>
                              <button 
                                onClick={() => setQuickNotes(quickNotes.filter(n => n.id !== note.id))}
                                className={`opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500 ${
                                  isDarkMode ? 'text-gray-500' : 'text-gray-400'
                                }`}
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>{note.text}</p>
                          </div>
                        ))
                      ) : (
                        <div className="py-8 text-center">
                          <svg className={`w-12 h-12 mx-auto mb-2 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No notes yet</p>
                          <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Start adding quick notes below</p>
                        </div>
                      )}
                    </div>

                    {/* Add Note Section */}
                    <div className={`p-3 ${
                      isDarkMode
                        ? 'border-t border-purple-500/20 bg-black/20'
                        : 'border-t border-gray-200 bg-gray-50'
                    }`}>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Add a quick note..."
                          value={newNoteText}
                          onChange={(e) => setNewNoteText(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleNoteAdd();
                            }
                          }}
                          className={`flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent ${
                            isDarkMode
                              ? 'bg-white/5 border-purple-500/30 text-gray-200 placeholder-gray-500 focus:ring-purple-500'
                              : 'border-gray-300 focus:ring-[#7C3AED]'
                          }`}
                        />
                        <button
                          onClick={handleNoteAdd}
                          className={`px-3 py-2 text-white rounded-lg transition-colors flex items-center justify-center ${
                            isDarkMode
                              ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500'
                              : 'bg-[#7C3AED] hover:bg-[#6D2EC7]'
                          }`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>

                      {/* Quick Actions */}
                      <div className="mt-3 flex gap-2">
                        <button className={`flex-1 px-3 py-1.5 text-xs border rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                          isDarkMode
                            ? 'bg-white/5 border-purple-500/30 text-gray-300 hover:bg-white/10'
                            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                          Important
                        </button>
                        <button className={`flex-1 px-3 py-1.5 text-xs border rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                          isDarkMode
                            ? 'bg-white/5 border-purple-500/30 text-gray-300 hover:bg-white/10'
                            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Follow-up
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Conversation Starters */}
            <div className="max-w-4xl mx-auto mb-4">
              <p className={`text-xs md:text-sm mb-3 font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Conversation Starters</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {conversationStarters.map((starter, index) => (
                  <div key={index} className="relative">
                    <button
                      onClick={() => handleStarterClick(starter)}
                      onMouseEnter={() => setHoveredStarter(index)}
                      onMouseLeave={() => setHoveredStarter(null)}
                      className={`w-full rounded-xl px-4 py-3 text-sm transition-all text-left flex items-center ${
                        isDarkMode
                          ? 'dark-card hover:border-purple-500/40'
                          : 'bg-white hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 hover:-translate-y-0.5'
                      }`}
                    >
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap ${
                        isDarkMode ? starter.darkColor : starter.color
                      }`}>
                        <span>{starter.emoji}</span>
                        <span>{starter.badge}</span>
                      </span>
                    </button>
                    
                    {/* Tooltip */}
                    {hoveredStarter === index && (
                      <div className={`absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs whitespace-pre-line pointer-events-none shadow-lg min-w-[200px] max-w-xs ${
                        isDarkMode 
                          ? 'bg-gray-800 text-gray-200 border border-purple-500/30' 
                          : 'bg-gray-900 text-white'
                      }`}>
                        {starter.text}
                        <div className={`absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent ${
                          isDarkMode ? 'border-t-gray-800' : 'border-t-gray-900'
                        }`}></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Input Container with Shimmer Border */}
        <div className="max-w-4xl mx-auto relative">
          <div 
            className={`rounded-xl md:rounded-2xl shadow-lg p-3 md:p-4 transition-all ${
              isDarkMode
                ? isFocused 
                  ? 'dark-input-shimmer-border dark-glow-purple' 
                  : 'dark-card hover:border-purple-500/40'
                : isFocused 
                  ? 'input-shimmer-border bg-white' 
                  : 'bg-white hover:shadow-xl'
            }`}
            style={isFocused && !isDarkMode ? {
              boxShadow: '0 0 0 1px rgba(124, 58, 237, 0.1), 0 0 30px rgba(124, 58, 237, 0.15), 0 10px 40px rgba(124, 58, 237, 0.1)'
            } : {}}
          >
            {/* Input Field */}
            <div className="mb-2 md:mb-3">
              <input
                type="text"
                placeholder="Type your message"
                className={`w-full outline-none text-sm md:text-base ${
                  isDarkMode
                    ? 'bg-transparent text-gray-100 placeholder-gray-500'
                    : 'text-gray-700 placeholder-gray-400'
                }`}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                ref={inputRef}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between gap-2">
              {/* Left: Action Buttons */}
              <div className="flex items-center gap-1">
                {/* Attach File Button - Now directly visible */}
                <div className="relative" ref={inputMenuRef}>
                  <button 
                    onClick={() => setIsInputMenuOpen(!isInputMenuOpen)}
                    className={`p-2 rounded-lg transition-colors ${
                      isDarkMode
                        ? 'text-gray-400 hover:text-purple-400 hover:bg-white/10'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    }`}
                    title="Attach file"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                  </button>

                  {/* Attach File Menu */}
                  {isInputMenuOpen && expandedMenuItem === null && (
                    <div className={`absolute left-0 bottom-full mb-2 w-56 rounded-lg shadow-xl py-2 z-50 ${
                      isDarkMode 
                        ? 'dark-surface border border-purple-500/30' 
                        : 'bg-white border border-gray-200'
                    }`}>
                      <button className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-3 ${
                        isDarkMode 
                          ? 'text-gray-300 hover:bg-white/10' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Upload document
                      </button>
                      <button className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-3 ${
                        isDarkMode 
                          ? 'text-gray-300 hover:bg-white/10' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Upload image
                      </button>
                      <button className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-3 ${
                        isDarkMode 
                          ? 'text-gray-300 hover:bg-white/10' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        Attach from URL
                      </button>
                    </div>
                  )}
                </div>

                {/* Translate Button - Now directly visible */}
                <button 
                  onClick={() => {
                    if (messages.length > 0) {
                      setIsSelectionMode(true);
                      setSelectionAction('translate');
                    }
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'text-gray-400 hover:text-purple-400 hover:bg-white/10'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  } ${messages.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  title="Translate"
                  disabled={messages.length === 0}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                </button>

                {/* Summarize Button - Now directly visible */}
                <button 
                  onClick={() => {
                    if (messages.length > 0) {
                      setIsSelectionMode(true);
                      setSelectionAction('summarize');
                    }
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'text-gray-400 hover:text-purple-400 hover:bg-white/10'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  } ${messages.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  title="Summarize"
                  disabled={messages.length === 0}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </button>
              </div>



              {/* Right: Primary Controls */}
              <div className="flex items-center gap-3">
                {/* Microphone Icon */}
                <button className={`transition-colors ${
                  isDarkMode 
                    ? 'text-gray-400 hover:text-purple-400' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </button>

                {/* Send Button */}
                <button 
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                    isDarkMode
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500'
                      : 'bg-gray-100 hover:bg-[#7C3AED] hover:text-white text-gray-500'
                  }`}
                  onClick={handleSend}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Copyright - Full Width */}
      <div className={`py-3 px-4 text-center border-t ${
        isDarkMode 
          ? 'border-purple-500/20 bg-[#0F1429]/80' 
          : 'border-gray-200 bg-white'
      }`}>
        <p className={`text-xs ${
          isDarkMode 
            ? 'text-gray-400' 
            : 'text-gray-500'
        }`}>
          Todos los derechos reservados a FuelX IX Agent Assist with the Calissc Privacy Notice
        </p>
      </div>
    </div>
  );
}