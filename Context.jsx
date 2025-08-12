import { createContext, useEffect, useState } from "react";
import runChat from "../config/gemini";

const Context = createContext();

const ContextProvider = (props) => {
  const [aiResponse, setAiResponse] = useState("");

  const onSent = async (prompt) => {
    const response = await runChat(prompt);
    console.log("AI Response:", response);
    setAiResponse(response);
  };

  useEffect(() => {
    onSent("What is react js");
  }, []);

  const contextValue = {
    onSent,
    aiResponse, // now other components can use it
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
