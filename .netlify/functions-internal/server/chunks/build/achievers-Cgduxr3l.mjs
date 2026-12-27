import { _ as _export_sfc, a as __nuxt_component_0$2 } from './server.mjs';
import { defineComponent, computed, ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { a as achievers$1 } from './achievers-DsZ3BYct.mjs';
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
  __name: "achievers",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Our Achievers | UrbanNest Properties",
      meta: [{ name: "description", content: "Meet the top performers and achievers of the UrbanNest Properties family." }]
    });
    const DUMMY_PHOTOS = [
      "photo-1500648767791-00dcc994a43e",
      "photo-1494790108377-be9c29b29330",
      "photo-1507003211169-0a1dd7228f2d",
      "photo-1534528741775-53994a69daeb"
    ];
    const srcFor = (file, w) => {
      const index = [...file].reduce((sum, char) => sum + char.charCodeAt(0), 0) % DUMMY_PHOTOS.length;
      return `https://images.unsplash.com/${DUMMY_PHOTOS[index]}?auto=format&fit=crop&w=${w}&q=80`;
    };
    const photos = computed(() => achievers$1);
    const bannerPhotos = computed(() => {
      const list = photos.value.slice(0, 8);
      return [...list, ...list];
    });
    const active = ref(null);
    const root = ref(null);
    const ready = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<main${ssrRenderAttrs(mergeProps({
        ref_key: "root",
        ref: root,
        class: ["achievers", { ready: unref(ready) }]
      }, _attrs))} data-v-1bf43d11><section class="hero" data-v-1bf43d11><div class="hero-bg" aria-hidden="true" data-v-1bf43d11><div class="track" data-v-1bf43d11><!--[-->`);
      ssrRenderList(unref(bannerPhotos), (a, i) => {
        _push(`<img${ssrRenderAttr("src", srcFor(a.file, 500))} alt="" referrerpolicy="no-referrer" data-v-1bf43d11>`);
      });
      _push(`<!--]--></div></div><div class="hero-shade" aria-hidden="true" data-v-1bf43d11></div><div class="container hero-content" data-v-1bf43d11><nav class="crumbs" aria-label="Breadcrumb" data-v-1bf43d11>`);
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
      _push(`<span data-v-1bf43d11>/</span><span class="current" data-v-1bf43d11>Our Achievers</span></nav><div class="hero-main" data-v-1bf43d11><p class="eyebrow" data-v-1bf43d11>UrbanNest Properties Family</p><h1 data-v-1bf43d11>Our <em data-v-1bf43d11>achievers</em></h1><p class="lead" data-v-1bf43d11> The people behind every registry, mutation and possession. Moments from the UrbanNest Properties family that celebrate effort, trust and growth. </p><ul class="chips" data-v-1bf43d11><li data-v-1bf43d11>Registry</li><li data-v-1bf43d11>Mutation</li><li data-v-1bf43d11>Possession</li></ul></div><div class="hero-foot" data-v-1bf43d11><div class="rule" data-v-1bf43d11><span data-v-1bf43d11>${ssrInterpolate(String(unref(photos).length).padStart(2, "0"))} photographs</span></div><button type="button" class="scroll" data-v-1bf43d11><span data-v-1bf43d11>Scroll</span><i aria-hidden="true" data-v-1bf43d11></i></button></div></div></section><section id="wall" class="wall" data-v-1bf43d11><div class="container" data-v-1bf43d11><div class="grid" data-v-1bf43d11><!--[-->`);
      ssrRenderList(unref(photos), (a, i) => {
        _push(`<button type="button" class="frame"${ssrRenderAttr("aria-label", `Open photograph ${i + 1}`)} data-v-1bf43d11><img${ssrRenderAttr("src", srcFor(a.file, 700))}${ssrRenderAttr("alt", a.name || `UrbanNest Properties achiever ${i + 1}`)}${ssrRenderAttr("loading", i < 4 ? "eager" : "lazy")} referrerpolicy="no-referrer" data-v-1bf43d11><span class="no" data-v-1bf43d11>${ssrInterpolate(String(i + 1).padStart(2, "0"))}</span></button>`);
      });
      _push(`<!--]--></div></div></section><section class="cta" data-v-1bf43d11><div class="container cta-inner reveal" data-v-1bf43d11><h2 data-v-1bf43d11>Build your career with UrbanNest Properties.</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Talk to our team`);
          } else {
            return [
              createTextVNode("Talk to our team")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section>`);
      if (unref(active) !== null && unref(photos)[unref(active)]) {
        _push(`<div class="lightbox" role="dialog" aria-modal="true" data-v-1bf43d11><button class="lb-close" aria-label="Close" data-v-1bf43d11>\xD7</button><button class="lb-nav prev" aria-label="Previous" data-v-1bf43d11>\u2039</button><figure data-v-1bf43d11><img${ssrRenderAttr("src", srcFor(unref(photos)[unref(active)].file, 1400))}${ssrRenderAttr("alt", unref(photos)[unref(active)].name || "UrbanNest Properties achiever")} referrerpolicy="no-referrer" data-v-1bf43d11><figcaption data-v-1bf43d11>${ssrInterpolate(unref(active) + 1)} / ${ssrInterpolate(unref(photos).length)}</figcaption></figure><button class="lb-nav next" aria-label="Next" data-v-1bf43d11>\u203A</button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/achievers.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const achievers = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1bf43d11"]]);

export { achievers as default };
//# sourceMappingURL=achievers-Cgduxr3l.mjs.map
