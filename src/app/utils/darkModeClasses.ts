// Dark Mode Class Utility Helper

export const getDarkModeClasses = (isDarkMode: boolean) => ({
  // Backgrounds
  bgPrimary: isDarkMode ? 'bg-gradient-to-br from-[#0A0E27] via-[#1A1F3A] to-[#0F1429]' : 'bg-[#F8F9FA]',
  bgCard: isDarkMode ? 'dark-card' : 'bg-white',
  bgSurface: isDarkMode ? 'dark-surface' : 'bg-white',
  bgInput: isDarkMode ? 'dark-card' : 'bg-white',
  
  // Text colors
  textPrimary: isDarkMode ? 'text-white' : 'text-gray-900',
  textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-700',
  textMuted: isDarkMode ? 'text-gray-400' : 'text-gray-500',
  textPlaceholder: isDarkMode ? 'placeholder-gray-500' : 'placeholder-gray-400',
  
  // Borders
  borderPrimary: isDarkMode ? 'border-purple-500/30' : 'border-gray-200',
  borderLight: isDarkMode ? 'border-purple-500/20' : 'border-gray-100',
  borderDivider: isDarkMode ? 'border-purple-500/20' : 'border-gray-200',
  
  // Hover states
  hoverBg: isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100',
  hoverBgLight: isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50',
  
  // Buttons
  btnPrimary: isDarkMode 
    ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white'
    : 'bg-[#7C3AED] hover:bg-[#6D2EC7] text-white',
  
  btnSecondary: isDarkMode
    ? 'dark-card text-gray-200 hover:border-purple-500/40'
    : 'bg-gray-100 hover:bg-gray-200 text-gray-700',
    
  // Dropdowns/Menus
  menu: isDarkMode 
    ? 'dark-surface border border-purple-500/30' 
    : 'bg-white border border-gray-200',
    
  menuItem: isDarkMode
    ? 'text-gray-300 hover:bg-white/10'
    : 'text-gray-700 hover:bg-gray-100',
    
  // Special elements
  gradientText: isDarkMode 
    ? 'gradient-text-dark' 
    : 'bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] bg-clip-text text-transparent',
    
  inputShimmer: isDarkMode
    ? 'dark-input-shimmer-border dark-glow-purple'
    : 'input-shimmer-border bg-white',
});
