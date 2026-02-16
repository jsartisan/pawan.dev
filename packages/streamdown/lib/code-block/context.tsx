import { createContext, useContext } from "react";

interface CodeBlockContextType {
  code: string;
  showLineNumbers: boolean;
  setShowLineNumbers: (show: boolean) => void;
}

export const CodeBlockContext = createContext<CodeBlockContextType>({
  code: "",
  showLineNumbers: false,
  setShowLineNumbers: () => {},
});

export const useCodeBlockContext = () => useContext(CodeBlockContext);
