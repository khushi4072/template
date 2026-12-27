import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { _ as _export_sfc, c as contact } from './server.mjs';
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
  __name: "career",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Career | UrbanNest Properties",
      meta: [{ name: "description", content: "Explore career opportunities at UrbanNest Properties and submit your CV." }]
    });
    const form = ref({
      name: "",
      email: "",
      profile: "",
      website: ""
    });
    const cv = ref(null);
    ref(null);
    const state = ref("idle");
    const errorMsg = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "career-page" }, _attrs))} data-v-57d8ece1><section class="career-hero" data-v-57d8ece1><div class="hero-grid" aria-hidden="true" data-v-57d8ece1></div><div class="container hero-content" data-v-57d8ece1><span class="kicker" data-v-57d8ece1>CAREERS AT URBANNEST PROPERTIES</span><h1 data-v-57d8ece1>Build a meaningful <em data-v-57d8ece1>career with us.</em></h1><p data-v-57d8ece1>Join a team that values professionalism, growth and long-term relationships. Share your details and CV to start your journey with UrbanNest Properties.</p></div></section><section class="section application-section" data-v-57d8ece1><div class="container application-grid" data-v-57d8ece1><div class="application-copy" data-v-57d8ece1><span class="kicker" data-v-57d8ece1>GROW WITH US</span><h2 data-v-57d8ece1>Bring your talent.<br data-v-57d8ece1><em data-v-57d8ece1>We will build the future.</em></h2><p data-v-57d8ece1>We welcome passionate professionals from sales, marketing, accounts, human resources and relationship management.</p><div class="contact-line" data-v-57d8ece1><span data-v-57d8ece1>Questions?</span><a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} data-v-57d8ece1>${ssrInterpolate(unref(contact).email)}</a></div></div><form class="career-form" data-v-57d8ece1><h3 data-v-57d8ece1>Submit Your Application</h3><p class="form-intro" data-v-57d8ece1>Complete the form below. Fields marked with * are required.</p><input${ssrRenderAttr("value", form.value.website)} type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" data-v-57d8ece1><label data-v-57d8ece1> Full Name * <input${ssrRenderAttr("value", form.value.name)} type="text" required maxlength="80" autocomplete="name" placeholder="Enter your full name" data-v-57d8ece1></label><div class="field-row" data-v-57d8ece1><label data-v-57d8ece1> Email Address * <input${ssrRenderAttr("value", form.value.email)} type="email" required maxlength="120" autocomplete="email" placeholder="you@example.com" data-v-57d8ece1></label><label data-v-57d8ece1> Profile You Are Looking For * <input${ssrRenderAttr("value", form.value.profile)} type="text" required maxlength="120" placeholder="e.g. Sales Executive" data-v-57d8ece1></label></div><label data-v-57d8ece1> Upload CV * <span class="file-control" data-v-57d8ece1><input type="file" required accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" data-v-57d8ece1><span data-v-57d8ece1>${ssrInterpolate(cv.value ? cv.value.name : "Choose PDF or DOC/DOCX file (max 5 MB)")}</span></span></label><button type="submit"${ssrIncludeBooleanAttr(state.value === "sending") ? " disabled" : ""} data-v-57d8ece1>${ssrInterpolate(state.value === "sending" ? "Submitting\u2026" : "Submit Application")}</button>`);
      if (state.value === "success") {
        _push(`<p class="message success" role="status" data-v-57d8ece1>Thank you! Your application has been submitted successfully.</p>`);
      } else {
        _push(`<!---->`);
      }
      if (state.value === "error") {
        _push(`<p class="message error" role="alert" data-v-57d8ece1>${ssrInterpolate(errorMsg.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form></div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/career.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const career = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-57d8ece1"]]);

export { career as default };
//# sourceMappingURL=career-D0NvEl9e.mjs.map
