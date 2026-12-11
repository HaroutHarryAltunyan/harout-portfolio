import { describe, expect, it } from "vitest";
import { ventures, saecula, hyelynk, hedgeFund } from "@/content/ventures";
import { archive, otherWork } from "@/content/projects";
import { links, person, RESUME_FILE } from "@/content/site";
import { validate } from "@/lib/contact";
import { existsSync } from "node:fs";
import { creative } from "@/content/expertise";
import { education } from "@/content/bio";

describe("content accuracy guards", () => {
  it("every metric names its source and check date", () => {
    for (const v of ventures) {
      for (const m of v.metrics) {
        expect(m.source.length, `${v.name}: ${m.label}`).toBeGreaterThan(10);
        expect(m.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it("every capability carries a status", () => {
    for (const v of ventures) for (const c of v.capabilities) expect(["verified", "in-development", "planned", "archived"]).toContain(c.status);
  });

  it("wearables are not shown as verified while provider access depends on credentials", () => {
    // Apple Health, Health Connect and cloud providers exist in code (2026-12-11); each provider turns on only with its credentials.
    expect(saecula.capabilities.find((c) => c.id === "wearables")?.status).toBe("in-development");
  });

  it("SAECULA never claims HIPAA compliance", () => {
    for (const c of saecula.capabilities) expect(`${c.title} ${c.summary}`).not.toMatch(/HIPAA[- ]compliant|HIPAA compliance/i);
  });

  it("case pages carry real screenshots and a status note", async () => {
    const { cases } = await import("@/content/cases");
    for (const v of [...cases, hedgeFund]) {
      expect(v.shots, v.name).toBeDefined();
      expect(existsSync(`public/img/${v.shots!.desktop}`), v.shots!.desktop).toBe(true);
      if (v.shots!.mobile) expect(existsSync(`public/img/${v.shots!.mobile}`), v.shots!.mobile).toBe(true);
      expect(v.statusNote.length).toBeGreaterThan(20);
    }
  });

  it("HYE is described without price claims and with its limits", () => {
    const h = hyelynk.capabilities.find((c) => c.id === "hyecoin")!;
    expect(h.summary).toMatch(/not investment advice/i);
    expect(h.summary).toMatch(/not offered in the iOS app/i);
    expect(h.summary).not.toMatch(/\$|price|return/i);
  });

  it("HyeLynk mobile stays in development until the store release", () => {
    expect(hyelynk.capabilities.find((c) => c.id === "mobile")?.status).toBe("in-development");
  });

  it("the hedge fund never claims live trading", () => {
    expect(hedgeFund.capabilities.find((c) => c.id === "live")?.status).toBe("planned");
    expect(hedgeFund.statusNote).toMatch(/paper trading only/i);
  });

  it("architecture edges reference real nodes", () => {
    for (const v of ventures) {
      const ids = new Set(v.architecture.nodes.map((n) => n.id));
      for (const [a, b] of v.architecture.edges) {
        expect(ids.has(a), `${v.name} edge ${a}`).toBe(true);
        expect(ids.has(b), `${v.name} edge ${b}`).toBe(true);
      }
      for (const n of v.architecture.nodes) expect(v.architecture.groups).toContain(n.group);
    }
  });

  it("archive projects list the full set without fake demo links", () => {
    expect(archive).toHaveLength(11);
    for (const p of archive) expect(p.demo).toBeUndefined();
  });

  it("other work only links live sites and public repos", () => {
    const oxylus = otherWork.find((w) => w.name === "OXYLUS")!;
    expect(oxylus.href).toBe("https://haroutharryaltunyan.github.io/OXYLUS/");
    expect(oxylus.repo).toBeUndefined();
    expect(oxylus.description).toMatch(/not validated/i);
    for (const w of otherWork) {
      if (w.href) expect(w.href).toMatch(/^https:\/\//);
      if (w.repo) expect(w.repo).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it("the downloadable resume exists", () => {
    expect(existsSync(`public${RESUME_FILE}`)).toBe(true);
  });

  it("certificate link points at the Parchment credential", () => {
    expect(education.program.certificate.verifyUrl).toMatch(/^https:\/\/www\.parchment\.com\/u\/s\//);
  });

  it("external links are https", () => {
    for (const href of Object.values(links)) expect(href).toMatch(/^https:\/\//);
    expect(person.email).toMatch(/@/);
  });

  it("every referenced image exists in public/img", () => {
    const files = [
      ...creative.brand.map((b) => b.img),
      ...creative.packs.map((p) => p.file),
      ...creative.campaign.map((c) => c.file),
      "portrait-hero.webp",
      "portrait-square.webp",
      "saecula-app-home.webp",
    ];
    for (const f of files) expect(existsSync(`public/img/${f}`), f).toBe(true);
  });
});

describe("contact form validation", () => {
  const ok = { name: "Ada Lovelace", email: "ada@example.com", company: "", subject: "Hello there", message: "I'd like to talk about an AI health project." };
  it("accepts a complete message", () => expect(validate(ok)).toEqual({}));
  it("rejects a bad email", () => expect(validate({ ...ok, email: "ada@" }).email).toBeDefined());
  it("rejects a short message", () => expect(validate({ ...ok, message: "hi" }).message).toBeDefined());
  it("rejects an overlong message", () => expect(validate({ ...ok, message: "x".repeat(4001) }).message).toBeDefined());
  it("rejects an empty name", () => expect(validate({ ...ok, name: " " }).name).toBeDefined());
});
