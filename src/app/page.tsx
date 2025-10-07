"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import { posts as POSTS } from "@/data/posts";
import { PostCard, PostDetail } from "@/components/PostCard";

export default function Home() {
  const [active, setActive] = React.useState<string | undefined>("all");

  const selected = active && active !== "all" ? POSTS.find((p) => p.id === active) : undefined;

  return (
    <div className="min-h-screen p-6 sm:p-10 bg-background">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[260px_minmax(0,1fr)] gap-12">
        <Sidebar posts={POSTS} onSelect={(id) => setActive(id)} activeId={active} />

        <main className="overflow-hidden">
          <header className="mb-6">
            <h1 className="text-3xl font-bold">Notes</h1>
            <p className="text-sm text-muted-foreground">
              A collection of posts and thoughts.
            </p>
            <p>in the words of steve jobs, stay hungry and stay foolish.</p>

          </header>

          <section className="space-y-6">
            {selected ? (
              <PostDetail post={selected} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {POSTS.map((p) => (
                  <PostCard key={p.id} post={p} onOpen={(id) => setActive(id)} />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>

  );
}
