"use client";
import { useEffect, useRef, useState } from "react";
import {
  FileImage,
  FileSpreadsheet,
  FileText,
  SquareArrowUpExit,
  X,
} from "lucide-react";
import Heading from "../component/Heading";
import Button from "../component/Button";

const ALLOWED_EXTENSIONS = new Set([
  "pdf",
  "jpg",
  "jpeg",
  "png",
  "tiff",
  "tif",
  "xlsx",
  "xls",
  "csv",
]);

const MIME_TO_EXT = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/tiff": "tiff",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
  "application/vnd.ms-excel": "xls",
  "text/csv": "csv",
};

const IMAGE_EXTENSIONS = new Set(["jpg", "jpeg", "png", "tiff", "tif"]);

const FILE_TYPE_STYLES = {
  pdf: {
    container: "bg-red-50",
    icon: "text-red-600",
    badge: "bg-red-100 text-red-700 border-red-200",
    Icon: FileText,
  },
  excel: {
    container: "bg-emerald-50",
    icon: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Icon: FileSpreadsheet,
  },
  csv: {
    container: "bg-blue-50",
    icon: "text-blue-600",
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    Icon: FileSpreadsheet,
  },
  image: {
    container: "bg-slate-50",
    icon: "text-slate-600",
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    Icon: FileImage,
  },
};

const getFileMeta = (file) => {
  const nameParts = file.name.split(".");
  const rawExt = nameParts.length > 1 ? nameParts.pop().toLowerCase() : "";
  const ext = ALLOWED_EXTENSIONS.has(rawExt)
    ? rawExt
    : MIME_TO_EXT[file.type] || "";

  if (!ext) return null;

  if (IMAGE_EXTENSIONS.has(ext)) {
    return { kind: "image", label: ext === "tif" ? "TIFF" : ext.toUpperCase() };
  }
  if (ext === "pdf") {
    return { kind: "pdf", label: "PDF" };
  }
  if (ext === "xlsx" || ext === "xls") {
    return { kind: "excel", label: ext.toUpperCase() };
  }
  if (ext === "csv") {
    return { kind: "csv", label: "CSV" };
  }
  return null;
};

const Upload = () => {
  const fileInputRef = useRef(null);
  const previewsRef = useRef([]);
  const idCounterRef = useRef(0);
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    previewsRef.current = previews;
  }, [previews]);

  useEffect(() => {
    return () => {
      previewsRef.current.forEach((item) => {
        if (item.url) URL.revokeObjectURL(item.url);
      });
    };
  }, []);

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleBoxClick();
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    const nextPreviews = files.reduce((acc, file) => {
      const meta = getFileMeta(file);
      if (!meta) return acc;
      acc.push({
        id: `${Date.now()}-${idCounterRef.current++}`,
        url: meta.kind === "image" ? URL.createObjectURL(file) : null,
        name: file.name,
        kind: meta.kind,
        label: meta.label,
        previewError: false,
      });
      return acc;
    }, []);

    e.target.value = "";
    if (!nextPreviews.length) return;
    setPreviews((prev) => [...prev, ...nextPreviews]);
  };

  const handlePreviewError = (id) => {
    setPreviews((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, previewError: true } : item
      )
    );
  };

  const handleRemove = (e, id) => {
    e.stopPropagation();
    const target = previewsRef.current.find((item) => item.id === id);
    if (target?.url) URL.revokeObjectURL(target.url);
    setPreviews((prev) => prev.filter((item) => item.id !== id));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClear = (e) => {
    e?.stopPropagation();
    previewsRef.current.forEach((item) => {
      if (item.url) URL.revokeObjectURL(item.url);
    });
    setPreviews([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-3">
      <div
        tabIndex={0}
        role="button"
        onClick={handleBoxClick}
        onKeyDown={handleKeyDown}
        className="group relative w-full border-dashed border-2 bg-[#FFFFFF] rounded-xl border-[#9CA3AF] px-4 py-6 sm:py-8 text-center cursor-pointer transition-all duration-200 hover:border-[#2563EB] hover:bg-blue-50/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:border-[#2563EB]"
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,.tiff,.tif,.xlsx,.xls,.csv"
          onChange={handleFileChange}
          className="hidden"
        />

        {previews.length > 0 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {previews.map((item) => {
                const style = FILE_TYPE_STYLES[item.kind] || FILE_TYPE_STYLES.image;
                const Icon = style.Icon;
                const showImage = item.kind === "image" && item.url && !item.previewError;

                return (
                  <div
                    key={item.id}
                    onClick={(e) => e.stopPropagation()}
                    className="relative rounded-lg border border-gray-200 bg-white overflow-hidden shadow-xs cursor-default"
                  >
                    {showImage ? (
                      <div className="relative h-28 sm:h-32 w-full bg-gray-50">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.url}
                          alt={item.name || "Selected preview"}
                          onError={() => handlePreviewError(item.id)}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-wide bg-black/65 text-white">
                          {item.label}
                        </span>
                      </div>
                    ) : (
                      <div
                        className={`h-28 sm:h-32 w-full flex flex-col items-center justify-center gap-2 px-3 ${style.container}`}
                      >
                        <Icon className={`w-9 h-9 ${style.icon}`} />
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border ${style.badge}`}
                        >
                          {item.label}
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={(e) => handleRemove(e, item.id)}
                      aria-label={`Remove ${item.name || "file"}`}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/90 text-gray-600 shadow-xs hover:text-red-600 hover:bg-red-50 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <p
                      title={item.name}
                      className="px-2 py-1.5 text-xs font-medium text-[#111827] truncate border-t border-gray-100 text-left"
                    >
                      {item.name}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="text-xs sm:text-sm text-[#6B7280]">
              Click to add more files
            </p>
          </div>
        ) : (
          <>
            <SquareArrowUpExit className="mx-auto w-8 h-8 sm:w-9 sm:h-9 text-[#374151] transition-all duration-200 group-hover:text-[#2563EB] group-hover:-translate-y-0.5" />
            <Heading
              text="Multi-file Upload Dropzone"
              as="h2"
              className="text-[#111827] text-base sm:text-lg font-bold pt-2.5 pb-1"
            />
            <p className="text-[#6B7280] text-sm sm:text-base font-normal">
              Click to select PDF, JPG, PNG, TIFF, XLSX, XLS, or CSV files
            </p>
          </>
        )}
      </div>

      {previews.length > 0 && (
        <div className="flex justify-center">
          <Button
            text="Upload"
            onClick={handleClear}
            className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold py-2.5 px-6 text-sm sm:text-base rounded-lg shadow-sm hover:shadow"
          />
        </div>
      )}
    </div>
  );
};

export default Upload;
