import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { X } from "lucide-react";

type InlineEditFieldProps = {
  value: string;
  onSave: (value: string) => void;
  onCancel?: () => void;
  inputClassName?: string;
  viewClassName?: string;
  renderView: (value: string, onStartEdit: () => void) => ReactNode;
  multiline?: boolean;
  rows?: number;
};

export function InlineEditField({
  value,
  onSave,
  onCancel,
  inputClassName = "flex-1 px-2 py-1 text-sm font-semibold bg-white border border-gray-200 rounded outline-none",
  viewClassName,
  renderView,
  multiline = false,
  rows = 3,
}: InlineEditFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const handleSave = () => {
    if (draft.trim()) {
      onSave(draft);
    } else {
      setDraft(value);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(value);
    setIsEditing(false);
    onCancel?.();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (!multiline || !event.shiftKey)) {
      event.preventDefault();
      handleSave();
    }
    if (event.key === "Escape") {
      handleCancel();
    }
  };

  if (isEditing) {
    if (multiline) {
      return (
        <div className="bg-white p-3 rounded-xl shadow-sm border border-blue-400 z-10">
          <textarea
            autoFocus
            className={inputClassName}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            rows={rows}
          />
        </div>
      );
    }

    return (
      <input
        autoFocus
        className={inputClassName}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
      />
    );
  }

  return <div className={viewClassName}>{renderView(value, () => setIsEditing(true))}</div>;
}

type InlineAddFormProps = {
  placeholder: string;
  submitLabel: string;
  onSubmit: (value: string) => void;
  onCancel: () => void;
  multiline?: boolean;
  rows?: number;
  containerClassName?: string;
  inputClassName?: string;
};

export function InlineAddForm({
  placeholder,
  submitLabel,
  onSubmit,
  onCancel,
  multiline = false,
  rows = 2,
  containerClassName = "bg-white p-3 rounded-xl border border-gray-200 shadow-sm",
  inputClassName = "w-full text-sm outline-none resize-none",
}: InlineAddFormProps) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit(value);
      setValue("");
    } else {
      onCancel();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key === "Enter" && (!multiline || !event.shiftKey)) {
      event.preventDefault();
      handleSubmit();
    }
    if (event.key === "Escape") {
      onCancel();
    }
  };

  return (
    <div className={containerClassName}>
      {multiline ? (
        <textarea
          autoFocus
          className={inputClassName}
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={rows}
        />
      ) : (
        <input
          autoFocus
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-blue-500 transition-colors"
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      )}
      <div className="flex items-center gap-2 mt-2">
        <button
          type="button"
          onClick={handleSubmit}
          className="bg-[#111] text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-black"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
