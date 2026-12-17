"use client";
import { useEffect, useState } from "react";

// Types and deletes each word in turn, with a blinking cursor
export default function TypingText({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }
    const word = words[index % words.length];
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex(index + 1);
    } else {
      timer = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 40 : 80
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className="inline-block min-h-[1.75rem]">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret" />
      </span>
    </span>
  );
}
