"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LuDownload, LuExternalLink, LuFileText, LuX } from "react-icons/lu";
import { cv } from "@/data/profile";

/**
 * "My CV" button. Opens a preview of the PDF in a modal first; the download
 * button lives inside the preview. Browsers without a built-in PDF viewer
 * (most phones) get a short card with Open / Download instead of a blank frame.
 */
export default function CvButton({
  className = "",
  style,
  children,
  magnetic = false,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  magnetic?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [viewer, setViewer] = useState(true);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();

  useEffect(() => {
    setMounted(true);
    // false on Android Chrome and other browsers that can't show a PDF inline
    if (navigator.pdfViewerEnabled === false) setViewer(false);
  }, []);

  const show = () => {
    setOpen(true);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={show}
        className={className}
        style={style}
        aria-haspopup="dialog"
        {...(magnetic && { "data-magnetic": "" })}
      >
        {children}
      </button>

      {/* Portalled to <body>: the nav's wrapper is pointer-events:none, which a
          dialog rendered inside it would inherit, making its buttons unclickable. */}
      {mounted &&
        createPortal(
          <dialog
            ref={ref}
            aria-labelledby={titleId}
            className="cv-dialog"
            onClose={() => setOpen(false)}
            // a click on the backdrop lands on the <dialog> itself
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="flex h-full flex-col">
              <header className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
                <LuFileText
                  aria-hidden
                  className="size-4 shrink-0 text-muted"
                />
                <h2
                  id={titleId}
                  className="mr-auto truncate text-sm font-medium"
                >
                  My CV <span className="text-dim">· PDF</span>
                </h2>
                <a
                  href={cv.path}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-sm max-sm:!hidden"
                >
                  <LuExternalLink aria-hidden className="size-3.5" /> Open
                </a>
                <a
                  href={cv.path}
                  download={cv.downloadName}
                  className="btn btn-sm btn-solid"
                >
                  <LuDownload aria-hidden className="size-3.5" /> Download
                </a>
                <button
                  type="button"
                  onClick={close}
                  className="icon-btn !size-9"
                  aria-label="Close preview"
                >
                  <LuX aria-hidden className="no-spin size-4" />
                </button>
              </header>

              <div className="relative min-h-0 flex-1 bg-elev">
                {open &&
                  (viewer ? (
                    <iframe
                      src={`${cv.path}#view=FitH&toolbar=0&navpanes=0`}
                      title="CV preview"
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
                      <LuFileText aria-hidden className="size-10 text-dim" />
                      <p className="max-w-xs text-sm text-muted">
                        Your browser can&apos;t show PDFs inline. Open it in a
                        new tab or download it.
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        <a
                          href={cv.path}
                          target="_blank"
                          rel="noopener"
                          className="btn btn-sm"
                        >
                          <LuExternalLink aria-hidden className="size-3.5" />{" "}
                          Open
                        </a>
                        <a
                          href={cv.path}
                          download={cv.downloadName}
                          className="btn btn-sm btn-solid"
                        >
                          <LuDownload aria-hidden className="size-3.5" />{" "}
                          Download
                        </a>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
