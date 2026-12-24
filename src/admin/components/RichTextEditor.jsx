import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Heading2,
  Heading3,
  Link as LinkIcon,
  RemoveFormatting,
  Code,
} from "lucide-react";

export default function RichTextEditor({ value = "", onChange, placeholder = "Write content here..." }) {
  const editorRef = useRef(null);
  const [htmlMode, setHtmlMode] = useState(false);

  useEffect(() => {
    if (!htmlMode && editorRef.current && editorRef.current.innerHTML !== (value || "")) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value, htmlMode]);

  const exec = (cmd, arg = null) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    if (editorRef.current) {
      onChange?.(editorRef.current.innerHTML);
    }
  };

  const addLink = () => {
    const url = window.prompt("Enter URL (https://...):");
    if (url) exec("createLink", url);
  };

  const btnClass =
    "p-1.5 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors";

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden focus-within:border-[#465FFF] focus-within:ring-2 focus-within:ring-[#465FFF]/15 transition-all">
      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-gray-200 bg-gray-50/80 px-2.5 py-1.5">
        <div className="flex flex-wrap items-center gap-0.5">
          {!htmlMode && (
            <>
              <button type="button" onClick={() => exec("bold")} className={btnClass} title="Bold">
                <Bold className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => exec("italic")} className={btnClass} title="Italic">
                <Italic className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => exec("underline")} className={btnClass} title="Underline">
                <Underline className="h-4 w-4" />
              </button>
              <span className="mx-1 h-4 w-px bg-gray-200" />
              <button type="button" onClick={() => exec("formatBlock", "H2")} className={btnClass} title="Heading 2">
                <Heading2 className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => exec("formatBlock", "H3")} className={btnClass} title="Heading 3">
                <Heading3 className="h-4 w-4" />
              </button>
              <span className="mx-1 h-4 w-px bg-gray-200" />
              <button type="button" onClick={() => exec("insertUnorderedList")} className={btnClass} title="Bullet List">
                <List className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => exec("insertOrderedList")} className={btnClass} title="Numbered List">
                <ListOrdered className="h-4 w-4" />
              </button>
              <button type="button" onClick={addLink} className={btnClass} title="Insert Link">
                <LinkIcon className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => exec("removeFormat")} className={btnClass} title="Clear Formatting">
                <RemoveFormatting className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => setHtmlMode((m) => !m)}
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
            htmlMode ? "bg-[#465FFF] text-white" : "text-gray-600 hover:bg-gray-200/70"
          }`}
          title="Toggle HTML source"
        >
          <Code className="h-3.5 w-3.5" />
          {htmlMode ? "Visual" : "HTML"}
        </button>
      </div>

      {htmlMode ? (
        <textarea
          value={value || ""}
          onChange={(e) => onChange?.(e.target.value)}
          rows={6}
          className="w-full p-3 font-mono text-xs text-gray-800 outline-none resize-y"
          placeholder={placeholder}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => onChange?.(e.currentTarget.innerHTML)}
          data-placeholder={placeholder}
          className="min-h-[140px] max-h-[320px] overflow-y-auto p-3.5 text-sm leading-relaxed text-gray-800 outline-none [&_h2]:text-lg [&_h2]:font-bold [&_h2]:my-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-[#465FFF] [&_a]:underline empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400"
        />
      )}
    </div>
  );
}
