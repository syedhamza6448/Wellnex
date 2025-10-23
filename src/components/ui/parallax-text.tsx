import { useRef, useEffect } from 'react';

interface ParallaxTextProps {
  children: React.ReactNode;
  baseVelocity?: number;
  className?: string;
}

const ParallaxText = ({ children, baseVelocity = 5, className = '' }: ParallaxTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;

    let animationFrameId: number;
    let xPos = 0;

    const animate = () => {
      if (!containerRef.current || !textRef.current) return;

      xPos += baseVelocity;
      if (xPos > textRef.current.offsetWidth) {
        xPos = 0;
      }

      containerRef.current.style.transform = `translate3d(${-xPos}px, 0, 0)`;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [baseVelocity]);

  return (
    <div className="relative flex overflow-hidden">
      <div ref={containerRef} className="whitespace-nowrap flex">
        <div ref={textRef} className={`${className} mr-8`}>
          {children}
        </div>
        <div className={`${className} mr-8`}>{children}</div>
        <div className={`${className} mr-8`}>{children}</div>
      </div>
    </div>
  );
};

export default ParallaxText;