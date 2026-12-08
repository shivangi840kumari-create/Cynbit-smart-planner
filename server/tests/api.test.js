import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

const URI = process.env.MONGODB_URI_TEST || "mongodb://127.0.0.1:27017/cynbit_test";
Object.assign(process.env, {
  JWT_SECRET: "test-only-secret-".repeat(3),
  CLIENT_URL: "http://localhost:5173",
  LOGIN_RATE_LIMIT: "3",
  SUBMIT_RATE_LIMIT: "8",
});

const valid = {
  fullName: "Ananya Sharma",
  email: "Ananya@Company.com",
  companyName: "NovaTech",
  industry: "FinTech & Banking",
  projectName: "Support Portal",
  serviceType: "Web Development",
  projectSummary: "A portal to triage customer support tickets.",
  targetAudience: "",
  selectedFeatures: ["Admin Analytics Dashboard"],
  timeline: "Standard MVP (2 – 3 Months)",
  budget: "$10,000 – $25,000 (Growth Product)",
  additionalNotes: "",
  generatedBrief: "CYNBIT BRIEF",
};

let server, base, Inquiry, cookie, id;

async function call(method, path, { body, auth, headers = {} } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", ...(auth && { Cookie: cookie }), ...headers },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: await res.json(), headers: res.headers };
}

before(async () => {
  // Safety: this suite drops its database
  assert.match(new URL(URI).pathname, /test/, "Test database name must contain 'test'");
  await mongoose.connect(URI);
  await mongoose.connection.dropDatabase();
  const { default: app } = await import("../app.js");
  const { default: Admin } = await import("../models/Admin.js");
  ({ default: Inquiry } = await import("../models/Inquiry.js"));
  await Promise.all([Admin.init(), Inquiry.init()]);
  await Admin.create({ name: "Admin", email: "admin@test.com", password: "correct-horse-battery" });
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  server?.close();
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

test("valid inquiry is saved with defaults and ignores client-set system fields", async () => {
  const r = await call("POST", "/inquiries/smart-planner", {
    body: { ...valid, status: "Completed", referenceId: "CYN-000000" },
  });
  assert.equal(r.status, 201);
  assert.match(r.body.data.referenceId, /^CYN-\d{6}$/);
  assert.equal(r.body.data.status, "New");
  const doc = await Inquiry.findOne({ referenceId: r.body.data.referenceId });
  assert.equal(doc.email, "ananya@company.com");
  assert.notEqual(doc.referenceId, "CYN-000000");
  id = doc.id;
});

test("missing fields, bad email, empty features and operator injection are rejected", async () => {
  const cases = [
    [{}, "fullName"],
    [{ ...valid, email: "nope" }, "email"],
    [{ ...valid, selectedFeatures: [] }, "selectedFeatures"],
    [{ ...valid, selectedFeatures: "x" }, "selectedFeatures"],
    [{ ...valid, fullName: { $ne: null } }, "fullName"],
  ];
  for (const [body, field] of cases) {
    const r = await call("POST", "/inquiries/smart-planner", { body });
    assert.equal(r.status, 400, field);
    assert.ok(r.body.errors.some((e) => e.field === field), field);
  }
  assert.equal(await Inquiry.countDocuments(), 1);
});

test("admin endpoints are blocked without a valid session", async () => {
  const routes = [
    ["GET", "/inquiries"],
    ["GET", `/inquiries/${id}`],
    ["PATCH", `/inquiries/${id}/status`],
    ["DELETE", `/inquiries/${id}`],
    ["GET", "/dashboard/stats"],
    ["GET", "/dashboard/recent-inquiries"],
    ["GET", "/auth/me"],
  ];
  for (const [method, path] of routes) {
    assert.equal((await call(method, path)).status, 401, `${method} ${path}`);
  }
  const forged = await call("GET", "/inquiries", { headers: { Cookie: "cynbit_token=forged" } });
  assert.equal(forged.status, 401);
});

test("login: wrong password fails, right password sets an httpOnly cookie", async () => {
  const bad = await call("POST", "/auth/login", {
    body: { email: "admin@test.com", password: "wrong" },
  });
  assert.equal(bad.status, 401);
  const ok = await call("POST", "/auth/login", {
    body: { email: "admin@test.com", password: "correct-horse-battery" },
  });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.data.password, undefined);
  const set = ok.headers.get("set-cookie");
  assert.match(set, /HttpOnly/i);
  cookie = set.split(";")[0];
});

test("list, search, filter, detail", async () => {
  const list = await call("GET", "/inquiries?search=nova&status=New&limit=5", { auth: true });
  assert.equal(list.status, 200);
  assert.equal(list.body.pagination.total, 1);
  const regex = await call("GET", "/inquiries?search=.*", { auth: true });
  assert.equal(regex.body.pagination.total, 0);
  const one = await call("GET", `/inquiries/${id}`, { auth: true });
  assert.equal(one.body.data.generatedBrief, "CYNBIT BRIEF");
});

test("invalid and unknown IDs", async () => {
  assert.equal((await call("GET", "/inquiries/abc", { auth: true })).status, 400);
  const missing = "0".repeat(24);
  assert.equal((await call("GET", `/inquiries/${missing}`, { auth: true })).status, 404);
  assert.equal((await call("DELETE", `/inquiries/${missing}`, { auth: true })).status, 404);
});

test("status update, dashboard stats and recent list", async () => {
  const bad = await call("PATCH", `/inquiries/${id}/status`, { auth: true, body: { status: "x" } });
  assert.equal(bad.status, 400);
  const ok = await call("PATCH", `/inquiries/${id}/status`, {
    auth: true,
    body: { status: "In Progress" },
  });
  assert.equal(ok.body.data.status, "In Progress");
  assert.equal((await Inquiry.findById(id)).status, "In Progress");
  const stats = await call("GET", "/dashboard/stats", { auth: true });
  assert.equal(stats.body.data.totalInquiries, 1);
  assert.equal(stats.body.data.inProgressInquiries, 1);
  const recent = await call("GET", "/dashboard/recent-inquiries", { auth: true });
  assert.equal(recent.body.data.length, 1);
});

test("foreign origin is rejected", async () => {
  const r = await call("DELETE", `/inquiries/${id}`, {
    auth: true,
    headers: { Origin: "https://evil.example" },
  });
  assert.equal(r.status, 403);
  assert.ok(await Inquiry.findById(id));
});

test("delete removes the record; logout revokes the token", async () => {
  assert.equal((await call("DELETE", `/inquiries/${id}`, { auth: true })).status, 200);
  assert.equal(await Inquiry.countDocuments(), 0);
  assert.equal((await call("POST", "/auth/logout", { auth: true })).status, 200);
  assert.equal((await call("GET", "/auth/me", { auth: true })).status, 401);
});

test("rate limits apply to login and submission", async () => {
  let login, submit;
  for (let i = 0; i < 4; i++) {
    login = await call("POST", "/auth/login", { body: { email: "a@b.com", password: "x" } });
  }
  for (let i = 0; i < 4; i++) submit = await call("POST", "/inquiries/smart-planner", { body: {} });
  assert.equal(login.status, 429);
  assert.equal(submit.status, 429);
});
