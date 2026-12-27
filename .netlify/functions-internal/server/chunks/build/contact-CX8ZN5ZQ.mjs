import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { _ as _export_sfc, c as contact$1 } from './server.mjs';
import { u as useHead } from './v3-BJ_oZr1P.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Contact Us | UrbanNest Properties \u2014 Premium Farmhouse Living",
      meta: [{ name: "description", content: "Connect with UrbanNest Properties for private consultations, property inquiries, and secure registrations." }],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700;800&display=swap"
        }
      ]
    });
    const activeTab = ref("office");
    const bankRows = [
      { key: "name", label: "Account Name", value: "Demo Realty Pvt Ltd", mono: false },
      { key: "acc", label: "Account No", value: "1234567890", mono: true },
      { key: "ifsc", label: "IFSC Code", value: "DEMO0001234", mono: true },
      { key: "bank", label: "Bank Name", value: "Demo Bank", mono: false }
    ];
    const copiedKey = ref(null);
    const interests = ["Farmhouse", "Land investment", "Site visit", "Registration"];
    const form = ref({
      firstName: "",
      lastName: "",
      email: "",
      message: "",
      interests: []
    });
    const submitted = ref(false);
    const sending = ref(false);
    const vTextReveal = {
      mounted(el) {
        const textElements = el.querySelectorAll(".reveal-text");
        let n = 0;
        textElements.forEach((textEl) => {
          const text = textEl.textContent || "";
          textEl.innerHTML = text.split(" ").map((word) => `<span class="word-mask" style="--i:${n++}"><span class="word">${word}</span></span>`).join(" ");
        });
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("is-revealed");
            observer.disconnect();
          }
        }, { threshold: 0.2 });
        observer.observe(el);
      }
    };
    const vReveal = {
      mounted(el, binding) {
        var _a, _b;
        const delay = (_b = (_a = binding.value) == null ? void 0 : _a.delay) != null ? _b : 0;
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = `opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)`;
        el.style.transitionDelay = `${delay}ms`;
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("is-revealed");
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            observer.disconnect();
          }
        }, { threshold: 0.1 });
        observer.observe(el);
      }
    };
    const vMagnetic = {
      mounted(el) {
        return;
      },
      unmounted(el) {
        var _a;
        (_a = el._magCleanup) == null ? void 0 : _a.call(el);
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "contact-page" }, _attrs))} data-v-ca736df0><section class="contact-hero-section" data-v-ca736df0><div class="bg-grid" data-v-ca736df0></div><div class="hero-glow" data-v-ca736df0></div><span class="hero-watermark" aria-hidden="true" data-v-ca736df0>UN</span><div class="container contact-split-grid" data-v-ca736df0><div${ssrRenderAttrs(mergeProps({ class: "left-editorial" }, ssrGetDirectiveProps(_ctx, vReveal)))} data-v-ca736df0><div class="kicker-wrap" data-v-ca736df0><div class="line" data-v-ca736df0></div><span class="classy-kicker" data-v-ca736df0>GET IN TOUCH</span></div><h1${ssrRenderAttrs(mergeProps({ class: "editorial-title" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-ca736df0><span class="reveal-text" data-v-ca736df0>Let us curate</span><br data-v-ca736df0><span class="reveal-text highlight-text" data-v-ca736df0>your conversation.</span></h1><p class="editorial-desc" data-v-ca736df0> Connect directly with our senior advisors for private viewings, land allotments, or corporate registrations. </p><div class="info-switcher" data-v-ca736df0><div class="switcher-tabs" role="tablist" data-v-ca736df0><button type="button" role="tab" class="${ssrRenderClass([{ active: activeTab.value === "office" }, "switch-tab"])}"${ssrRenderAttr("aria-selected", activeTab.value === "office")} data-v-ca736df0>Headquarters</button><button type="button" role="tab" class="${ssrRenderClass([{ active: activeTab.value === "banking" }, "switch-tab"])}"${ssrRenderAttr("aria-selected", activeTab.value === "banking")} data-v-ca736df0>Online Registration &amp; Banking</button></div><div class="switcher-content" data-v-ca736df0>`);
      if (activeTab.value === "office") {
        _push(`<div class="tab-pane" data-v-ca736df0><span class="pane-subtitle" data-v-ca736df0>Corporate Office</span><p class="pane-text" data-v-ca736df0> 123 Demo Road, Sample City,<br data-v-ca736df0> Sample City - 000000 </p><a${ssrRenderAttr("href", `tel:${unref(contact$1).phoneHref}`)} class="call-line" data-v-ca736df0><span class="call-icon" data-v-ca736df0><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" data-v-ca736df0><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" data-v-ca736df0></path></svg></span><span class="call-text" data-v-ca736df0><span class="action-label" data-v-ca736df0>Direct Line</span><span class="action-value" data-v-ca736df0>${ssrInterpolate(unref(contact$1).phone)}</span></span></a></div>`);
      } else {
        _push(`<div class="tab-pane" data-v-ca736df0><span class="pane-subtitle" data-v-ca736df0>Demo Realty Pvt Ltd</span><ul class="clean-bank-list" data-v-ca736df0><!--[-->`);
        ssrRenderList(bankRows, (row) => {
          _push(`<li data-v-ca736df0><span class="bank-label" data-v-ca736df0>${ssrInterpolate(row.label)}</span><strong class="${ssrRenderClass({ mono: row.mono })}" data-v-ca736df0>${ssrInterpolate(row.value)}</strong><button type="button" class="${ssrRenderClass([{ copied: copiedKey.value === row.key }, "copy-btn"])}"${ssrRenderAttr("aria-label", "Copy " + row.label)} data-v-ca736df0>`);
          if (copiedKey.value !== row.key) {
            _push(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" data-v-ca736df0><rect x="9" y="9" width="11" height="11" rx="2" data-v-ca736df0></rect><path d="M5 15V6a2 2 0 012-2h9" data-v-ca736df0></path></svg>`);
          } else {
            _push(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" data-v-ca736df0><path d="M5 12l5 5 9-10" data-v-ca736df0></path></svg>`);
          }
          _push(`<span class="copy-tip" data-v-ca736df0>${ssrInterpolate(copiedKey.value === row.key ? "Copied" : "Copy")}</span></button></li>`);
        });
        _push(`<!--]--></ul></div>`);
      }
      _push(`</div></div></div><div${ssrRenderAttrs(mergeProps({ class: "right-form-pane" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 200 })))} data-v-ca736df0><span class="spot" aria-hidden="true" data-v-ca736df0></span><span class="corner tl" aria-hidden="true" data-v-ca736df0></span><span class="corner br" aria-hidden="true" data-v-ca736df0></span><div class="form-inner" data-v-ca736df0><div class="form-title-group" data-v-ca736df0><h2 data-v-ca736df0>Send a Message</h2><p data-v-ca736df0>Fill out the details below and our team will reach out discreetly.</p></div>`);
      if (submitted.value) {
        _push(`<div class="success-screen" data-v-ca736df0><svg class="success-check" viewBox="0 0 64 64" fill="none" aria-hidden="true" data-v-ca736df0><circle class="sc-ring" cx="32" cy="32" r="28" pathLength="1" data-v-ca736df0></circle><path class="sc-tick" d="M20 33l8 8 16-17" pathLength="1" data-v-ca736df0></path></svg><h3 data-v-ca736df0>Inquiry received.</h3><p data-v-ca736df0>Thank you for reaching out, ${ssrInterpolate(form.value.firstName)}. An advisor will connect with you shortly.</p><button type="button" class="text-link" data-v-ca736df0>Send another message</button></div>`);
      } else {
        _push(`<form class="editorial-form" data-v-ca736df0><div class="input-row" data-v-ca736df0><div class="input-group" data-v-ca736df0><input type="text" id="firstName"${ssrRenderAttr("value", form.value.firstName)} placeholder=" " autocomplete="given-name" required data-v-ca736df0><label for="firstName" data-v-ca736df0>First Name</label><span class="input-line" data-v-ca736df0></span></div><div class="input-group" data-v-ca736df0><input type="text" id="lastName"${ssrRenderAttr("value", form.value.lastName)} placeholder=" " autocomplete="family-name" required data-v-ca736df0><label for="lastName" data-v-ca736df0>Last Name</label><span class="input-line" data-v-ca736df0></span></div></div><div class="input-group" data-v-ca736df0><input type="email" id="email"${ssrRenderAttr("value", form.value.email)} placeholder=" " autocomplete="email" required data-v-ca736df0><label for="email" data-v-ca736df0>Email Address</label><span class="input-line" data-v-ca736df0></span></div><fieldset class="chips" data-v-ca736df0><legend data-v-ca736df0>I&#39;m interested in</legend><!--[-->`);
        ssrRenderList(interests, (item) => {
          _push(`<button type="button" class="${ssrRenderClass([{ on: form.value.interests.includes(item) }, "chip"])}"${ssrRenderAttr("aria-pressed", form.value.interests.includes(item))} data-v-ca736df0>${ssrInterpolate(item)}</button>`);
        });
        _push(`<!--]--></fieldset><div class="input-group textarea-group" data-v-ca736df0><textarea id="message" rows="4" placeholder=" " required data-v-ca736df0>${ssrInterpolate(form.value.message)}</textarea><label for="message" data-v-ca736df0>Message</label><span class="input-line" data-v-ca736df0></span></div><button${ssrRenderAttrs(mergeProps({
          type: "submit",
          class: ["btn-gold submit-btn", { loading: sending.value }],
          disabled: sending.value
        }, ssrGetDirectiveProps(_ctx, vMagnetic)))} data-v-ca736df0><span class="btn-label" data-v-ca736df0>${ssrInterpolate(sending.value ? "Sending" : "Send Message")}</span>`);
        if (sending.value) {
          _push(`<span class="dots" aria-hidden="true" data-v-ca736df0><i data-v-ca736df0></i><i data-v-ca736df0></i><i data-v-ca736df0></i></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button></form>`);
      }
      _push(`</div></div></div></section><div class="advisor-call-widget" data-v-ca736df0><a${ssrRenderAttr("href", `tel:${unref(contact$1).phoneHref}`)} class="advisor-card" aria-label="Call a senior advisor now" data-v-ca736df0><div class="avatar-container" data-v-ca736df0><div class="pulse-wave" data-v-ca736df0></div><div class="pulse-wave delay" data-v-ca736df0></div><span class="avatar-mark" data-v-ca736df0>UN</span><span class="avatar-badge" data-v-ca736df0><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" data-v-ca736df0><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" data-v-ca736df0></path></svg></span></div><div class="advisor-info" data-v-ca736df0><span class="advisor-status" data-v-ca736df0><span class="live-dot" data-v-ca736df0></span> Senior Advisor Online</span><span class="advisor-action" data-v-ca736df0>Call now</span></div></a></div></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const contact = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ca736df0"]]);

export { contact as default };
//# sourceMappingURL=contact-CX8ZN5ZQ.mjs.map
