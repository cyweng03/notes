import React from "react";
import type { Post } from "@/data/posts";

export function PostCard({ post, onOpen }: { post: Post; onOpen?: (id: string) => void }) {
  return (
    <article className="border rounded p-4 hover:shadow-sm transition-shadow">
      <h3 className="font-semibold text-lg">{post.title}</h3>
      <div className="text-xs text-muted-foreground mb-2">{post.date}</div>
      <p className="text-sm mb-3">{post.excerpt}</p>
      <div className="flex gap-2">
        {onOpen && (
          <button
            onClick={() => onOpen(post.id)}
            className="text-sm px-3 py-1 rounded bg-black/[.06] hover:bg-black/[.08]"
          >
            Read
          </button>
        )}
      </div>
    </article>
  );
}

export function PostDetail({ post }: { post: Post }) {
  return (
    <article>
      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm text-muted-foreground mb-4">{post.date}</div>
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
