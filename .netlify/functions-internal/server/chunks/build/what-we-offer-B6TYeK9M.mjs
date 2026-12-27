import { _ as _export_sfc, a as __nuxt_component_0$2, s as stats, o as offer } from './server.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, createVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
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
  __name: "what-we-offer",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "What We Offer | UrbanNest Properties",
      meta: [{
        name: "description",
        content: "Explore premium farmhouse communities, residential plots, thoughtfully planned amenities, and personal guidance from UrbanNest Properties."
      }]
    });
    const openFaq = ref(0);
    const experiences = [
      {
        number: "01",
        title: "Farmhouse communities",
        text: "Space to slow down, breathe, and make a home of your own\u2014within thoughtfully planned communities in sought-after locations.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
        alt: "Open landscape at a UrbanNest Properties farmhouse community"
      },
      {
        number: "02",
        title: "Residential plots",
        text: "A considered starting point for your future home, with project options near developing infrastructure and key corridors.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
        alt: "Residential development by UrbanNest Properties"
      },
      {
        number: "03",
        title: "A more personal approach",
        text: "Get clear answers, explore the location, and understand the next steps with support from our property team.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
        alt: "UrbanNest Properties property advisor assisting a client"
      }
    ];
    const values = [
      { title: "Room to belong", text: "Landscaped surroundings and generous open space create a more relaxed pace of living." },
      { title: "Comfort in the details", text: "From practical parking to security and leisure, everyday needs are part of the conversation." },
      { title: "Guidance, not guesswork", text: "Our team helps you compare locations, explore a project, and plan a personal site visit." }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "offer-page" }, _attrs))} data-v-16110df0><section class="offer-hero" data-v-16110df0><div class="hero-image" aria-hidden="true" data-v-16110df0></div><div class="hero-shade" aria-hidden="true" data-v-16110df0></div><div class="container hero-content" data-v-16110df0><p class="eyebrow" data-v-16110df0><span data-v-16110df0></span> A better way to find your place</p><h1 data-v-16110df0>Space to live<br data-v-16110df0><em data-v-16110df0>life your way.</em></h1><p class="hero-copy" data-v-16110df0>From considered plots to private farmhouse living, discover a more personal approach to finding land and a place to call your own.</p><div class="hero-actions" data-v-16110df0>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/projects",
        class: "button button-gold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Explore our projects <span aria-hidden="true" data-v-16110df0${_scopeId}>\u2197</span>`);
          } else {
            return [
              createTextVNode("Explore our projects "),
              createVNode("span", { "aria-hidden": "true" }, "\u2197")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="#experience" class="text-link" data-v-16110df0>Discover what we offer <span aria-hidden="true" data-v-16110df0>\u2193</span></a></div><div class="hero-foot" data-v-16110df0><span data-v-16110df0>URBANNEST PROPERTIES</span><span data-v-16110df0>NOIDA \xB7 VRINDAVAN \xB7 DEHRADUN</span></div></div><div class="hero-index" aria-hidden="true" data-v-16110df0>01 <span data-v-16110df0>/</span> 03</div></section><section class="intro section-pad" data-v-16110df0><div class="container intro-grid" data-v-16110df0><p class="eyebrow dark" data-v-16110df0><span data-v-16110df0></span> Thoughtfully considered</p><div data-v-16110df0><h2 data-v-16110df0>More than a plot.<br data-v-16110df0><em data-v-16110df0>A place to make yours.</em></h2><p class="intro-copy" data-v-16110df0>We bring together open landscapes, practical community features, and a human approach to property. Whether you are looking for a weekend retreat or planning for the future, our team helps you find the right next step.</p><div class="proof-row" data-v-16110df0><!--[-->`);
      ssrRenderList(unref(stats).slice(0, 2), (item) => {
        _push(`<div class="proof" data-v-16110df0><strong data-v-16110df0>${ssrInterpolate(item.value)}${ssrInterpolate(item.suffix)}</strong><span data-v-16110df0>${ssrInterpolate(item.label)}</span></div>`);
      });
      _push(`<!--]--><div class="proof note" data-v-16110df0><strong data-v-16110df0>Personal</strong><span data-v-16110df0>guidance at every step</span></div></div></div></div></section><section id="experience" class="experiences section-pad" data-v-16110df0><div class="container" data-v-16110df0><div class="section-heading" data-v-16110df0><div data-v-16110df0><p class="eyebrow dark" data-v-16110df0><span data-v-16110df0></span> What we offer</p><h2 data-v-16110df0>Find the setting<br data-v-16110df0><em data-v-16110df0>that feels like you.</em></h2></div><p data-v-16110df0>Every journey is different. Explore the ways we help you bring your plans for land and living closer to reality.</p></div><div class="experience-list" data-v-16110df0><!--[-->`);
      ssrRenderList(experiences, (item) => {
        _push(`<article class="experience-card" data-v-16110df0><div class="experience-photo" data-v-16110df0><img${ssrRenderAttr("src", item.image)}${ssrRenderAttr("alt", item.alt)} loading="lazy" data-v-16110df0></div><div class="experience-content" data-v-16110df0><span class="number" data-v-16110df0>${ssrInterpolate(item.number)}</span><h3 data-v-16110df0>${ssrInterpolate(item.title)}</h3><p data-v-16110df0>${ssrInterpolate(item.text)}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/projects",
          class: "arrow-link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Explore projects <span aria-hidden="true" data-v-16110df0${_scopeId}>\u2197</span>`);
            } else {
              return [
                createTextVNode("Explore projects "),
                createVNode("span", { "aria-hidden": "true" }, "\u2197")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></article>`);
      });
      _push(`<!--]--></div></div></section><section class="amenities section-pad" data-v-16110df0><div class="container amenity-grid" data-v-16110df0><div class="amenity-copy" data-v-16110df0><p class="eyebrow light" data-v-16110df0><span data-v-16110df0></span> Made for the everyday</p><h2 data-v-16110df0>Little details.<br data-v-16110df0><em data-v-16110df0>A richer life.</em></h2><p data-v-16110df0>Our communities are designed around the things that make time at home feel special\u2014from open green space to places to gather, unwind, and enjoy time together.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "button button-outline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Talk to our team <span aria-hidden="true" data-v-16110df0${_scopeId}>\u2197</span>`);
          } else {
            return [
              createTextVNode("Talk to our team "),
              createVNode("span", { "aria-hidden": "true" }, "\u2197")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="amenity-tiles" data-v-16110df0><!--[-->`);
      ssrRenderList(unref(offer).tiles, (tile, index) => {
        _push(`<article class="${ssrRenderClass([{ photo: tile.image, wide: index === 0 || index === 3 }, "amenity-tile"])}" data-v-16110df0>`);
        if (tile.image) {
          _push(`<img${ssrRenderAttr("src", tile.image)} alt="" loading="lazy" data-v-16110df0>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="tile-number" data-v-16110df0>0${ssrInterpolate(index + 1)}</span><h3 data-v-16110df0>${ssrInterpolate(tile.title)}</h3><span class="tile-mark" aria-hidden="true" data-v-16110df0>\u2197</span></article>`);
      });
      _push(`<!--]--></div></div></section><section class="values section-pad" data-v-16110df0><div class="container" data-v-16110df0><div class="section-heading values-heading" data-v-16110df0><div data-v-16110df0><p class="eyebrow dark" data-v-16110df0><span data-v-16110df0></span> The UrbanNest Properties difference</p><h2 data-v-16110df0>Thoughtful from<br data-v-16110df0><em data-v-16110df0>the very beginning.</em></h2></div><p data-v-16110df0>A property decision deserves clarity and care. We stay close to the details so you can focus on what matters to you.</p></div><div class="value-grid" data-v-16110df0><!--[-->`);
      ssrRenderList(values, (value, index) => {
        _push(`<article class="value-card" data-v-16110df0><span data-v-16110df0>0${ssrInterpolate(index + 1)}</span><h3 data-v-16110df0>${ssrInterpolate(value.title)}</h3><p data-v-16110df0>${ssrInterpolate(value.text)}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="faqs section-pad" data-v-16110df0><div class="container faq-grid" data-v-16110df0><div class="faq-heading" data-v-16110df0><p class="eyebrow dark" data-v-16110df0><span data-v-16110df0></span> A few helpful answers</p><h2 data-v-16110df0>Good to<br data-v-16110df0><em data-v-16110df0>know.</em></h2><p data-v-16110df0>Have another question? Our team is happy to help you explore the details.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "arrow-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Get in touch <span aria-hidden="true" data-v-16110df0${_scopeId}>\u2197</span>`);
          } else {
            return [
              createTextVNode("Get in touch "),
              createVNode("span", { "aria-hidden": "true" }, "\u2197")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="faq-list" data-v-16110df0><!--[-->`);
      ssrRenderList(unref(offer).faqs, (faq, index) => {
        _push(`<article class="${ssrRenderClass([{ expanded: unref(openFaq) === index }, "faq-item"])}" data-v-16110df0><h3 data-v-16110df0><button type="button"${ssrRenderAttr("aria-expanded", unref(openFaq) === index)} data-v-16110df0><span data-v-16110df0>${ssrInterpolate(faq.q)}</span><span class="faq-icon" aria-hidden="true" data-v-16110df0>${ssrInterpolate(unref(openFaq) === index ? "\u2212" : "+")}</span></button></h3><div class="${ssrRenderClass([{ visible: unref(openFaq) === index }, "faq-answer"])}" data-v-16110df0><p data-v-16110df0>${ssrInterpolate(faq.a.replace(/<\/?strong>/g, ""))}</p></div></article>`);
      });
      _push(`<!--]--></div></div></section><section class="closing-cta" data-v-16110df0><div class="container cta-inner" data-v-16110df0><p class="eyebrow light" data-v-16110df0><span data-v-16110df0></span> Your next chapter starts here</p><h2 data-v-16110df0>Let&#39;s find a place<br data-v-16110df0><em data-v-16110df0>that feels like yours.</em></h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "button button-gold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Plan a conversation <span aria-hidden="true" data-v-16110df0${_scopeId}>\u2197</span>`);
          } else {
            return [
              createTextVNode("Plan a conversation "),
              createVNode("span", { "aria-hidden": "true" }, "\u2197")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/what-we-offer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const whatWeOffer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-16110df0"]]);

export { whatWeOffer as default };
//# sourceMappingURL=what-we-offer-B6TYeK9M.mjs.map
