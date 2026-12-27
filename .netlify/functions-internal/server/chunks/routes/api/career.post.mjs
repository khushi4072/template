import { d as defineEventHandler, r as readMultipartFormData, c as createError, u as useRuntimeConfig } from '../../nitro/nitro.mjs';
import nodemailer from 'nodemailer';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';

const clip = (value, length) => String(value != null ? value : "").trim().slice(0, length);
const esc = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);
const career_post = defineEventHandler(async (event) => {
  var _a;
  const parts = await readMultipartFormData(event);
  const fields = Object.fromEntries(
    (parts || []).filter((part) => part.name && !part.filename).map((part) => [part.name, clip(part.data.toString("utf8"), 200)])
  );
  if (fields.website) return { ok: true };
  const application = {
    name: clip(fields.name, 80),
    email: clip(fields.email, 120),
    profile: clip(fields.profile, 120)
  };
  const cv = (parts || []).find((part) => part.name === "cv" && part.filename);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.email);
  if (!application.name || !validEmail || !application.profile) {
    throw createError({ statusCode: 400, statusMessage: "Please enter your name, a valid email, and the profile you are looking for." });
  }
  if (!((_a = cv == null ? void 0 : cv.data) == null ? void 0 : _a.length) || !cv.filename) {
    throw createError({ statusCode: 400, statusMessage: "Please attach your CV." });
  }
  const allowedExtensions = /\.(pdf|doc|docx)$/i;
  if (!allowedExtensions.test(cv.filename)) {
    throw createError({ statusCode: 400, statusMessage: "Please upload a PDF, DOC or DOCX file." });
  }
  if (cv.data.length > 5 * 1024 * 1024) {
    throw createError({ statusCode: 413, statusMessage: "Your CV must be 5 MB or smaller." });
  }
  const cfg = useRuntimeConfig(event);
  if (!cfg.smtpHost || !cfg.smtpUser || !cfg.leadEmailTo) {
    throw createError({
      statusCode: 503,
      statusMessage: "CV submission is not configured yet. Please contact us directly."
    });
  }
  const transporter = nodemailer.createTransport({
    host: cfg.smtpHost,
    port: Number(cfg.smtpPort),
    secure: Number(cfg.smtpPort) === 465,
    auth: { user: cfg.smtpUser, pass: cfg.smtpPass }
  });
  const rows = Object.entries(application).map(([key, value]) => `<tr><td style="padding:6px 12px;font-weight:600">${key}</td><td style="padding:6px 12px">${esc(value)}</td></tr>`).join("");
  await transporter.sendMail({
    from: `"UrbanNest Properties Website" <${cfg.smtpUser}>`,
    to: cfg.leadEmailTo,
    replyTo: application.email,
    subject: `New career application \u2014 ${application.name}`,
    html: `<h2>New career application</h2><table border="1" cellspacing="0">${rows}</table>`,
    attachments: [{
      filename: cv.filename,
      content: cv.data,
      contentType: cv.type || void 0
    }]
  });
  return { ok: true, delivered: true };
});

export { career_post as default };
//# sourceMappingURL=career.post.mjs.map
