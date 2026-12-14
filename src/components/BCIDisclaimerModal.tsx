import { useEffect, useState } from "react";

const STORAGE_KEY = "bci_disclaimer_accepted";

const BCIDisclaimerModal = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [declined, setDeclined] = useState<boolean>(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "true") {
        setIsOpen(false);
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    const handleOpen = () => {
      setDeclined(false);
      setIsOpen(true);
    };

    window.addEventListener("open-bci-disclaimer", handleOpen);
    return () => window.removeEventListener("open-bci-disclaimer", handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleAccept = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage access errors
    }
    setDeclined(false);
    setIsOpen(false);
  };

  const handleDecline = () => {
    setDeclined(true);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-disclaimer-title"
    >
      <div className="w-full max-w-2xl rounded-lg bg-white text-slate-900 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <h2
          id="bci-disclaimer-title"
          className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-3"
        >
          Disclaimer &amp; Confirmation
        </h2>

        <p className="text-sm text-slate-700 leading-relaxed mb-4">
          As per the rules of the Bar Council of India, advocates are not
          permitted to solicit work or advertise. By clicking on{" "}
          <strong>&ldquo;I Agree&rdquo;</strong> below, you acknowledge and
          confirm that:
        </p>

        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 leading-relaxed mb-5">
          <li>
            You are seeking information relating to{" "}
            <strong>Sagar Law Associates</strong> of your own accord and for
            your own informational use.
          </li>
          <li>
            There has been no form of advertisement, personal communication,
            solicitation, invitation, or inducement of any sort whatsoever from{" "}
            <strong>Sagar Law Associates</strong> or any of its members to
            solicit work through this website.
          </li>
          <li>
            Any information obtained or downloaded from this website is
            completely at your own volition, and any transmission, receipt, or
            use of this site does not create an advocate-client relationship.
          </li>
          <li>
            The contents of this website are strictly for informational purposes
            and should not be construed as legal advice.
          </li>
        </ul>

        {declined && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-3 mb-4">
            Access to this website requires acknowledging the Bar Council of
            India disclaimer above. You may close this browser tab if you do not
            wish to proceed.
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-end pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={handleDecline}
            className="px-5 py-2.5 text-sm font-medium rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            I Disagree
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-5 py-2.5 text-sm font-semibold rounded-md bg-slate-900 text-white hover:bg-slate-800 transition-colors"
          >
            I Agree
          </button>
        </div>
      </div>
    </div>
  );
};

export default BCIDisclaimerModal;
