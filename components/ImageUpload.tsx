"use client";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, LoaderCircle } from "lucide-react";

const limit = 2300000;
const size = (bytes: number) =>
  bytes >= 1000000
    ? (bytes / 1000000).toFixed(2) + " MB"
    : Math.ceil(bytes / 1000) + " KB";
async function prepare(file: File) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
    throw Error("Choose a JPG, PNG or WebP image.");
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const canvas = document.createElement("canvas");
  try {
    let scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    if (file.size <= limit && scale === 1) return file;
    for (let step = 0; step < 7; step++) {
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw Error("Could not resize image.");
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/webp", Math.max(0.7, 0.9 - step * 0.055)),
      );
      if (blob && blob.size <= limit) {
        const ext = blob.type === "image/webp" ? "webp" : "png";
        return new File([blob], "upload." + ext, { type: blob.type });
      }
      scale *= 0.83;
    }
    throw Error("Try a lower resolution image.");
  } finally {
    bitmap.close();
    canvas.width = canvas.height = 0;
  }
}
import Icon from "./AdminIcon";
export default function ImageUpload({
  compact,
  current,
  onBusy,
}: {
  compact?: string;
  current?: string;
  onBusy: (busy: boolean) => void;
}) {
  const [preview, set] = useState(""),
    [note, info] = useState(""),
    [error, warn] = useState(""),
    [working, work] = useState(false);
  const version = useRef(0);
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  useEffect(
    () => () => {
      version.current++;
    },
    [],
  );
  async function change(input: HTMLInputElement) {
    const file = input.files?.[0],
      token = ++version.current;
    set("");
    warn("");
    info("");
    input.setCustomValidity("");
    if (!file) {
      work(false);
      onBusy(false);
      return;
    }
    input.setCustomValidity("Preparing image");
    work(true);
    onBusy(true);
    try {
      const ready = await prepare(file);
      if (token !== version.current) return;
      const transfer = new DataTransfer();
      transfer.items.add(ready);
      input.files = transfer.files;
      input.setCustomValidity("");
      set(URL.createObjectURL(ready));
      info(
        (file.size === ready.size ? "" : size(file.size) + " → ") +
          size(ready.size) +
          " · Ready to upload",
      );
    } catch (e) {
      if (token !== version.current) return;
      const message =
        e instanceof Error && !(e instanceof DOMException)
          ? e.message
          : "Cannot read this image. Try another file.";
      input.value = "";
      input.setCustomValidity(message);
      warn(message);
    } finally {
      if (token === version.current) {
        work(false);
        onBusy(false);
      }
    }
  }
  if (compact)
    return (
      <div>
        <label className="upload-area">
          {preview || current ? (
            <img src={preview || current} alt="Upload preview" />
          ) : (
            <i className="blue">
              <Icon name="image" />
            </i>
          )}
          <span>
            {working
              ? "Compressing image…"
              : preview || current
                ? "Replace image"
                : "Upload " + compact + " image"}
            <small>{error || note || "PNG, JPG or WebP · up to 2.3 MB"}</small>
          </span>
          <input
            type="file"
            name="image"
            required={!current}
            accept="image/png,image/jpeg,image/webp"
            className="absolute inset-0 size-full cursor-pointer opacity-0"
            onChange={(e) => change(e.currentTarget)}
          />
        </label>
      </div>
    );
  return (
    <div className="space-y-2">
      <label>
        Image
        <div className="relative mt-2 flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center focus-within:border-blue-600 hover:bg-blue-50">
          {working ? (
            <LoaderCircle className="animate-spin text-blue-700" />
          ) : preview || current ? (
            <img
              className="h-44 w-full object-contain"
              src={preview || current}
              alt="Upload preview"
            />
          ) : (
            <ImagePlus size={32} className="text-blue-700" />
          )}
          <span className="text-sm font-semibold text-blue-700">
            {working
              ? "Compressing image…"
              : preview || current
                ? "Replace image"
                : "Choose or drop an image"}
          </span>
          <input
            name="image"
            type="file"
            required={!current}
            accept="image/jpeg,image/png,image/webp"
            className="absolute inset-0 !m-0 h-full cursor-pointer opacity-0"
            onChange={(e) => change(e.currentTarget)}
          />
        </div>
      </label>
      <p className="text-xs leading-5 text-slate-500">
        JPG, PNG or WebP. Larger files shrink automatically to 2.3 MB or less
        before upload.
      </p>
      <p
        role="status"
        className={"text-sm " + (error ? "text-red-700" : "text-emerald-700")}
      >
        {error || note}
      </p>
    </div>
  );
}
