import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      if (followerRef.current) {
        // Slight delay for follower via JS if wanted, but standard translate works
        followerRef.current.style.left = `${e.clientX}px`;
        followerRef.current.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactable = target.closest('[data-cursor]');
      
      if (interactable && cursorRef.current && followerRef.current) {
        document.body.classList.add('cursor-hover');
        const text = interactable.getAttribute('data-cursor') || '';
        if (text) {
          cursorRef.current.classList.add('cursor-hover-text');
          cursorRef.current.setAttribute('data-cursor-text', text);
        }
      } else {
        document.body.classList.remove('cursor-hover');
        if (cursorRef.current) {
          cursorRef.current.classList.remove('cursor-hover-text');
        }
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden md:block"></div>
      <div ref={followerRef} className="custom-cursor-follower hidden md:block"></div>
    </>
  );
}
