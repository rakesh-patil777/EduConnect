"use client";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        window.getComputedStyle(target).cursor === 'pointer';
        
      setIsHovering(isClickable);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="hidden md:block pointer-events-none z-[9999]">
       {/* Small fast tracking center dot */}
       <div 
         className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none transition-transform duration-75 ease-out shadow-sm"
         style={{ 
           transform: `translate(${position.x - 4}px, ${position.y - 4}px) scale(${isHovering ? 0 : 1})`,
           opacity: position.x === -100 ? 0 : 1
         }}
       />
       {/* Beautiful glowing trail ring */}
       <div 
         className={`fixed top-0 left-0 rounded-full pointer-events-none transition-all duration-300 ease-out backdrop-blur-[1px]
         ${isHovering ? 'w-12 h-12 bg-primary/20 border border-primary/50' : 'w-8 h-8 border-2 border-primary/30 bg-transparent'}`}
         style={{ 
           transform: `translate(${position.x - (isHovering ? 24 : 16)}px, ${position.y - (isHovering ? 24 : 16)}px)`,
           opacity: position.x === -100 ? 0 : 1,
         }}
       />
    </div>
  );
}
