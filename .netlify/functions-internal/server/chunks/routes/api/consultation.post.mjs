import { d as defineEventHandler, a as readBody, c as createError, u as useRuntimeConfig } from '../../nitro/nitro.mjs';
import nodemailer from 'nodemailer';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';

const clip = (v, n) => String(v != null ? v : "").trim().slice(0, n);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const consultation_post = defineEventHandler(async (event) => {
  const raw = await readBody(event);
  if (raw == null ? void 0 : raw.website) return { ok: true };
  const lead = {
    name: clip(raw == null ? void 0 : raw.name, 80),
    phone: clip(raw == null ? void 0 : raw.phone, 20),
    email: clip(raw == null ? void 0 : raw.email, 120),
    project: clip(raw == null ? void 0 : raw.project, 60),
    visitDate: clip(raw == null ? void 0 : raw.visitDate, 20),
    message: clip(raw == null ? void 0 : raw.message, 1e3),
    submittedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const validPhone = /^[0-9+\-\s]{8,15}$/.test(lead.phone);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email);
  if (!lead.name || !(validPhone || !lead.phone && validEmail)) {
    throw createError({ statusCode: 400, statusMessage: "Please enter your name and a valid phone number." });
  }
  const cfg = useRuntimeConfig(event);
  const tasks = [];
  if (cfg.sheetWebhookUrl) {
    tasks.push($fetch(cfg.sheetWebhookUrl, { method: "POST", body: lead }));
  }
  if (cfg.smtpHost && cfg.smtpUser && cfg.leadEmailTo) {
    const transporter = nodemailer.createTransport({
      host: cfg.smtpHost,
      port: Number(cfg.smtpPort),
      secure: Number(cfg.smtpPort) === 465,
      auth: { user: cfg.smtpUser, pass: cfg.smtpPass }
    });
    const rows = Object.entries(lead).map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600">${k}</td><td style="padding:6px 12px">${esc(v) || "\u2014"}</td></tr>`).join("");
    tasks.push(transporter.sendMail({
      from: `"UrbanNest Properties Website" <${cfg.smtpUser}>`,
      to: cfg.leadEmailTo,
      replyTo: lead.email || void 0,
      subject: `New consultation request \u2014 ${lead.name}`,
      html: `<h2>New consultation request</h2><table border="1" cellspacing="0">${rows}</table>`
    }));
  }
  if (!tasks.length) {
    console.warn("[consultation] No NUXT_SHEET_WEBHOOK_URL or SMTP configured. Lead:", lead);
    return { ok: true, delivered: false };
  }
  const results = await Promise.allSettled(tasks);
  const failed = results.filter((r) => r.status === "rejected");
  failed.forEach((f) => console.error("[consultation] delivery failed:", f.reason));
  if (failed.length === results.length) {
    throw createError({ statusCode: 502, statusMessage: "We could not submit your request right now. Please call us directly." });
  }
  return { ok: true, delivered: true };
});

export { consultation_post as default };
//# sourceMappingURL=consultation.post.mjs.map
