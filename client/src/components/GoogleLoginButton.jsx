import { useEffect, useRef } from "react";

const GOOGLE_SCRIPT = "https://accounts.google.com/gsi/client";

function loadGoogleScript() {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${GOOGLE_SCRIPT}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = GOOGLE_SCRIPT;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google login."));
    document.body.appendChild(script);
  });
}

function GoogleLoginButton({ onSuccess, onError }) {
  const buttonRef = useRef(null);
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) {
      onError?.(new Error("Google client ID is missing."));
      return;
    }

    let canceled = false;

    loadGoogleScript()
      .then(() => {
        if (canceled) return;
        if (!window.google || !buttonRef.current) return;

        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response.credential) {
              onSuccess?.(response.credential);
            } else {
              onError?.(new Error("Google login failed."));
            }
          },
          scope: "openid email profile"
        });

        window.google.accounts.id.renderButton(buttonRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "pill",
          width: buttonRef.current.offsetWidth
        });
      })
      .catch((error) => {
        if (!canceled) {
          onError?.(error);
        }
      });

    return () => {
      canceled = true;
    };
  }, [clientId, onError, onSuccess]);

  return <div ref={buttonRef} className="w-full" />;
}

export default GoogleLoginButton;
