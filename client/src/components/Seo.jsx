import { useEffect } from "react";
import { APP_NAME, DEFAULT_DESCRIPTION } from "../config/appConfig.js";

const ensureMeta = (name) => {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  return tag;
};

const removeMeta = (name) => {
  const tag = document.querySelector(`meta[name="${name}"]`);
  if (tag) {
    tag.remove();
  }
};

function Seo({ title, description, noIndex = false, structuredData }) {
  useEffect(() => {
    const metaTitle = title || APP_NAME;
    const metaDescription = description || DEFAULT_DESCRIPTION;

    document.title = metaTitle;
    ensureMeta("description").setAttribute("content", metaDescription);

    if (noIndex) {
      ensureMeta("robots").setAttribute("content", "noindex, nofollow");
    } else {
      removeMeta("robots");
    }

    const existing = document.getElementById("structured-data");
    if (existing) {
      existing.remove();
    }

    if (structuredData) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "structured-data";
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const cleanup = document.getElementById("structured-data");
      if (cleanup) cleanup.remove();
      if (noIndex) {
        removeMeta("robots");
      }
    };
  }, [title, description, noIndex, structuredData]);

  return null;
}

export default Seo;
