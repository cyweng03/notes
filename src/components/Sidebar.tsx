import React from "react";
import type { Post } from "@/data/posts";

export default function Sidebar({
  posts,
  onSelect,
  activeId,
}: {
  posts: Post[];
  onSelect: (id: string) => void;
  activeId?: string;
}) {
  return (
    <aside className="w-full sm:w-64 lg:w-72 border-r pr-4">
      <div className="sticky top-6">
        <h2 className="font-semibold mb-4">sections</h2>
        <nav className="space-y-2">
          <button
            onClick={() => onSelect("all")}
            className={`w-full text-left px-2 py-1 rounded ${activeId === "all" ? "bg-black/[.06]" : "hover:bg-black/[.03]"}`}
          >
            all posts
          </button>
          <div className="mt-3">
            <h3 className="text-sm font-medium mb-2">recent</h3>
            <ul className="space-y-1">
              {posts.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => onSelect(p.id)}
                    className={`w-full text-left text-sm px-2 py-1 rounded ${activeId === p.id ? "bg-black/[.06]" : "hover:bg-black/[.03]"}`}
                  >
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </aside>
  );
}
