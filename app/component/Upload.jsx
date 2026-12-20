"use client";
import { useEffect, useRef, useState } from "react";
import { SquareArrowUpExit, X } from "lucide-react";
import Heading from "../component/Heading";
import Button from "../component/Button";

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
      previewsRef.current.forEach((item) => URL.revokeObjectURL(item.url));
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
    const files = Array.from(e.target.files || []).filter((file) =>
      file.type.startsWith("image/")
    );
    if (!files.length) return;
    const nextPreviews = files.map((file) => ({
      id: `${Date.now()}-${idCounterRef.current++}`,
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    setPreviews((prev) => [...prev, ...nextPreviews]);
    e.target.value = "";
  };

  const handleRemove = (e, id) => {
    e.stopPropagation();
    const target = previewsRef.current.find((item) => item.id === id);
    if (target) URL.revokeObjectURL(target.url);
    setPreviews((prev) => prev.filter((item) => item.id !== id));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClear = (e) => {
    e?.stopPropagation();
    previewsRef.current.forEach((item) => URL.revokeObjectURL(item.url));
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
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {previews.length > 0 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {previews.map((item) => (
                <div
                  key={item.id}
                  onClick={(e) => e.stopPropagation()}
                  className="relative rounded-lg border border-gray-200 bg-white overflow-hidden shadow-xs cursor-default"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.name || "Selected preview"}
                    className="h-28 sm:h-32 w-full object-cover bg-gray-50"
                  />
                  <button
                    type="button"
                    onClick={(e) => handleRemove(e, item.id)}
                    aria-label={`Remove ${item.name || "image"}`}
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
              ))}
            </div>
            <p className="text-xs sm:text-sm text-[#6B7280]">
              Click to add more images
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
              Click to select one or more images (JPG, PNG, GIF, WebP)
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
