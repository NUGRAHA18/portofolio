"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { ProjectEntry } from "@/data/projects";
import { ProjectForm } from "./ProjectForm";
import { apiRequest, type ApiResult } from "./api";
import { Notice } from "./Notice";

const STORAGE_KEY = "portfolio-admin-key";

type Editing = { mode: "create" } | { mode: "edit"; project: ProjectEntry } | null;

export function AdminPanel({ apiUrl }: { apiUrl: string }) {
  const [token, setToken] = useState<string | null>(null);
  const [keyInput, setKeyInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ tone: "info" | "error" | "ok"; text: string } | null>(null);
  const [projects, setProjects] = useState<ProjectEntry[]>([]);
  const [editing, setEditing] = useState<Editing>(null);

  const loadProjects = useCallback(async () => {
    const res = await apiRequest<{ data: ProjectEntry[] }>(apiUrl, "/projects");
    if (res.ok) setProjects(res.body.data);
    else setStatus({ tone: "error", text: `Could not load projects: ${res.error}` });
  }, [apiUrl]);

  async function login(candidate: string) {
    setBusy(true);
    setStatus({ tone: "info", text: "Connecting… the API may need up to a minute to wake up." });
    const res = await apiRequest(apiUrl, "/auth/check", { token: candidate });
    setBusy(false);
    if (!res.ok) {
      setStatus({ tone: "error", text: res.status === 401 ? "Wrong admin key." : res.error });
      return;
    }
    sessionStorage.setItem(STORAGE_KEY, candidate);
    setToken(candidate);
    setStatus(null);
    await loadProjects();
  }

  // Restore the session for this tab (the key lives in sessionStorage, cleared when the tab closes).
  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved || !apiUrl) return;
    let cancelled = false;
    void apiRequest(apiUrl, "/auth/check", { token: saved }).then(async (res) => {
      if (cancelled) return;
      if (!res.ok) {
        sessionStorage.removeItem(STORAGE_KEY);
        return;
      }
      setToken(saved);
      await loadProjects();
    });
    return () => {
      cancelled = true;
    };
  }, [apiUrl, loadProjects]);

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setToken(null);
    setProjects([]);
    setEditing(null);
  }

  async function save(payload: Record<string, unknown>, id?: string): Promise<ApiResult<unknown>> {
    const res = await apiRequest(apiUrl, id ? `/projects/${id}` : "/projects", {
      method: id ? "PUT" : "POST",
      token: token!,
      body: payload,
    });
    if (res.ok) {
      setEditing(null);
      setStatus({ tone: "ok", text: "Saved. The public site picks up the change on the next visit." });
      await loadProjects();
    } else if (res.status === 401) {
      logout();
      setStatus({ tone: "error", text: "Session expired — enter the admin key again." });
    }
    return res;
  }

  async function remove(project: ProjectEntry) {
    if (!confirm(`Delete "${project.title}" (${project.id})? This cannot be undone.`)) return;
    const res = await apiRequest(apiUrl, `/projects/${project.id}`, { method: "DELETE", token: token! });
    if (res.ok) {
      setStatus({ tone: "ok", text: `Deleted ${project.id}.` });
      await loadProjects();
    } else {
      setStatus({ tone: "error", text: `Delete failed: ${res.error}` });
    }
  }

  if (!apiUrl) {
    return (
      <Notice tone="error">
        NEXT_PUBLIC_API_URL is not set. Add it to <code>.env.local</code> (local) or the Vercel
        project settings, then restart / redeploy.
      </Notice>
    );
  }

  if (!token) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (keyInput.trim()) void login(keyInput.trim());
        }}
        className="max-w-md rounded-3xl border border-strong bg-panel p-6 zine-panel-shadow"
      >
        <label htmlFor="admin-key" className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
          Admin API key
        </label>
        <input
          id="admin-key"
          type="password"
          autoComplete="current-password"
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          className="mt-2 w-full rounded-xl border border-subtle bg-card px-3.5 py-2.5 font-mono text-sm text-ink outline-none focus:border-lime"
        />
        <button
          type="submit"
          disabled={busy}
          className="mt-4 inline-flex min-h-[42px] items-center rounded-full bg-lime px-6 text-sm font-bold text-lime-ink disabled:opacity-60"
        >
          {busy ? "Checking…" : "Sign in"}
        </button>
        {status && <Notice tone={status.tone}>{status.text}</Notice>}
      </form>
    );
  }

  if (editing) {
    return (
      <ProjectForm
        key={editing.mode === "edit" ? editing.project.id : "new"}
        initial={editing.mode === "edit" ? editing.project : undefined}
        onCancel={() => setEditing(null)}
        onSave={(payload) => save(payload, editing.mode === "edit" ? editing.project.id : undefined)}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setStatus(null);
            setEditing({ mode: "create" });
          }}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-lime px-6 text-sm font-bold text-lime-ink"
        >
          + New project
        </button>
        <button
          type="button"
          onClick={logout}
          className="font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
        >
          Sign out
        </button>
      </div>

      {status && <Notice tone={status.tone}>{status.text}</Notice>}

      <div className="overflow-x-auto rounded-3xl border border-strong bg-panel">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-subtle font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Year</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-b border-subtle last:border-0">
                <td className="px-4 py-3 font-mono text-xs text-ink-muted">{p.id}</td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-ink">{p.title}</span>
                  <span className="block font-mono text-[11px] text-ink-muted">/{p.slug}</span>
                </td>
                <td className="px-4 py-3 text-ink-secondary">{p.year}</td>
                <td className="px-4 py-3 text-ink-secondary">{p.status}</td>
                <td className="px-4 py-3 text-ink-secondary">{p.featured ? "★" : "—"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-3 font-mono text-xs uppercase tracking-wider">
                    <Link href={`/projects/${p.slug}`} target="_blank" className="text-ink-muted hover:text-ink">
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus(null);
                        setEditing({ mode: "edit", project: p });
                      }}
                      className="text-lime-text hover:underline"
                    >
                      Edit
                    </button>
                    <button type="button" onClick={() => remove(p)} className="text-red-500 hover:underline">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-ink-muted">
                  No projects yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
