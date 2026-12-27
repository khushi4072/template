import { _ as _export_sfc, a as __nuxt_component_0$2, c as contact } from './server.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, unref, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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
  __name: "blacklisted",
  __ssrInlineRender: true,
  setup(__props) {
    const blacklistedPartners = [
      {
        name: "Sample Partner 01",
        role: "",
        code: "",
        terminated: "20 August 2025",
        file: "bdad78_75ed11045c3d4398ada0f703aa043731~mv2.jpeg"
      },
      {
        name: "Sample Partner 02",
        role: "",
        code: "",
        terminated: "20 August 2025",
        file: "bdad78_8b097b64b4d546b9915c140885f30268~mv2.jpeg"
      },
      {
        name: "Sample Partner 03",
        role: "General Manager",
        code: "UN/10173",
        terminated: "13 September 2026",
        file: "bdad78_51ebb3ab3d7548e8a6bb16d08198a282~mv2.jpeg"
      },
      {
        name: "Sample Partner 04",
        role: "General Manager",
        code: "UN/10174",
        terminated: "13 September 2026",
        file: "bdad78_981e7d01e6aa47d38c222043ebacc348~mv2.jpeg"
      }
    ];
    const partnerPhoto = (file) => {
      const index = [...file].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 4;
      const photos = [
        "photo-1500648767791-00dcc994a43e",
        "photo-1494790108377-be9c29b29330",
        "photo-1507003211169-0a1dd7228f2d",
        "photo-1534528741775-53994a69daeb"
      ];
      return `https://images.unsplash.com/${photos[index]}?auto=format&fit=crop&w=900&q=80`;
    };
    useHead({
      title: "Blacklisted & Unauthorised Representatives | UrbanNest Properties",
      meta: [{
        name: "description",
        content: "Important notice: verify that property representatives and payment instructions are authorised by UrbanNest Properties before making commitments."
      }]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "notice-page" }, _attrs))} data-v-54853a8d><section class="notice-hero" data-v-54853a8d><div class="container hero-content" data-v-54853a8d><nav class="breadcrumbs" aria-label="Breadcrumb" data-v-54853a8d>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Home`);
          } else {
            return [
              createTextVNode("Home")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span data-v-54853a8d>/</span><span data-v-54853a8d>Blacklisted</span></nav><span class="eyebrow" data-v-54853a8d><i data-v-54853a8d></i> Important customer notice</span><h1 data-v-54853a8d>Blacklisted<br data-v-54853a8d><em data-v-54853a8d>Channel Partners.</em></h1><p data-v-54853a8d>Stay alert and confirm a representative\u2019s identity and authority with UrbanNest Properties before sharing documents, making payments, or relying on any property commitment.</p></div></section><section class="notice-content" data-v-54853a8d><div class="container notice-grid" data-v-54853a8d><div class="notice-mark" aria-hidden="true" data-v-54853a8d>!</div><article class="notice-copy" data-v-54853a8d><span class="label" data-v-54853a8d>Official advisory</span><h2 data-v-54853a8d>Verify before you proceed.</h2><p data-v-54853a8d>UrbanNest Properties advises customers not to engage with anyone claiming to represent the group unless their authorisation has been confirmed through our official contact details.</p><p data-v-54853a8d>Do not rely on verbal assurances or transfer funds to personal accounts. Confirm the project, payment instructions, and any written commitment directly with our team before taking action.</p><div class="callout" data-v-54853a8d><strong data-v-54853a8d>Check before engaging</strong><span data-v-54853a8d>The records below show the details and termination dates supplied for these former channel partners. Please verify any representative&#39;s current authorisation directly with UrbanNest Properties.</span></div><div class="official-links" data-v-54853a8d><a${ssrRenderAttr("href", `tel:${unref(contact).phoneHref}`)} data-v-54853a8d><span data-v-54853a8d>Call our team</span><strong data-v-54853a8d>${ssrInterpolate(unref(contact).phone)}</strong></a><a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} data-v-54853a8d><span data-v-54853a8d>Email us</span><strong data-v-54853a8d>${ssrInterpolate(unref(contact).email)}</strong></a></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "contact-button"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Contact UrbanNest Properties <span aria-hidden="true" data-v-54853a8d${_scopeId}>\u2197</span>`);
          } else {
            return [
              createTextVNode("Contact UrbanNest Properties "),
              createVNode("span", { "aria-hidden": "true" }, "\u2197")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</article></div></section><section class="partner-section" data-v-54853a8d><div class="container" data-v-54853a8d><header class="partner-heading" data-v-54853a8d><span class="label" data-v-54853a8d>Channel partner notice</span><h2 data-v-54853a8d>Former channel partners</h2><p data-v-54853a8d>These individuals are no longer authorised to represent UrbanNest Properties from the dates shown.</p></header><div class="partner-grid" data-v-54853a8d><!--[-->`);
      ssrRenderList(blacklistedPartners, (partner) => {
        _push(`<article class="partner-card" data-v-54853a8d><div class="partner-photo" data-v-54853a8d><img${ssrRenderAttr("src", partnerPhoto(partner.file))}${ssrRenderAttr("alt", `Photograph of ${partner.name}`)} loading="lazy" data-v-54853a8d><span class="status" data-v-54853a8d>Not authorised</span></div><div class="partner-details" data-v-54853a8d><h3 data-v-54853a8d>${ssrInterpolate(partner.name)}</h3>`);
        if (partner.role) {
          _push(`<p class="partner-role" data-v-54853a8d>${ssrInterpolate(partner.role)}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (partner.code) {
          _push(`<p class="partner-code" data-v-54853a8d>Partner code <strong data-v-54853a8d>${ssrInterpolate(partner.code)}</strong></p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<p class="termination" data-v-54853a8d><span data-v-54853a8d>Terminated</span><strong data-v-54853a8d>${ssrInterpolate(partner.terminated)}</strong></p></div></article>`);
      });
      _push(`<!--]--></div></div></section><section class="bottom-note" data-v-54853a8d><div class="container" data-v-54853a8d><span class="eyebrow" data-v-54853a8d><i data-v-54853a8d></i> Your safety matters</span><p data-v-54853a8d>If anything feels uncertain, pause and verify it with us using the contact details above.</p></div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/blacklisted.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const blacklisted = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-54853a8d"]]);

export { blacklisted as default };
//# sourceMappingURL=blacklisted-WPvxrAXg.mjs.map
