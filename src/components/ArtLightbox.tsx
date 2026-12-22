"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ArtPiece } from "@/content/art";
/**
 * The art page's lightbox: just pops up a enlargged version 
 * of the image clicked, user can click an X button or the 
 * backdrop to close it. Simple stuff I think 
 * Codded by Jake Recharte and double checked with Claude AI.
 */
export default function ArtLightbox({ piece }: { piece: ArtPiece }) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    function openDialog() {
        dialogRef.current?.showModal();
    }


    function closeDialog() {
        dialogRef.current?.close();
    }
    if (!piece.src) return null; // placeholder pieces aren't clickable

    return (
        <>
            {/* The thumbnail. A <button>, not a <div>, so keyboard users can open it too. */}
            <button
                type="button"
                onClick={openDialog}
                aria-label={`Enlarge ${piece.title}`}
                className="block w-full"
            >

                <Image
                    src={piece.src}
                    alt={piece.alt}
                    width={piece.width}
                    height={piece.height}
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="block h-auto w-full"
                />
            </button>

            <dialog
                ref={dialogRef}
                aria-label={piece.title}
                onClick={(e) => {
                    if (e.target === dialogRef.current) {
                        closeDialog()
                    }
                }}



                className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-black/70"
            >
                {/* Close button, pinned to corner*/}
                <button
                    type="button"
                    onClick={closeDialog}
                    aria-label={`Close ${piece.title}`}
                    className="absolute top-3 right-3 rounded-lg border border-white/10 bg-neutral-950/80 p-1.5 text-white/75 transition hover:border-white/25 hover:text-white"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                </button>

                <Image
                    src={piece.src}
                    alt={piece.alt}
                    width={piece.width}
                    height={piece.height}
                    sizes="92vw"
                    className="block h-auto max-h-[90dvh] w-auto max-w-[92vw] rounded-2xl"
                />
            </dialog>
        </>
    );
}
