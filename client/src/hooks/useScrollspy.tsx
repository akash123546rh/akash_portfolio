import { useState, useEffect } from "react";

export function useScrollspy(ids: string[], offset: number = 0) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const listener = () => {
      const scrollPosition = window.scrollY + offset;
      
      const elements = ids.map((id) => {
        const element = document.getElementById(id);
        if (!element) return { id, top: 0, bottom: 0 };
        
        const rect = element.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        return {
          id,
          top,
          bottom: top + rect.height
        };
      });
      
      // Find the section that is currently visible
      for (let i = elements.length - 1; i >= 0; i--) {
        const { id, top, bottom } = elements[i];
        
        // Check if section is in view
        if (scrollPosition >= top && scrollPosition < bottom) {
          setActiveId(id);
          return;
        }
      }
      
      // If no section is active, default to the first one
      setActiveId(elements[0]?.id || null);
    };
    
    listener(); // Call once to initialize
    window.addEventListener("scroll", listener);
    window.addEventListener("resize", listener);
    
    return () => {
      window.removeEventListener("scroll", listener);
      window.removeEventListener("resize", listener);
    };
  }, [ids, offset]);
  
  return activeId;
}
