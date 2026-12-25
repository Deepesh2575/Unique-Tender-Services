"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function WebsiteLanguageToggle() {
  const pathname = usePathname();
  const [language, setLanguage] = useState("en");
  const [isTranslating, setIsTranslating] = useState(false);
  const originalTextRef = useRef(new Map());
  const originalAttributesRef = useRef(new Map());

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("uts-language");
    if (savedLanguage === "hi") {
      setLanguage("hi");
      switchToHindi();
    }
  }, [pathname]);

  function collectTextNodes() {
    const root = document.querySelector("body");
    if (!root) {
      return [];
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];

    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = node.textContent?.trim();
      if (
        text &&
        text.length > 1 &&
        !node.parentElement?.closest(
          "script, style, noscript, .brand-logo, .language-toggle",
        )
      ) {
        nodes.push(node);
      }
    }

    return nodes;
  }

  async function translateText(text) {
    const params = new URLSearchParams({
      q: text,
      langpair: "en|hi",
    });
    const response = await fetch(
      `https://api.mymemory.translated.net/get?${params.toString()}`,
    );

    if (!response.ok) {
      throw new Error("Translation service unavailable.");
    }

    const data = await response.json();
    return data?.responseData?.translatedText?.trim() || text;
  }

  async function switchToHindi() {
    if (isTranslating) {
      return;
    }

    setIsTranslating(true);
    const nodes = collectTextNodes();

    try {
      for (const node of nodes) {
        const original = node.textContent?.trim();
        if (!original) {
          continue;
        }

        if (!originalTextRef.current.has(node)) {
          originalTextRef.current.set(node, original);
        }

        if (original !== originalTextRef.current.get(node)) {
          continue;
        }

        const translated = await translateText(original);
        node.textContent = translated;
      }

      const translatableElements = document.querySelectorAll(
        "input[placeholder], textarea[placeholder]",
      );

      for (const element of translatableElements) {
        const placeholder = element.getAttribute("placeholder");
        if (!placeholder) {
          continue;
        }

        if (!originalAttributesRef.current.has(element)) {
          originalAttributesRef.current.set(element, placeholder);
        }

        element.setAttribute(
          "placeholder",
          await translateText(originalAttributesRef.current.get(element)),
        );
      }

      document.documentElement.lang = "hi";
      document.body.classList.add("site-hindi");
      setLanguage("hi");
      window.localStorage.setItem("uts-language", "hi");
    } finally {
      setIsTranslating(false);
    }
  }

  function switchToEnglish() {
    for (const [node, original] of originalTextRef.current.entries()) {
      if (node.isConnected) {
        node.textContent = original;
      }
    }

    for (const [element, original] of originalAttributesRef.current.entries()) {
      if (element.isConnected) {
        element.setAttribute("placeholder", original);
      }
    }

    document.documentElement.lang = "en";
    document.body.classList.remove("site-hindi");
    setLanguage("en");
    window.localStorage.setItem("uts-language", "en");
  }

  return (
    <button
      className="language-toggle"
      type="button"
      disabled={isTranslating}
      aria-label={
        language === "en"
          ? "Translate entire website to Hindi"
          : "Switch entire website to English"
      }
      onClick={() => {
        if (language === "en") {
          switchToHindi();
        } else {
          switchToEnglish();
        }
      }}
    >
      <span className={language === "en" ? "active" : ""}>EN</span>
      <i aria-hidden="true" />
      <span className={language === "hi" ? "active" : ""}>हिं</span>
    </button>
  );
}
