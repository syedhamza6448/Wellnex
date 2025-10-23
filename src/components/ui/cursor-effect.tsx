import { useEffect, useState } from 'react';

const CursorEffect = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a'
      );
    };

    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  return (
    <>
      <div 
        className="hidden md:block fixed pointer-events-none z-[999]"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div className={`absolute -translate-x-1/2 -translate-y-1/2 ${
          isPointer ? 'scale-150' : 'scale-100'
        } transition-transform duration-200`}>
          <div className="relative">
            {/* Main cursor */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 h-1 w-1 bg-primary rounded-full" />
            
            {/* Outer ring */}
            <div className={`absolute -translate-x-1/2 -translate-y-1/2 h-5 w-5 rounded-full border border-primary/50 
              ${isPointer ? 'scale-150 opacity-0' : 'scale-100 opacity-100'} transition-all duration-200`} />
            
            {/* Trailing effect */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-primary/5 animate-ping" />
          </div>
        </div>
      </div>
    </>
  );
};

export default CursorEffect;