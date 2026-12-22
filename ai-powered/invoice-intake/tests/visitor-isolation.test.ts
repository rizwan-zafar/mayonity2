import { beforeEach, describe, expect, it, vi } from "vitest";

// Tiny in-memory stand-in for the two tables these handlers touch.
const invoices = [
  { id: "inv-A", sessionId: "a".repeat(32), fileId: "file-A", status: "in_review", supplierName: "A Ltd" },
  { id: "inv-B", sessionId: "b".repeat(32), fileId: "file-B", status: "in_review", supplierName: "B Ltd" },
];
const files = [
  { id: "file-A", storagePath: "a.pdf", mimeType: "application/pdf", originalName: "a.pdf", deletedAt: null, sha256: "h1" },
  { id: "file-B", storagePath: "b.pdf", mimeType: "application/pdf", originalName: "b.pdf", deletedAt: null, sha256: "h2" },
];

let currentVisitor: string | null = null;

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      name === "intake_visitor" && currentVisitor ? { name, value: currentVisitor } : undefined,
  }),
}));
vi.mock("../src/auth", () => ({ requireIntakeSession: async () => ({ role: "intake" }) }));
vi.mock("../src/files", () => ({
  readStoredFile: async () => Buffer.from("pdf-bytes"),
  detectMime: () => "application/pdf",
}));
vi.mock("../src/db", () => ({
  intakeDb: {
    intakeInvoice: {
      findFirst: async ({ where }: { where: { id?: string; fileId?: string; sessionId: string } }) => {
        const row = invoices.find(
          (i) =>
            (where.id === undefined || i.id === where.id) &&
            (where.fileId === undefined || i.fileId === where.fileId) &&
            i.sessionId === where.sessionId,
        );
        return row ? { ...row, file: files.find((f) => f.id === row.fileId) } : null;
      },
    },
  },
}));

import { GET as getInvoice } from "../src/route-handlers/invoice";
import { GET as getFile } from "../src/route-handlers/file";

const A = "a".repeat(32);
const B = "b".repeat(32);
const req = new Request("http://localhost/x");

beforeEach(() => {
  currentVisitor = null;
});

describe("visitor isolation", () => {
  it("lets a visitor read their own invoice and file", async () => {
    currentVisitor = A;
    expect((await getInvoice(req, { params: Promise.resolve({ id: "inv-A" }) })).status).toBe(200);
    expect((await getFile(req, { params: Promise.resolve({ id: "file-A" }) })).status).toBe(200);
  });

  it("visitor A cannot fetch visitor B's invoice", async () => {
    currentVisitor = A;
    const res = await getInvoice(req, { params: Promise.resolve({ id: "inv-B" }) });
    expect(res.status).toBe(404);
  });

  it("visitor A cannot fetch visitor B's file", async () => {
    currentVisitor = A;
    const res = await getFile(req, { params: Promise.resolve({ id: "file-B" }) });
    expect(res.status).toBe(404);
  });

  it("a browser with no visitor cookie sees nothing", async () => {
    currentVisitor = null;
    expect((await getInvoice(req, { params: Promise.resolve({ id: "inv-A" }) })).status).toBe(404);
    expect((await getFile(req, { params: Promise.resolve({ id: "file-A" }) })).status).toBe(404);
  });

  it("B can still read B's own data", async () => {
    currentVisitor = B;
    expect((await getInvoice(req, { params: Promise.resolve({ id: "inv-B" }) })).status).toBe(200);
  });
});
