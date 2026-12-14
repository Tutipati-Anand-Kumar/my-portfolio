"use client";

export type SceneMode = "home" | "work" | "projects" | "about" | "contact";

export default function DynamicScrollScene({ mode = "home" }: { mode?: SceneMode }) {
  return (
    <div
      data-scene-mode={mode}
      className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden bg-[#F6F5F0]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-studio-grid opacity-45" />
    </div>
  );
}
