import { defineComponent, ref, mergeProps, unref, computed, watch, nextTick, withCtx, createTextVNode, createVNode, openBlock, createBlock, toDisplayString, reactive, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderStyle, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { _ as _export_sfc, h as heroSlides, w as whoWeAre, s as stats, a as __nuxt_component_0$2, o as offer, c as contact, p as projects } from './server.mjs';
import { p as projectsData } from './projects-DkA3EbvB.mjs';
import { a as achievers$1 } from './achievers-DsZ3BYct.mjs';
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

const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "HeroSlider",
  __ssrInlineRender: true,
  setup(__props) {
    const current = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "home",
        class: "hero",
        "aria-roledescription": "carousel"
      }, _attrs))} data-v-0d7be44a><!--[-->`);
      ssrRenderList(unref(heroSlides), (s, i) => {
        _push(`<div class="${ssrRenderClass([{ active: i === unref(current) }, "slide"])}"${ssrRenderAttr("aria-hidden", i !== unref(current))} data-v-0d7be44a><img${ssrRenderAttr("src", s.image)} alt="" class="bg"${ssrRenderAttr("loading", i === 0 ? "eager" : "lazy")} data-v-0d7be44a><div class="overlay" data-v-0d7be44a></div><div class="container content" data-v-0d7be44a><span class="tag" data-v-0d7be44a><i data-v-0d7be44a></i>${ssrInterpolate(s.label)}</span><h1 data-v-0d7be44a>${ssrInterpolate(s.title)}<br data-v-0d7be44a><em data-v-0d7be44a>${ssrInterpolate(s.accent)}</em></h1><p data-v-0d7be44a>${ssrInterpolate(s.subtitle)}</p><div class="actions" data-v-0d7be44a><a href="#projects" class="pill pill-gold" data-v-0d7be44a>Explore Verified Properties <span data-v-0d7be44a>\u2192</span></a><a href="#consultation" class="pill pill-outline" data-v-0d7be44a>Talk to Property Advisor</a></div></div></div>`);
      });
      _push(`<!--]--><button class="arrow left" aria-label="Previous slide" data-v-0d7be44a>\u2039</button><button class="arrow right" aria-label="Next slide" data-v-0d7be44a>\u203A</button><div class="dots" data-v-0d7be44a><!--[-->`);
      ssrRenderList(unref(heroSlides), (_, i) => {
        _push(`<button class="${ssrRenderClass({ active: i === unref(current) })}"${ssrRenderAttr("aria-label", `Slide ${i + 1}`)} data-v-0d7be44a></button>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
});
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HeroSlider.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-0d7be44a"]]);
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "WhoWeAre",
  __ssrInlineRender: true,
  setup(__props) {
    const root = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "about",
        ref_key: "root",
        ref: root,
        class: "section about"
      }, _attrs))} data-v-35812dad><div class="container grid" data-v-35812dad><div class="media reveal" data-v-35812dad><div class="frame" data-v-35812dad><img${ssrRenderAttr("src", unref(whoWeAre).image)} alt="UrbanNest Properties farmhouse" loading="lazy" data-v-35812dad></div><div class="badge" data-v-35812dad><strong data-v-35812dad>${ssrInterpolate(unref(whoWeAre).badge.value)}</strong><span data-v-35812dad>${ssrInterpolate(unref(whoWeAre).badge.label)}</span></div><img${ssrRenderAttr("src", unref(whoWeAre).circle)} alt="Our team with clients" class="circle" loading="lazy" data-v-35812dad></div><div class="text reveal" data-v-35812dad><span class="label" data-v-35812dad>Who We Are</span><h2 class="h2" data-v-35812dad>${ssrInterpolate(unref(whoWeAre).title)}</h2><p data-v-35812dad>${(_a = unref(whoWeAre).body) != null ? _a : ""}</p><a href="#consultation" class="btn-sq" data-v-35812dad>About Us</a></div></div></section>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WhoWeAre.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-35812dad"]]);
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "StatsCounter",
  __ssrInlineRender: true,
  setup(__props) {
    const root = ref(null);
    const shown = ref(stats.map(() => 0));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        ref_key: "root",
        ref: root,
        class: "stats"
      }, _attrs))} data-v-7b6a6e20><div class="container" data-v-7b6a6e20><div class="card" data-v-7b6a6e20><!--[-->`);
      ssrRenderList(unref(stats), (s, i) => {
        _push(`<div class="stat" data-v-7b6a6e20><strong data-v-7b6a6e20>${ssrInterpolate(unref(shown)[i].toLocaleString("en-IN"))}<span data-v-7b6a6e20>${ssrInterpolate(s.suffix)}</span></strong><p data-v-7b6a6e20>${ssrInterpolate(s.label)}</p></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/StatsCounter.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-7b6a6e20"]]);
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "ProjectsSection",
  __ssrInlineRender: true,
  setup(__props) {
    const projects2 = projectsData;
    const tabs = ["All", ...new Set(projects2.map((p) => p.city))];
    const active = ref("All");
    const visible = computed(() => active.value === "All" ? projects2 : projects2.filter((p) => p.city === active.value));
    const track = ref(null);
    const atStart = ref(true);
    const atEnd = ref(false);
    function update() {
      const el = track.value;
      if (!el) return;
      atStart.value = el.scrollLeft <= 4;
      atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    }
    watch(active, () => nextTick(() => {
      var _a;
      (_a = track.value) == null ? void 0 : _a.scrollTo({ left: 0 });
      update();
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "projects",
        class: "section projects"
      }, _attrs))} data-v-cbf2e7aa><div class="container" data-v-cbf2e7aa><div class="head" data-v-cbf2e7aa><div data-v-cbf2e7aa><span class="kicker" data-v-cbf2e7aa>Verified Property Inventory</span><h2 class="h2" data-v-cbf2e7aa>Featured Real Estate Projects</h2><p data-v-cbf2e7aa>Browse verified farmhouses, farm plots and residential plot developments across Greenfield City, the Central Corridor, Lakeview Town and Hillcrest.</p></div><div class="head-actions" data-v-cbf2e7aa>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/projects",
        class: "view-all"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View All Properties <span data-v-cbf2e7aa${_scopeId}>\u2192</span>`);
          } else {
            return [
              createTextVNode("View All Properties "),
              createVNode("span", null, "\u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button class="circle-btn"${ssrIncludeBooleanAttr(unref(atStart)) ? " disabled" : ""} aria-label="Previous projects" data-v-cbf2e7aa>\u2039</button><button class="circle-btn"${ssrIncludeBooleanAttr(unref(atEnd)) ? " disabled" : ""} aria-label="Next projects" data-v-cbf2e7aa>\u203A</button></div></div><div class="tabs" role="tablist" data-v-cbf2e7aa><!--[-->`);
      ssrRenderList(tabs, (t) => {
        _push(`<button role="tab"${ssrRenderAttr("aria-selected", unref(active) === t)} class="${ssrRenderClass({ on: unref(active) === t })}" data-v-cbf2e7aa>`);
        if (t !== "All") {
          _push(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-cbf2e7aa><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" data-v-cbf2e7aa></path><circle cx="12" cy="10" r="2.5" data-v-cbf2e7aa></circle></svg>`);
        } else {
          _push(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-cbf2e7aa><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" data-v-cbf2e7aa></path></svg>`);
        }
        _push(` ${ssrInterpolate(t)}</button>`);
      });
      _push(`<!--]--></div><div class="track" data-v-cbf2e7aa><!--[-->`);
      ssrRenderList(unref(visible), (p) => {
        _push(`<article class="card" data-v-cbf2e7aa><div class="img" data-v-cbf2e7aa><img${ssrRenderAttr("src", p.cardImage || p.image)}${ssrRenderAttr("alt", p.name)} loading="lazy" data-v-cbf2e7aa><span class="status" data-v-cbf2e7aa>${ssrInterpolate(p.status)}</span></div><div class="body" data-v-cbf2e7aa><div class="meta" data-v-cbf2e7aa><span data-v-cbf2e7aa>${ssrInterpolate(p.type)}</span><span class="dev" data-v-cbf2e7aa>UrbanNest Properties</span></div><h3 data-v-cbf2e7aa>${ssrInterpolate(p.name)}</h3><p class="loc" data-v-cbf2e7aa><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-cbf2e7aa><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" data-v-cbf2e7aa></path><circle cx="12" cy="10" r="2.5" data-v-cbf2e7aa></circle></svg> ${ssrInterpolate(p.location)}</p><p class="desc" data-v-cbf2e7aa>${ssrInterpolate(p.shortSummary)}</p><div class="foot" data-v-cbf2e7aa><div class="price" data-v-cbf2e7aa><small data-v-cbf2e7aa>Starts from</small><strong data-v-cbf2e7aa>${ssrInterpolate(p.price)}</strong></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: { name: "projects-slug", params: { slug: p.slug } },
          class: "explore"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Explore <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" data-v-cbf2e7aa${_scopeId}><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" data-v-cbf2e7aa${_scopeId}></path></svg>`);
            } else {
              return [
                createTextVNode("Explore "),
                (openBlock(), createBlock("svg", {
                  width: "13",
                  height: "13",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2.2"
                }, [
                  createVNode("path", { d: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" })
                ]))
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div></article>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProjectsSection.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-cbf2e7aa"]]);
const dummyPhotos = [
  "photo-1500648767791-00dcc994a43e",
  "photo-1494790108377-be9c29b29330",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1534528741775-53994a69daeb"
];
const achievers = achievers$1.map((item, index2) => ({
  ...item,
  id: `achievement-${index2 + 1}`,
  src: `https://images.unsplash.com/${dummyPhotos[index2 % dummyPhotos.length]}?auto=format&fit=crop&w=900&q=80`,
  alt: item.name || `UrbanNest Properties achiever gallery photograph ${index2 + 1}`,
  number: String(index2 + 1).padStart(2, "0")
}));
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "AchieversSection",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "achievers-preview" }, _attrs))} data-v-a76e787c><div class="container" data-v-a76e787c><div class="preview-head" data-v-a76e787c><div data-v-a76e787c><span class="eyebrow" data-v-a76e787c><i data-v-a76e787c></i> Our Achievers</span><h2 data-v-a76e787c>Moments that mark<br data-v-a76e787c><em data-v-a76e787c>the journey.</em></h2></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/achievers",
        class: "view-all"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View all photographs <span aria-hidden="true" data-v-a76e787c${_scopeId}>\u2197</span>`);
          } else {
            return [
              createTextVNode("View all photographs "),
              createVNode("span", { "aria-hidden": "true" }, "\u2197")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="preview-grid" data-v-a76e787c><!--[-->`);
      ssrRenderList(unref(achievers).slice(0, 4), (photo) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: photo.id,
          to: "/achievers",
          class: "preview-photo"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img${ssrRenderAttr("src", photo.src)}${ssrRenderAttr("alt", photo.alt)} loading="lazy" data-v-a76e787c${_scopeId}><span class="photo-number" data-v-a76e787c${_scopeId}>${ssrInterpolate(photo.number)}</span>`);
            } else {
              return [
                createVNode("img", {
                  src: photo.src,
                  alt: photo.alt,
                  loading: "lazy"
                }, null, 8, ["src", "alt"]),
                createVNode("span", { class: "photo-number" }, toDisplayString(photo.number), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AchieversSection.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_4 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-a76e787c"]]);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "TestimonialsSection",
  __ssrInlineRender: true,
  setup(__props) {
    const testimonials = [
      {
        name: "Aarav Sharma",
        role: "Farmhouse Buyer",
        quote: "I had been looking for a peaceful farmhouse location away from the city. The team helped me understand the available options and guided me throughout the process. Overall, it was a smooth experience."
      },
      {
        name: "Rohit Verma",
        role: "Property Investor",
        quote: "What I liked most was the clarity in communication. The team explained the project details, location advantages and investment aspects properly. It made the decision-making process much easier."
      },
      {
        name: "Neha Kapoor",
        role: "Residential Plot Buyer",
        quote: "The site visit was well organised, and I got a clear understanding of the project layout. The team was helpful and answered all my questions patiently."
      },
      {
        name: "Vikram Singh",
        role: "Farmhouse Investor",
        quote: "I was exploring different farmhouse investment opportunities. The project presentation and location details helped me shortlist an option that matched my requirements."
      },
      {
        name: "Ankit Mehra",
        role: "Property Buyer",
        quote: "The overall experience was professional. From the initial enquiry to the site visit, the team stayed connected and helped me understand every important detail."
      },
      {
        name: "Priya Malhotra",
        role: "Farmhouse Buyer",
        quote: "I wanted a weekend getaway where my family could spend quality time. The farmhouse concept and peaceful surroundings were exactly what I was looking for."
      },
      {
        name: "Siddharth Jain",
        role: "Real Estate Investor",
        quote: "The team provided useful information about the project, connectivity and future development around the location. I appreciated their straightforward approach."
      },
      {
        name: "Karan Gupta",
        role: "Residential Plot Investor",
        quote: "Finding the right property requires patience and proper guidance. The team helped me compare different options and understand the available opportunities."
      },
      {
        name: "Megha Arora",
        role: "Farmhouse Buyer",
        quote: "I really liked the idea of having a private space surrounded by greenery. The team explained the project features clearly and made the site visit comfortable."
      },
      {
        name: "Rahul Bansal",
        role: "Property Investor",
        quote: "The project details and location information were presented clearly. I had a good experience interacting with the team and getting answers to my queries."
      },
      {
        name: "Amit Chawla",
        role: "Farmhouse Buyer",
        quote: "The entire enquiry experience was quite convenient. The team was responsive, shared the necessary information and helped me understand the next steps."
      },
      {
        name: "\u0930\u093E\u091C\u0947\u0936 \u0915\u0941\u092E\u093E\u0930",
        role: "\u092B\u093E\u0930\u094D\u092E\u0939\u093E\u0909\u0938 \u0916\u0930\u0940\u0926\u0926\u093E\u0930",
        quote: "UrbanNest Properties \u0915\u0940 \u091F\u0940\u092E \u0928\u0947 \u092E\u0941\u091D\u0947 \u0938\u0939\u0940 \u091C\u0917\u0939 \u0914\u0930 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u0938\u092E\u091D\u0928\u0947 \u092E\u0947\u0902 \u092C\u0939\u0941\u0924 \u092E\u0926\u0926 \u0915\u0940\u0964 \u092A\u0942\u0930\u093E \u0905\u0928\u0941\u092D\u0935 \u092A\u0947\u0936\u0947\u0935\u0930 \u0914\u0930 \u092D\u0930\u094B\u0938\u0947\u092E\u0902\u0926 \u0930\u0939\u093E\u0964"
      },
      {
        name: "\u092A\u0942\u091C\u093E \u0936\u0930\u094D\u092E\u093E",
        role: "\u0930\u0947\u091C\u093C\u093F\u0921\u0947\u0902\u0936\u093F\u092F\u0932 \u092A\u094D\u0932\u0949\u091F \u0916\u0930\u0940\u0926\u0926\u093E\u0930",
        quote: "\u0938\u093E\u0907\u091F \u0935\u093F\u091C\u093C\u093F\u091F \u092C\u0939\u0941\u0924 \u0905\u091A\u094D\u091B\u0940 \u0924\u0930\u0939 \u0906\u092F\u094B\u091C\u093F\u0924 \u0925\u0940 \u0914\u0930 \u091F\u0940\u092E \u0928\u0947 \u0939\u0930 \u0938\u0935\u093E\u0932 \u0915\u093E \u0938\u094D\u092A\u0937\u094D\u091F \u091C\u0935\u093E\u092C \u0926\u093F\u092F\u093E\u0964 \u092E\u0941\u091D\u0947 \u0928\u093F\u0930\u094D\u0923\u092F \u0932\u0947\u0928\u0947 \u092E\u0947\u0902 \u0915\u093E\u092B\u0940 \u0906\u0938\u093E\u0928\u0940 \u0939\u0941\u0908\u0964"
      },
      {
        name: "\u0938\u0902\u0926\u0940\u092A \u0938\u093F\u0902\u0939",
        role: "\u0930\u093F\u092F\u0932 \u090F\u0938\u094D\u091F\u0947\u091F \u0928\u093F\u0935\u0947\u0936\u0915",
        quote: "\u092E\u0941\u091D\u0947 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u0915\u0940 \u0932\u094B\u0915\u0947\u0936\u0928, \u0915\u0928\u0947\u0915\u094D\u091F\u093F\u0935\u093F\u091F\u0940 \u0914\u0930 \u092D\u0935\u093F\u0937\u094D\u092F \u0915\u0940 \u0938\u0902\u092D\u093E\u0935\u0928\u093E\u0913\u0902 \u0915\u0940 \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u0905\u091A\u094D\u091B\u0940 \u0932\u0917\u0940\u0964 \u091F\u0940\u092E \u0915\u093E \u0935\u094D\u092F\u0935\u0939\u093E\u0930 \u092C\u0939\u0941\u0924 \u0938\u0939\u092F\u094B\u0917\u092A\u0942\u0930\u094D\u0923 \u0930\u0939\u093E\u0964"
      },
      {
        name: "\u0905\u0928\u0940\u0924\u093E \u0917\u0941\u092A\u094D\u0924\u093E",
        role: "\u092A\u094D\u0930\u0949\u092A\u0930\u094D\u091F\u0940 \u0916\u0930\u0940\u0926\u0926\u093E\u0930",
        quote: "\u0936\u0941\u0930\u0941\u0906\u0924 \u0938\u0947 \u0932\u0947\u0915\u0930 \u0938\u093E\u0907\u091F \u0935\u093F\u091C\u093C\u093F\u091F \u0924\u0915 \u092A\u0942\u0930\u0940 \u092A\u094D\u0930\u0915\u094D\u0930\u093F\u092F\u093E \u092C\u0939\u0941\u0924 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093F\u0924 \u0930\u0939\u0940\u0964 \u091F\u0940\u092E \u0928\u0947 \u092C\u093F\u0928\u093E \u0915\u093F\u0938\u0940 \u0926\u092C\u093E\u0935 \u0915\u0947 \u0938\u092D\u0940 \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u0906\u0938\u093E\u0928\u0940 \u0938\u0947 \u0938\u092E\u091D\u093E\u0908\u0964"
      }
    ];
    const current = ref(0);
    const initials = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "testimonials",
        class: "section reviews"
      }, _attrs))} data-v-42b923d2><div class="container" data-v-42b923d2><div class="head" data-v-42b923d2><h2 class="h2" data-v-42b923d2>What Our Buyers &amp; Investors Say</h2></div><div class="card" data-v-42b923d2><svg class="qm" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-v-42b923d2><path d="M10 7H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v1a3 3 0 0 1-3 3M20 7h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v1a3 3 0 0 1-3 3" data-v-42b923d2></path></svg><div class="viewport" data-v-42b923d2><div class="slides" style="${ssrRenderStyle({ transform: `translateX(-${unref(current) * 100}%)` })}" data-v-42b923d2><!--[-->`);
      ssrRenderList(testimonials, (t, i) => {
        _push(`<figure${ssrRenderAttr("aria-hidden", i !== unref(current))} data-v-42b923d2><blockquote data-v-42b923d2> \u201C${ssrInterpolate(t.quote)}\u201D </blockquote><figcaption data-v-42b923d2><span class="avatar" data-v-42b923d2>${ssrInterpolate(initials(t.name))}</span><span data-v-42b923d2><strong data-v-42b923d2>${ssrInterpolate(t.name)}</strong><small data-v-42b923d2>${ssrInterpolate(t.role)}</small></span></figcaption></figure>`);
      });
      _push(`<!--]--></div></div><div class="foot" data-v-42b923d2><button class="circle-btn" aria-label="Previous review" data-v-42b923d2> \u2039 </button><button class="circle-btn" aria-label="Next review" data-v-42b923d2> \u203A </button></div></div></div></section>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TestimonialsSection.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_5 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-42b923d2"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "WhatWeOffer",
  __ssrInlineRender: true,
  setup(__props) {
    const root = ref(null);
    const openFaq = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "offer",
        ref_key: "root",
        ref: root,
        class: "section offer"
      }, _attrs))} data-v-e7c4d1dd><div class="container grid" data-v-e7c4d1dd><div class="left reveal" data-v-e7c4d1dd><span class="label gold" data-v-e7c4d1dd>What We Offer</span><h2 class="h2" data-v-e7c4d1dd>${ssrInterpolate(unref(offer).title)}</h2><div class="faqs" data-v-e7c4d1dd><!--[-->`);
      ssrRenderList(unref(offer).faqs, (f, i) => {
        var _a;
        _push(`<div class="${ssrRenderClass([{ open: unref(openFaq) === i }, "q"])}" data-v-e7c4d1dd><button${ssrRenderAttr("aria-expanded", unref(openFaq) === i)} data-v-e7c4d1dd><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-e7c4d1dd><path d="m6 9 6 6 6-6" data-v-e7c4d1dd></path></svg> ${ssrInterpolate(f.q)}</button><div class="a" data-v-e7c4d1dd><p data-v-e7c4d1dd>${(_a = f.a) != null ? _a : ""}</p></div></div>`);
      });
      _push(`<!--]--></div></div><div class="tiles reveal" data-v-e7c4d1dd><!--[-->`);
      ssrRenderList(unref(offer).tiles, (t) => {
        _push(`<div class="${ssrRenderClass([{ photo: t.image }, "tile"])}" data-v-e7c4d1dd>`);
        if (t.image) {
          _push(`<img${ssrRenderAttr("src", t.image)} alt="" loading="lazy" data-v-e7c4d1dd>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span data-v-e7c4d1dd>${ssrInterpolate(t.title)}</span></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WhatWeOffer.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_6 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-e7c4d1dd"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ConsultationForm",
  __ssrInlineRender: true,
  setup(__props) {
    const blank = { name: "", phone: "", email: "", project: "", visitDate: "", message: "", website: "" };
    const form = reactive({ ...blank });
    const state = ref("idle");
    const errorMsg = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "consultation",
        class: "section consult"
      }, _attrs))} data-v-a4cde2c0><div class="container grid" data-v-a4cde2c0><div class="info" data-v-a4cde2c0><span class="kicker light" data-v-a4cde2c0>Free Consultation</span><h2 class="h2" data-v-a4cde2c0>Book Your Site Visit Today</h2><p data-v-a4cde2c0>Share a few details and our property advisor will call you back within 24 hours to plan a personal site visit.</p><ul data-v-a4cde2c0><li data-v-a4cde2c0><span class="ic" data-v-a4cde2c0>\u260E</span><div data-v-a4cde2c0><small data-v-a4cde2c0>Call us</small><a${ssrRenderAttr("href", `tel:${unref(contact).phoneHref}`)} data-v-a4cde2c0>${ssrInterpolate(unref(contact).phone)}</a></div></li><li data-v-a4cde2c0><span class="ic" data-v-a4cde2c0>\u2709</span><div data-v-a4cde2c0><small data-v-a4cde2c0>Email</small><a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} data-v-a4cde2c0>${ssrInterpolate(unref(contact).email)}</a></div></li><li data-v-a4cde2c0><span class="ic" data-v-a4cde2c0>\u2316</span><div data-v-a4cde2c0><small data-v-a4cde2c0>Visit our office</small><span data-v-a4cde2c0>${ssrInterpolate(unref(contact).address)}</span></div></li></ul></div><form class="card" data-v-a4cde2c0><h3 data-v-a4cde2c0>Request a Consultation</h3><input${ssrRenderAttr("value", unref(form).website)} type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" data-v-a4cde2c0><div class="row" data-v-a4cde2c0><label data-v-a4cde2c0>Full Name*<input${ssrRenderAttr("value", unref(form).name)} required maxlength="80" placeholder="Your name" data-v-a4cde2c0></label><label data-v-a4cde2c0>Phone*<input${ssrRenderAttr("value", unref(form).phone)} type="tel" required pattern="[0-9+\\-\\s]{8,15}" placeholder="+91 98xxxxxxxx" data-v-a4cde2c0></label></div><div class="row" data-v-a4cde2c0><label data-v-a4cde2c0>Email<input${ssrRenderAttr("value", unref(form).email)} type="email" maxlength="120" placeholder="you@example.com" data-v-a4cde2c0></label><label data-v-a4cde2c0>Interested In <select data-v-a4cde2c0><option value="" data-v-a4cde2c0${ssrIncludeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, "") : ssrLooseEqual(unref(form).project, "")) ? " selected" : ""}>Select a project</option><!--[-->`);
      ssrRenderList(unref(projects), (p) => {
        _push(`<option data-v-a4cde2c0${ssrIncludeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, null) : ssrLooseEqual(unref(form).project, null)) ? " selected" : ""}>${ssrInterpolate(p.name)}</option>`);
      });
      _push(`<!--]--><option data-v-a4cde2c0${ssrIncludeBooleanAttr(Array.isArray(unref(form).project) ? ssrLooseContain(unref(form).project, null) : ssrLooseEqual(unref(form).project, null)) ? " selected" : ""}>Not sure yet</option></select></label></div><div class="row date-row" data-v-a4cde2c0><label data-v-a4cde2c0>Preferred Visit Date<input${ssrRenderAttr("value", unref(form).visitDate)} type="date" data-v-a4cde2c0></label></div><label data-v-a4cde2c0>Message<textarea rows="3" maxlength="1000" placeholder="Tell us what you&#39;re looking for" data-v-a4cde2c0>${ssrInterpolate(unref(form).message)}</textarea></label><button class="pill pill-dark submit"${ssrIncludeBooleanAttr(unref(state) === "sending") ? " disabled" : ""} data-v-a4cde2c0>${ssrInterpolate(unref(state) === "sending" ? "Sending\u2026" : "Get a Call Back")}</button>`);
      if (unref(state) === "success") {
        _push(`<p class="msg ok" role="status" data-v-a4cde2c0>Thank you! Our team will contact you shortly.</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(state) === "error") {
        _push(`<p class="msg err" role="alert" data-v-a4cde2c0>${ssrInterpolate(unref(errorMsg))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form></div></section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ConsultationForm.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_7 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-a4cde2c0"]]);
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_HeroSlider = __nuxt_component_0;
  const _component_WhoWeAre = __nuxt_component_1;
  const _component_StatsCounter = __nuxt_component_2;
  const _component_ProjectsSection = __nuxt_component_3;
  const _component_AchieversSection = __nuxt_component_4;
  const _component_TestimonialsSection = __nuxt_component_5;
  const _component_WhatWeOffer = __nuxt_component_6;
  const _component_ConsultationForm = __nuxt_component_7;
  _push(`<main${ssrRenderAttrs(_attrs)}>`);
  _push(ssrRenderComponent(_component_HeroSlider, null, null, _parent));
  _push(ssrRenderComponent(_component_WhoWeAre, null, null, _parent));
  _push(ssrRenderComponent(_component_StatsCounter, null, null, _parent));
  _push(ssrRenderComponent(_component_ProjectsSection, null, null, _parent));
  _push(ssrRenderComponent(_component_AchieversSection, null, null, _parent));
  _push(ssrRenderComponent(_component_TestimonialsSection, null, null, _parent));
  _push(ssrRenderComponent(_component_WhatWeOffer, null, null, _parent));
  _push(ssrRenderComponent(_component_ConsultationForm, null, null, _parent));
  _push(`</main>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { index as default };
//# sourceMappingURL=pages-9ZWwpa5b.mjs.map
