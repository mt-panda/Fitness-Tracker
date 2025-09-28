export interface colorScheme {
  primary: string;
  secondary: string;
  background: string;
  textPrimary: string;
  textSecondary: string;
  focus: string;
}

export const lightColorScheme: colorScheme = {
  primary: "#FF6B6B",      
  secondary: "#4ECDC4",    
  background: "#FDFDFD",   
  textPrimary: "#1A1A1A",  
  textSecondary: "#4E4E4E",
  focus: "#FFD93D",        
}

export const darkColorScheme: colorScheme = {
  primary: "#FF6B6B",
  secondary: "#4ECDC4",    
  background: "#1A1A2E",   
  textPrimary: "#FFFFFF",  
  textSecondary: "#A7A7A7",
  focus: "#FFD93D",        
}