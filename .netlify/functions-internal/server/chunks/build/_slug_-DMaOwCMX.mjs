import { _ as _export_sfc, u as useRoute, b as createError, a as __nuxt_component_0$2 } from './server.mjs';
import { defineComponent, computed, ref, reactive, mergeProps, withCtx, createTextVNode, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import { p as projectsData } from './projects-DkA3EbvB.mjs';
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

const PHONE = "+919876543210";
const PHONE_LABEL = "+91-9876543210";
const EMAIL = "info@urbannest.example";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const project = projectsData.find((p) => p.slug === String(route.params.slug));
    if (!project) {
      throw createError({ statusCode: 404, statusMessage: "Project not found", fatal: true });
    }
    useHead({
      title: `${project.name} | UrbanNest Properties`,
      meta: [{ name: "description", content: project.shortSummary }]
    });
    const others = projectsData.filter((p) => p.slug !== project.slug).slice(0, 3);
    const photos = [...new Map([{ src: project.image, caption: project.name }, ...project.gallery].map((g) => [g.src, g])).values()];
    const shown = photos.slice(0, 5);
    const video = project.video;
    const ytId = computed(() => {
      var _a;
      const m = (_a = video == null ? void 0 : video.src) == null ? void 0 : _a.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
      return m ? m[1] : "";
    });
    const isFile = computed(() => {
      var _a;
      return /\.(mp4|webm|mov)(\?|$)/i.test((_a = video == null ? void 0 : video.src) != null ? _a : "");
    });
    const playing = ref(false);
    const lightbox = ref(null);
    const form = reactive({ name: "", phone: "", message: "" });
    const sent = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "detail" }, _attrs))} data-v-d4a80c5d><div class="topband" aria-hidden="true" data-v-d4a80c5d></div><section class="intro" data-v-d4a80c5d><div class="container" data-v-d4a80c5d><nav class="crumbs" aria-label="Breadcrumb" data-v-d4a80c5d>`);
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
      _push(`<span data-v-d4a80c5d>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/projects" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Projects`);
          } else {
            return [
              createTextVNode("Projects")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span data-v-d4a80c5d>/</span><span class="current" data-v-d4a80c5d>${ssrInterpolate(unref(project).name)}</span></nav><div class="intro-grid" data-v-d4a80c5d><div data-v-d4a80c5d><span class="${ssrRenderClass([{ done: unref(project).status === "Delivered" }, "chip"])}" data-v-d4a80c5d>${ssrInterpolate(unref(project).status)}</span><h1 data-v-d4a80c5d>${ssrInterpolate(unref(project).name)}</h1><p class="tagline" data-v-d4a80c5d>${ssrInterpolate(unref(project).tagline)}</p><p class="where" data-v-d4a80c5d><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" data-v-d4a80c5d><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" data-v-d4a80c5d></path></svg> ${ssrInterpolate(unref(project).location)}</p></div><div class="price-box" data-v-d4a80c5d><small data-v-d4a80c5d>Starts from</small><strong data-v-d4a80c5d>${ssrInterpolate(unref(project).price)}</strong><a href="#enquire" class="btn-gold" data-v-d4a80c5d>Book a site visit</a></div></div><div class="mosaic-wrap" data-v-d4a80c5d><div class="${ssrRenderClass([`m${unref(shown).length}`, "mosaic"])}" data-v-d4a80c5d><!--[-->`);
      ssrRenderList(unref(shown), (g, i) => {
        _push(`<button type="button" class="${ssrRenderClass([{ big: i === 0 }, "tile"])}"${ssrRenderAttr("aria-label", `View ${g.caption}`)} data-v-d4a80c5d><img${ssrRenderAttr("src", g.src)}${ssrRenderAttr("alt", g.caption)}${ssrRenderAttr("loading", i === 0 ? "eager" : "lazy")} data-v-d4a80c5d></button>`);
      });
      _push(`<!--]--></div>`);
      if (photos.length > 1) {
        _push(`<button type="button" class="all-photos" data-v-d4a80c5d>View all ${ssrInterpolate(photos.length)} photos</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></section><section class="facts" data-v-d4a80c5d><div class="container facts-grid" data-v-d4a80c5d><!--[-->`);
      ssrRenderList(unref(project).facts, (f) => {
        _push(`<div data-v-d4a80c5d><small data-v-d4a80c5d>${ssrInterpolate(f.label)}</small><strong data-v-d4a80c5d>${ssrInterpolate(f.value)}</strong></div>`);
      });
      _push(`<!--]--></div></section><section class="section overview" data-v-d4a80c5d><div class="container two-col" data-v-d4a80c5d><div data-v-d4a80c5d><h2 data-v-d4a80c5d>About ${ssrInterpolate(unref(project).name)}</h2><!--[-->`);
      ssrRenderList(unref(project).overview, (para, i) => {
        _push(`<p class="${ssrRenderClass([{ first: i === 0 }, "lead"])}" data-v-d4a80c5d>${ssrInterpolate(para)}</p>`);
      });
      _push(`<!--]-->`);
      if (unref(project).documents.length) {
        _push(`<div class="docs" data-v-d4a80c5d><!--[-->`);
        ssrRenderList(unref(project).documents, (d) => {
          _push(`<a${ssrRenderAttr("href", d.url)} target="_blank" rel="noopener" class="doc" data-v-d4a80c5d><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" data-v-d4a80c5d><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Zm0 0v5h5M9 13h6M9 17h6" data-v-d4a80c5d></path></svg><span data-v-d4a80c5d>${ssrInterpolate(d.label)}</span><em data-v-d4a80c5d>PDF</em></a>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><aside id="enquire" class="enquiry" data-v-d4a80c5d><h3 data-v-d4a80c5d>Plan a visit</h3><p data-v-d4a80c5d>Our team will call you back and arrange a site visit.</p><form data-v-d4a80c5d><label data-v-d4a80c5d>Full name<input${ssrRenderAttr("value", unref(form).name)} required autocomplete="name" data-v-d4a80c5d></label><label data-v-d4a80c5d>Phone<input${ssrRenderAttr("value", unref(form).phone)} required type="tel" autocomplete="tel" data-v-d4a80c5d></label><label data-v-d4a80c5d>Message<textarea rows="3" data-v-d4a80c5d>${ssrInterpolate(unref(form).message)}</textarea></label><button type="submit" class="btn-gold full" data-v-d4a80c5d>Send enquiry</button></form>`);
      if (unref(sent)) {
        _push(`<p class="ok" data-v-d4a80c5d>Your mail app should open with the enquiry ready to send.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="direct" data-v-d4a80c5d><a${ssrRenderAttr("href", `tel:${PHONE}`)} data-v-d4a80c5d>${ssrInterpolate(PHONE_LABEL)}</a><a${ssrRenderAttr("href", `mailto:${EMAIL}`)} data-v-d4a80c5d>${ssrInterpolate(EMAIL)}</a></div></aside></div></section>`);
      if (unref(video) && unref(video).src) {
        _push(`<section class="section video-sec" data-v-d4a80c5d><div class="container" data-v-d4a80c5d><h2 data-v-d4a80c5d>Watch the project</h2><div class="video-frame" data-v-d4a80c5d>`);
        if (unref(isFile)) {
          _push(`<video${ssrRenderAttr("src", unref(video).src)}${ssrRenderAttr("poster", unref(video).poster)} controls playsinline preload="metadata" data-v-d4a80c5d></video>`);
        } else if (unref(ytId)) {
          _push(`<!--[-->`);
          if (unref(playing)) {
            _push(`<iframe${ssrRenderAttr("src", `https://www.youtube.com/embed/${unref(ytId)}?autoplay=1&rel=0`)}${ssrRenderAttr("title", unref(video).title)} allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen data-v-d4a80c5d></iframe>`);
          } else {
            _push(`<button type="button" class="play" style="${ssrRenderStyle({ backgroundImage: `url(${unref(video).poster})` })}"${ssrRenderAttr("aria-label", `Play ${unref(video).title}`)} data-v-d4a80c5d><span data-v-d4a80c5d><svg viewBox="0 0 24 24" width="30" height="30" data-v-d4a80c5d><path fill="currentColor" d="M8 5v14l11-7z" data-v-d4a80c5d></path></svg></span></button>`);
          }
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></section>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(project).highlights.length) {
        _push(`<section class="section connect" data-v-d4a80c5d><div class="container" data-v-d4a80c5d><h2 data-v-d4a80c5d>Everything within reach</h2><div class="connect-grid" data-v-d4a80c5d><!--[-->`);
        ssrRenderList(unref(project).highlights, (h) => {
          _push(`<div class="stop" data-v-d4a80c5d><strong data-v-d4a80c5d>${ssrInterpolate(h.minutes)}<small data-v-d4a80c5d> min</small></strong><span data-v-d4a80c5d>${ssrInterpolate(h.name)}</span></div>`);
        });
        _push(`<!--]--></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(project).amenities.length) {
        _push(`<section class="section amenities" data-v-d4a80c5d><div class="container" data-v-d4a80c5d><h2 data-v-d4a80c5d>Amenities</h2><ul data-v-d4a80c5d><!--[-->`);
        ssrRenderList(unref(project).amenities, (a) => {
          _push(`<li data-v-d4a80c5d>${ssrInterpolate(a)}</li>`);
        });
        _push(`<!--]--></ul></div></section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<section class="section location" data-v-d4a80c5d><div class="container two-col" data-v-d4a80c5d><div data-v-d4a80c5d><h2 data-v-d4a80c5d>Location</h2><p class="lead first" data-v-d4a80c5d>${ssrInterpolate(unref(project).location)}</p><a${ssrRenderAttr("href", `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unref(project).name + " " + unref(project).location)}`)} target="_blank" rel="noopener" class="btn-outline" data-v-d4a80c5d>Open in Google Maps</a></div><img${ssrRenderAttr("src", unref(project).mapImage)}${ssrRenderAttr("alt", `Map of ${unref(project).name}`)} loading="lazy" data-v-d4a80c5d></div></section><section class="section more" data-v-d4a80c5d><div class="container" data-v-d4a80c5d><h2 data-v-d4a80c5d>More projects</h2><div class="more-grid" data-v-d4a80c5d><!--[-->`);
      ssrRenderList(unref(others), (o) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: o.slug,
          to: { name: "projects-slug", params: { slug: o.slug } },
          class: "mini"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img${ssrRenderAttr("src", o.cardImage || o.image)}${ssrRenderAttr("alt", o.name)} loading="lazy" data-v-d4a80c5d${_scopeId}><div data-v-d4a80c5d${_scopeId}><small data-v-d4a80c5d${_scopeId}>${ssrInterpolate(o.city)} \xB7 ${ssrInterpolate(o.status)}</small><strong data-v-d4a80c5d${_scopeId}>${ssrInterpolate(o.name)}</strong></div>`);
            } else {
              return [
                createVNode("img", {
                  src: o.cardImage || o.image,
                  alt: o.name,
                  loading: "lazy"
                }, null, 8, ["src", "alt"]),
                createVNode("div", null, [
                  createVNode("small", null, toDisplayString(o.city) + " \xB7 " + toDisplayString(o.status), 1),
                  createVNode("strong", null, toDisplayString(o.name), 1)
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section><div class="callbar" data-v-d4a80c5d><a${ssrRenderAttr("href", `tel:${PHONE}`)} data-v-d4a80c5d>Call</a><a href="#enquire" class="gold" data-v-d4a80c5d>Book a site visit</a></div>`);
      if (unref(lightbox) !== null) {
        _push(`<div class="lightbox" role="dialog" aria-modal="true" data-v-d4a80c5d><button class="lb-close" aria-label="Close" data-v-d4a80c5d>\xD7</button><button class="lb-nav prev" aria-label="Previous" data-v-d4a80c5d>\u2039</button><figure data-v-d4a80c5d><img${ssrRenderAttr("src", photos[unref(lightbox)].src)}${ssrRenderAttr("alt", photos[unref(lightbox)].caption)} data-v-d4a80c5d><figcaption data-v-d4a80c5d>${ssrInterpolate(photos[unref(lightbox)].caption)} (${ssrInterpolate(unref(lightbox) + 1)}/${ssrInterpolate(photos.length)})</figcaption></figure><button class="lb-nav next" aria-label="Next" data-v-d4a80c5d>\u203A</button></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _slug_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d4a80c5d"]]);

export { _slug_ as default };
//# sourceMappingURL=_slug_-DMaOwCMX.mjs.map
