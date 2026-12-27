import { _ as _export_sfc, a as __nuxt_component_0$2, d as directors } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createVNode, openBlock, createBlock, unref, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrGetDirectiveProps, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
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

const SCALE = 14;
const PILL_W = 140;
const PILL_H = 38;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "About Us | UrbanNest Properties \u2014 Premium Farmhouse Living",
      meta: [{ name: "description", content: "Discover UrbanNest Properties: 15+ years of crafting premium farmhouse communities and land investments across Greenfield City, Lakeview Town, and Hillcrest." }],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Manrope:wght@400;500;600;700;800&display=swap"
        }
      ]
    });
    const prefersReduce = () => false;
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
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        el.style.transition = `opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)`;
        el.style.transitionDelay = `${delay}ms`;
        if (!("IntersectionObserver" in void 0)) return;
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
    const vInView = {
      mounted(el) {
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("in-view");
            observer.disconnect();
          }
        }, { threshold: 0.25 });
        observer.observe(el);
      }
    };
    const vCountUp = {
      mounted(el) {
        const raw = (el.textContent || "").trim();
        const m = raw.match(/^(\d+)(.*)$/);
        if (!m || prefersReduce()) return;
        const target = +m[1];
        const suffix = m[2];
        el.textContent = "0" + suffix;
        const io = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          const t0 = performance.now();
          const dur = 1800;
          const tick = (t) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }, { threshold: 0.6 });
        io.observe(el);
      }
    };
    const vMagnetic = {
      mounted(el) {
        return;
      }
    };
    const progress = ref(0);
    const parallaxEls = /* @__PURE__ */ new Set();
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const vh = (void 0).innerHeight;
      parallaxEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.setProperty("--p", Math.max(-1.5, Math.min(1.5, p)).toFixed(3));
      });
      const max = (void 0).documentElement.scrollHeight - vh;
      progress.value = max > 0 ? Math.min(1, (void 0).scrollY / max) : 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };
    const vParallax = {
      mounted(el) {
        parallaxEls.add(el);
        onScroll();
      },
      unmounted(el) {
        parallaxEls.delete(el);
      }
    };
    ref(null);
    ref(null);
    ref(null);
    const activeFace = ref(0);
    const marqueeItems = [
      "Greenfield City",
      "Lakeview Town",
      "Hillcrest",
      "Farmhouse Communities",
      "Land Investments",
      "Legal Transparency"
    ];
    const dust = Array.from({ length: 18 }, (_, i) => ({
      x: (i * 37 + 11) % 100,
      y: (i * 53 + 7) % 100,
      s: 2 + i % 3,
      d: +(i * 0.7 % 6).toFixed(1),
      t: 7 + i % 5 * 2
    }));
    const gallery = [
      { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80", alt: "Farmhouse exterior", k: "-50px", ratio: "4 / 5", offset: "0px" },
      { src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80", alt: "Modern farmhouse living", k: "40px", ratio: "3 / 4", offset: "70px" },
      { src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80", alt: "Farmhouse interior", k: "-25px", ratio: "4 / 5", offset: "20px" }
    ];
    const view = ref("panels");
    const activePanel = ref("noida");
    const activeLoc = ref(null);
    const project = (lon, lat) => [
      +((lon - 68) * SCALE).toFixed(1),
      +((37.5 - lat) * SCALE).toFixed(1)
    ];
    const outline = [
      [74.3, 37],
      [75.9, 36.6],
      [77.8, 35.5],
      [78.9, 34.3],
      [78.4, 32.6],
      [79, 31.3],
      [80.2, 30.4],
      [80.1, 28.8],
      [81.4, 28.2],
      [82.7, 27.6],
      [84.1, 27.4],
      [85.6, 26.8],
      [87.3, 26.4],
      [88.1, 26.5],
      [88.2, 27.3],
      [88.8, 27.9],
      [89, 27.2],
      [89.8, 26.7],
      [91.5, 26.8],
      [92.1, 27],
      [92.5, 27.9],
      [93.8, 28.6],
      [95.2, 29.3],
      [96.3, 28.9],
      [97.3, 28.2],
      [96.9, 27.2],
      [96, 26.6],
      [95.2, 26],
      [94.6, 25],
      [94.2, 23.8],
      [93.4, 23],
      [93.1, 22.2],
      [92.5, 22.9],
      [92.3, 24],
      [91.6, 24.1],
      [91.2, 25.2],
      [90, 25.2],
      [89.8, 26],
      [89, 26],
      [88.4, 25.3],
      [88.1, 24.3],
      [88.7, 23.3],
      [89, 22.2],
      [88.9, 21.6],
      [87, 21.5],
      [86.9, 20.7],
      [86, 19.9],
      [85.1, 19.3],
      [84, 18.3],
      [82.3, 16.7],
      [81.2, 16],
      [80.3, 15.5],
      [80.2, 13.4],
      [79.9, 11.9],
      [79.8, 10.3],
      [79.3, 9.3],
      [78.2, 8.9],
      [77.5, 8.1],
      [76.6, 8.9],
      [75.8, 11],
      [74.8, 12.9],
      [74, 15],
      [73.4, 16.8],
      [72.8, 19],
      [72.8, 20.5],
      [72.7, 21.3],
      [72.2, 21],
      [71, 20.7],
      [70, 21],
      [69, 22.3],
      [70, 22.8],
      [68.9, 23.4],
      [68.2, 23.7],
      [68.7, 24.3],
      [70, 24.2],
      [71, 25.4],
      [70.2, 26],
      [70, 27.2],
      [71, 27.9],
      [72.2, 29],
      [73.4, 29.9],
      [74.5, 31],
      [74.6, 32],
      [74, 32.9],
      [74.6, 33.4],
      [73.8, 34.5]
    ];
    const indiaPath = computed(
      () => "M" + outline.map(([lon, lat]) => project(lon, lat).join(",")).join(" L") + " Z"
    );
    const locations = [
      {
        key: "delhi",
        name: "Capital City",
        note: "National capital region",
        blurb: "A central point in the Metro Region, connected to the region\u2019s growing residential corridors.",
        img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
        lon: 77.209,
        lat: 28.614,
        side: "left",
        lx: -40,
        ly: 14
      },
      {
        key: "gurugram",
        name: "Tech City",
        note: "Metro Region",
        blurb: "A major Metro Region destination with established business districts and residential communities.",
        img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
        lon: 77.027,
        lat: 28.459,
        side: "left",
        lx: -40,
        ly: 60
      },
      {
        key: "faridabad",
        name: "Garden City",
        note: "Metro Region",
        blurb: "A well-connected Metro Region city with established neighbourhoods and access to Capital City.",
        img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
        lon: 77.318,
        lat: 28.409,
        side: "left",
        lx: -40,
        ly: 202
      },
      {
        key: "noida",
        name: "Greenfield City",
        note: "Metro Region growth corridor",
        blurb: "A growth corridor where land holds its value, minutes from the city.",
        img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
        lon: 77.39,
        lat: 28.54,
        side: "left",
        lx: -40,
        ly: 106
      },
      {
        key: "vrindavan",
        name: "Lakeview Town",
        note: "Spiritual corridor",
        blurb: "Temple lanes and a calmer pace, close to the spiritual heart of the region.",
        img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
        lon: 77.7,
        lat: 27.58,
        side: "right",
        lx: 250,
        ly: 154
      },
      {
        key: "dehradun",
        name: "Hillcrest",
        note: "Serene foothills",
        blurb: "Quiet foothills where daily life slows down and the air turns clean.",
        img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
        lon: 78.03,
        lat: 30.32,
        side: "right",
        lx: 250,
        ly: 56
      }
    ];
    const markers = computed(
      () => locations.map((l, i) => {
        const [x, y] = project(l.lon, l.lat);
        const ax = l.side === "right" ? l.lx : l.lx + PILL_W;
        const ay = l.ly + PILL_H / 2;
        return { ...l, x, y, ax, ay, i };
      })
    );
    const routePath = computed(() => {
      const pts = [...markers.value].sort((a, b) => a.y - b.y);
      return pts.map(
        (p, i) => i === 0 ? `M${p.x},${p.y}` : `Q${((pts[i - 1].x + p.x) / 2 + 26).toFixed(1)},${((pts[i - 1].y + p.y) / 2).toFixed(1)} ${p.x},${p.y}`
      ).join(" ");
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_NuxtLink = __nuxt_component_0$2;
      let _temp0, _temp1;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "about-page" }, _attrs))} data-v-adccb566><div class="scroll-progress" style="${ssrRenderStyle({ transform: `scaleX(${progress.value})` })}" aria-hidden="true" data-v-adccb566></div><div class="cursor" aria-hidden="true" data-v-adccb566><i data-v-adccb566></i></div><section${ssrRenderAttrs(mergeProps({ class: "classy-hero" }, ssrGetDirectiveProps(_ctx, vParallax)))} data-v-adccb566><div class="bg-grid" data-v-adccb566></div><div class="hero-glow" data-v-adccb566></div><span class="hero-watermark" aria-hidden="true" data-v-adccb566>UN</span><div class="container hero-wrapper" data-v-adccb566><div class="hero-content" data-v-adccb566><div${ssrRenderAttrs(mergeProps({ class: "kicker-wrap" }, ssrGetDirectiveProps(_ctx, vReveal)))} data-v-adccb566><div class="line" data-v-adccb566></div><span class="classy-kicker" data-v-adccb566>EST. 2019 \u2014 PREMIUM LIVING</span></div><h1${ssrRenderAttrs(mergeProps({ class: "hero-title" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566>We build more than homes.</span><br data-v-adccb566><span class="reveal-text highlight-text" data-v-adccb566>We craft lasting legacies.</span></h1><p${ssrRenderAttrs(mergeProps({ class: "hero-desc" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566> From the growth corridors of Greenfield City to the spiritual landscape of Lakeview Town, we guide buyers toward land and homes that appreciate in value. </span></p><div${ssrRenderAttrs(mergeProps({ class: "hero-actions" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 800 })))} data-v-adccb566>`);
      _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
        to: "/projects",
        class: "btn-primary"
      }, ssrGetDirectiveProps(_ctx, vMagnetic)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-adccb566${_scopeId}>Explore Projects</span>`);
          } else {
            return [
              createVNode("span", null, "Explore Projects")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-secondary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-adccb566${_scopeId}>Speak to Advisor</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-adccb566${_scopeId}><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" data-v-adccb566${_scopeId}></path></svg>`);
          } else {
            return [
              createVNode("span", null, "Speak to Advisor"),
              (openBlock(), createBlock("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createVNode("path", {
                  d: "M5 12h14M12 5l7 7-7 7",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="hero-visual" data-v-adccb566><div class="cube-stage" data-v-adccb566><div class="scene" data-v-adccb566><div class="cube" data-v-adccb566><div class="cube-face face-1" data-v-adccb566><img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="Farmhouse 1" data-v-adccb566></div><div class="cube-face face-2" data-v-adccb566><img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="Farmhouse 2" data-v-adccb566></div><div class="cube-face face-3" data-v-adccb566><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="Farmhouse 3" data-v-adccb566></div><div class="cube-face face-4" data-v-adccb566><img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="Farmhouse 4" data-v-adccb566></div></div></div><div class="cube-shadow" data-v-adccb566></div></div><div${ssrRenderAttrs(mergeProps({
        class: "seal",
        "aria-hidden": "true"
      }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 2e3 })))} data-v-adccb566><svg viewBox="0 0 120 120" class="seal-ring" data-v-adccb566><defs data-v-adccb566><path id="vd-seal-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" data-v-adccb566></path></defs><text class="seal-text" textLength="272" lengthAdjust="spacing" data-v-adccb566><textPath href="#vd-seal-path" data-v-adccb566>URBANNEST PROPERTIES \u2014 PREMIUM FARMHOUSE LIVING \u2014 </textPath></text></svg><span class="seal-mark" data-v-adccb566>UN</span></div><div${ssrRenderAttrs(mergeProps({ class: "floating-card" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 1800 })))} data-v-adccb566><div class="card-inner" data-v-adccb566><span class="float-num" data-v-adccb566>15+</span><span class="float-txt" data-v-adccb566>Years of<br data-v-adccb566>Excellence</span></div></div><div class="face-nav" role="tablist" aria-label="Choose farmhouse image" data-v-adccb566><!--[-->`);
      ssrRenderList(4, (n) => {
        _push(`<button type="button" class="${ssrRenderClass([{ active: activeFace.value === n - 1 }, "face-dot"])}"${ssrRenderAttr("aria-label", "Show farmhouse " + n)}${ssrRenderAttr("aria-selected", activeFace.value === n - 1)} role="tab" data-v-adccb566></button>`);
      });
      _push(`<!--]--><span class="face-count" data-v-adccb566>0${ssrInterpolate(activeFace.value + 1)} / 04</span></div></div></div><div class="marquee" aria-hidden="true" data-v-adccb566><div class="marquee-track" data-v-adccb566><!--[-->`);
      ssrRenderList(2, (g) => {
        _push(`<div class="marquee-group" data-v-adccb566><!--[-->`);
        ssrRenderList(marqueeItems, (item, i) => {
          _push(`<span class="marquee-item" data-v-adccb566>${ssrInterpolate(item)}<i class="diamond" data-v-adccb566></i></span>`);
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--></div></div></section><section${ssrRenderAttrs(mergeProps({ class: "presence" }, ssrGetDirectiveProps(_ctx, vParallax)))} data-v-adccb566><div class="dust" aria-hidden="true" data-v-adccb566><!--[-->`);
      ssrRenderList(unref(dust), (d, i) => {
        _push(`<span class="dust-dot" style="${ssrRenderStyle({ left: d.x + "%", top: d.y + "%", width: d.s + "px", height: d.s + "px", animationDelay: d.d + "s", animationDuration: d.t + "s" })}" data-v-adccb566></span>`);
      });
      _push(`<!--]--></div><div class="container presence-grid" data-v-adccb566><div${ssrRenderAttrs(mergeProps({ class: "presence-copy" }, ssrGetDirectiveProps(_ctx, vReveal)))} data-v-adccb566><span class="classy-kicker light-kicker" data-v-adccb566>OUR PRESENCE</span><h2${ssrRenderAttrs(mergeProps({ class: "presence-title" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566>Where you want a quieter life,</span><br data-v-adccb566><span class="reveal-text gold-text" data-v-adccb566>we are already there.</span></h2><p class="presence-desc" data-v-adccb566> From Greenfield City&#39;s growth corridor to Lakeview Town&#39;s temple lanes and the Hillcrest foothills, UrbanNest Properties communities sit where land holds its value and daily life slows down. </p><ul class="loc-list" data-v-adccb566><!--[-->`);
      ssrRenderList(markers.value, (m) => {
        _push(`<li${ssrRenderAttrs(mergeProps({
          key: m.key
        }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 300 + m.i * 140 })))} data-v-adccb566><button type="button" class="${ssrRenderClass([{ active: activePanel.value === m.key }, "loc-row"])}" data-v-adccb566><span class="loc-pin" data-v-adccb566></span><span class="loc-text" data-v-adccb566><strong data-v-adccb566>${ssrInterpolate(m.name)}</strong><em data-v-adccb566>${ssrInterpolate(m.note)}</em></span><span class="loc-tag" data-v-adccb566>UrbanNest Properties</span></button></li>`);
      });
      _push(`<!--]--></ul></div><div${ssrRenderAttrs(mergeProps({ class: "presence-stage" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 200 })))} data-v-adccb566><div class="view-toggle" role="tablist" aria-label="Choose view" data-v-adccb566><span class="${ssrRenderClass([view.value, "vt-pill"])}" aria-hidden="true" data-v-adccb566></span><button type="button" role="tab"${ssrRenderAttr("aria-selected", view.value === "panels")} class="${ssrRenderClass({ on: view.value === "panels" })}" data-v-adccb566>Destinations</button><button type="button" role="tab"${ssrRenderAttr("aria-selected", view.value === "map")} class="${ssrRenderClass({ on: view.value === "map" })}" data-v-adccb566>Map</button></div><div class="stage-body" data-v-adccb566>`);
      if (view.value === "panels") {
        _push(`<div class="dest" data-v-adccb566><!--[-->`);
        ssrRenderList(markers.value, (m) => {
          _push(`<article class="${ssrRenderClass([{ active: activePanel.value === m.key }, "dest-panel"])}" tabindex="0" data-v-adccb566><div class="dest-bg" style="${ssrRenderStyle({ backgroundImage: `url(${m.img})` })}" data-v-adccb566></div><div class="dest-shade" data-v-adccb566></div><span class="dest-vname" aria-hidden="true" data-v-adccb566>${ssrInterpolate(m.name)}</span><h3 class="dest-name" data-v-adccb566>${ssrInterpolate(m.name)}</h3><div class="dest-body" data-v-adccb566><span class="dest-note" data-v-adccb566>${ssrInterpolate(m.note)}</span><p class="dest-blurb" data-v-adccb566>${ssrInterpolate(m.blurb)}</p><span class="dest-tag" data-v-adccb566>UrbanNest Properties</span></div></article>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: "map",
          class: "map-frame"
        }, ssrGetDirectiveProps(_ctx, vInView)))} data-v-adccb566><div class="radar" aria-hidden="true" data-v-adccb566></div><svg viewBox="-50 0 500 420" class="india-svg" role="img" aria-label="Map of India showing UrbanNest Properties locations" data-v-adccb566><defs data-v-adccb566><pattern id="vd-dots" width="7" height="7" patternUnits="userSpaceOnUse" data-v-adccb566><circle cx="3.5" cy="3.5" r="0.9" fill="#c5a36a" data-v-adccb566></circle></pattern><clipPath id="vd-india" data-v-adccb566><path${ssrRenderAttr("d", indiaPath.value)} data-v-adccb566></path></clipPath><radialGradient id="vd-glow" cx="50%" cy="40%" r="60%" data-v-adccb566><stop offset="0%" stop-color="#c5a36a" stop-opacity="0.16" data-v-adccb566></stop><stop offset="100%" stop-color="#c5a36a" stop-opacity="0" data-v-adccb566></stop></radialGradient></defs><ellipse cx="140" cy="190" rx="220" ry="200" fill="url(#vd-glow)" class="map-glow" data-v-adccb566></ellipse><g clip-path="url(#vd-india)" data-v-adccb566><rect x="-50" y="0" width="500" height="420" fill="url(#vd-dots)" class="land-dots" data-v-adccb566></rect></g><path${ssrRenderAttr("d", indiaPath.value)} pathLength="1" class="india-outline" data-v-adccb566></path><path${ssrRenderAttr("d", routePath.value)} pathLength="1" class="route" data-v-adccb566></path><circle r="2.6" class="traveler" data-v-adccb566><animateMotion${ssrRenderAttr("path", routePath.value)} dur="5s" repeatCount="indefinite" data-v-adccb566></animateMotion></circle><g class="leaders" data-v-adccb566><!--[-->`);
        ssrRenderList(markers.value, (m) => {
          _push(`<line${ssrRenderAttr("x1", m.x)}${ssrRenderAttr("y1", m.y)}${ssrRenderAttr("x2", m.ax)}${ssrRenderAttr("y2", m.ay)} class="${ssrRenderClass([{ on: activeLoc.value === m.key, dim: activeLoc.value && activeLoc.value !== m.key }, "leader"])}" style="${ssrRenderStyle({ transitionDelay: 1.6 + m.i * 0.25 + "s" })}" data-v-adccb566></line>`);
        });
        _push(`<!--]--></g><!--[-->`);
        ssrRenderList(markers.value, (m) => {
          _push(`<g class="${ssrRenderClass([{ on: activeLoc.value === m.key, dim: activeLoc.value && activeLoc.value !== m.key }, "loc"])}" style="${ssrRenderStyle({ transitionDelay: 1.4 + m.i * 0.25 + "s" })}" data-v-adccb566><circle${ssrRenderAttr("cx", m.x)}${ssrRenderAttr("cy", m.y)} r="5" class="ring" style="${ssrRenderStyle({ animationDelay: m.i * 0.5 + "s" })}" data-v-adccb566></circle><circle${ssrRenderAttr("cx", m.x)}${ssrRenderAttr("cy", m.y)} r="5" class="ring" style="${ssrRenderStyle({ animationDelay: m.i * 0.5 + 1.3 + "s" })}" data-v-adccb566></circle><circle${ssrRenderAttr("cx", m.x)}${ssrRenderAttr("cy", m.y)} r="10" class="halo" data-v-adccb566></circle><circle${ssrRenderAttr("cx", m.x)}${ssrRenderAttr("cy", m.y)} r="4.5" class="core" data-v-adccb566></circle><rect${ssrRenderAttr("x", m.lx)}${ssrRenderAttr("y", m.ly)}${ssrRenderAttr("width", PILL_W)}${ssrRenderAttr("height", PILL_H)} rx="3" class="pill" data-v-adccb566></rect><text${ssrRenderAttr("x", m.lx + 12)}${ssrRenderAttr("y", m.ly + 16)} class="pill-name" data-v-adccb566>${ssrInterpolate(m.name)}</text><text${ssrRenderAttr("x", m.lx + 12)}${ssrRenderAttr("y", m.ly + 30)} class="pill-note" data-v-adccb566>${ssrInterpolate(m.note)}</text></g>`);
        });
        _push(`<!--]--></svg><div class="map-legend" data-v-adccb566><span class="legend-dot" data-v-adccb566></span> UrbanNest Properties location </div></div>`);
      }
      _push(`</div></div></div></section><section class="section directors-pro" style="${ssrRenderStyle({ display: "none" })}" data-v-adccb566><div class="container" data-v-adccb566><div${ssrRenderAttrs(mergeProps({ class: "section-title-center" }, ssrGetDirectiveProps(_ctx, vReveal)))} data-v-adccb566><span class="classy-kicker" data-v-adccb566>LEADERSHIP</span><h2${ssrRenderAttrs(mergeProps({ class: "classy-h2" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566>The Visionaries</span></h2><div${ssrRenderAttrs(_temp0 = mergeProps({ class: "title-rule" }, ssrGetDirectiveProps(_ctx, vInView)))} data-v-adccb566>${"textContent" in _temp0 ? ssrInterpolate(_temp0.textContent) : (_a = _temp0.innerHTML) != null ? _a : ""}</div><p class="section-sub" data-v-adccb566>A small, hands-on team with deep roots in North India&#39;s real estate landscape.</p></div><div class="pro-grid" data-v-adccb566><!--[-->`);
      ssrRenderList(unref(directors).people, (person, idx) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: person.name,
          class: "pro-card",
          tabindex: "0"
        }, ssrGetDirectiveProps(_ctx, vReveal, { delay: idx * 150 }), ssrGetDirectiveProps(_ctx, vInView)))} data-v-adccb566><div class="pro-tilt" data-v-adccb566><div class="pro-img-frame" data-v-adccb566><img${ssrRenderAttr("src", person.photo)}${ssrRenderAttr("alt", person.name)} loading="lazy" class="motion-img" data-v-adccb566><span class="corner tl" data-v-adccb566></span><span class="corner br" data-v-adccb566></span><span class="spotlight" data-v-adccb566></span><div class="slide-details-panel" data-v-adccb566><div class="panel-content" data-v-adccb566><span class="hover-role" data-v-adccb566>${ssrInterpolate(person.role)}</span><h3 class="hover-name" data-v-adccb566>${ssrInterpolate(person.name)}</h3><p class="hover-quote" data-v-adccb566>&quot;${ssrInterpolate(person.quote)}&quot;</p><p class="hover-bio" data-v-adccb566>${ssrInterpolate(person.bio || "A seasoned professional dedicated to curating premium living spaces and ensuring legal transparency at every step.")}</p></div></div></div></div></article>`);
      });
      _push(`<!--]--></div></div></section><section${ssrRenderAttrs(mergeProps({ class: "section rich-story" }, ssrGetDirectiveProps(_ctx, vParallax)))} data-v-adccb566><span class="story-mark" aria-hidden="true" data-v-adccb566>UN</span><div class="container" data-v-adccb566><div class="rich-story-grid" data-v-adccb566><div${ssrRenderAttrs(mergeProps({ class: "rich-left" }, ssrGetDirectiveProps(_ctx, vReveal)))} data-v-adccb566><span class="classy-kicker" data-v-adccb566>OUR PHILOSOPHY</span><h2${ssrRenderAttrs(mergeProps({ class: "classy-h2" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566>Refined rural living,</span><br data-v-adccb566><span class="reveal-text" data-v-adccb566>without compromise.</span></h2><div${ssrRenderAttrs(_temp1 = mergeProps({ class: "draw-line" }, ssrGetDirectiveProps(_ctx, vInView)))} data-v-adccb566>${"textContent" in _temp1 ? ssrInterpolate(_temp1.textContent) : (_b = _temp1.innerHTML) != null ? _b : ""}</div></div><div${ssrRenderAttrs(mergeProps({ class: "rich-right" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 200 })))} data-v-adccb566><p class="rich-desc" data-v-adccb566> UrbanNest Properties was founded on a singular belief: a property investment should deliver both emotional belonging and financial confidence. </p><p class="rich-desc" data-v-adccb566> Every project is shaped by location intelligence, legal transparency, and design-first thinking. </p><div${ssrRenderAttrs(mergeProps({ class: "rich-stats" }, ssrGetDirectiveProps(_ctx, vInView)))} data-v-adccb566><div class="r-stat" data-v-adccb566><span${ssrRenderAttrs(mergeProps({ class: "r-num" }, ssrGetDirectiveProps(_ctx, vCountUp)))} data-v-adccb566>700+</span><span class="r-lbl" data-v-adccb566>Families Settled</span></div><div class="r-stat" data-v-adccb566><span${ssrRenderAttrs(mergeProps({ class: "r-num" }, ssrGetDirectiveProps(_ctx, vCountUp)))} data-v-adccb566>5</span><span class="r-lbl" data-v-adccb566>Prime Locations</span></div><div class="r-stat" data-v-adccb566><span${ssrRenderAttrs(mergeProps({ class: "r-num" }, ssrGetDirectiveProps(_ctx, vCountUp)))} data-v-adccb566>15+</span><span class="r-lbl" data-v-adccb566>Years of Experience</span></div></div></div></div><div${ssrRenderAttrs(mergeProps({ class: "pillars" }, ssrGetDirectiveProps(_ctx, vInView)))} data-v-adccb566><div${ssrRenderAttrs(mergeProps({ class: "pillar" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 0 })))} data-v-adccb566><svg viewBox="0 0 24 24" class="pillar-icon" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" data-v-adccb566><path pathLength="1" d="M12 21s-6-5.4-6-10a6 6 0 1112 0c0 4.6-6 10-6 10z" data-v-adccb566></path><circle pathLength="1" cx="12" cy="11" r="2.2" data-v-adccb566></circle></svg><h3 data-v-adccb566>Location intelligence</h3><p data-v-adccb566>Land chosen for growth, access and long-term demand.</p></div><div${ssrRenderAttrs(mergeProps({ class: "pillar" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 150 })))} data-v-adccb566><svg viewBox="0 0 24 24" class="pillar-icon" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" data-v-adccb566><path pathLength="1" d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" data-v-adccb566></path><path pathLength="1" d="M9 12l2 2 4-4" data-v-adccb566></path></svg><h3 data-v-adccb566>Legal transparency</h3><p data-v-adccb566>Clear titles and paperwork, explained at every step.</p></div><div${ssrRenderAttrs(mergeProps({ class: "pillar" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 300 })))} data-v-adccb566><svg viewBox="0 0 24 24" class="pillar-icon" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" data-v-adccb566><path pathLength="1" d="M3 21l3-1 12-12-2-2L4 18l-1 3z" data-v-adccb566></path><path pathLength="1" d="M14 6l4 4" data-v-adccb566></path></svg><h3 data-v-adccb566>Design-first thinking</h3><p data-v-adccb566>Layouts planned around how families actually live.</p></div></div></div></section><section${ssrRenderAttrs(mergeProps({ class: "quote-band" }, ssrGetDirectiveProps(_ctx, vParallax)))} data-v-adccb566><span class="q-mark" aria-hidden="true" data-v-adccb566>\u201C</span><div class="container quote-inner" data-v-adccb566><blockquote${ssrRenderAttrs(mergeProps({ class: "quote" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566>We don\u2019t chase volume. We build trust, one family at a time.</span></blockquote><div${ssrRenderAttrs(mergeProps({ class: "quote-sign" }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 500 })))} data-v-adccb566><span class="sign-line" data-v-adccb566></span><span class="sign-text" data-v-adccb566>The UrbanNest Properties promise</span><span class="sign-line" data-v-adccb566></span></div></div></section><section${ssrRenderAttrs(mergeProps({ class: "gallery" }, ssrGetDirectiveProps(_ctx, vParallax)))} data-v-adccb566><div class="container" data-v-adccb566><div class="gallery-head" data-v-adccb566><div${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, vReveal))} data-v-adccb566><span class="classy-kicker" data-v-adccb566>THE LIFESTYLE</span><h2${ssrRenderAttrs(mergeProps({ class: "classy-h2 gallery-title" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566>Spaces made for slower days.</span></h2></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
        to: "/projects",
        class: "btn-secondary gallery-link"
      }, ssrGetDirectiveProps(_ctx, vReveal, { delay: 200 })), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-adccb566${_scopeId}>View all projects</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-adccb566${_scopeId}><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" data-v-adccb566${_scopeId}></path></svg>`);
          } else {
            return [
              createVNode("span", null, "View all projects"),
              (openBlock(), createBlock("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createVNode("path", {
                  d: "M5 12h14M12 5l7 7-7 7",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="gallery-grid" data-v-adccb566><!--[-->`);
      ssrRenderList(gallery, (g, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: i,
          class: "g-col",
          style: { marginTop: g.offset }
        }, ssrGetDirectiveProps(_ctx, vReveal, { delay: i * 150 }), ssrGetDirectiveProps(_ctx, vInView)))} data-v-adccb566><div class="g-item" style="${ssrRenderStyle({ "--k": g.k, aspectRatio: g.ratio })}" data-v-adccb566><img${ssrRenderAttr("src", g.src)}${ssrRenderAttr("alt", g.alt)} loading="lazy" data-v-adccb566><span class="g-frame" data-v-adccb566></span></div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="cta-rich" data-v-adccb566><span class="cta-blob b1" aria-hidden="true" data-v-adccb566></span><span class="cta-blob b2" aria-hidden="true" data-v-adccb566></span><span class="cta-ring r1" aria-hidden="true" data-v-adccb566></span><span class="cta-ring r2" aria-hidden="true" data-v-adccb566></span><div${ssrRenderAttrs(mergeProps({ class: "container text-center cta-inner" }, ssrGetDirectiveProps(_ctx, vReveal)))} data-v-adccb566><span class="classy-kicker light-kicker" data-v-adccb566>BEGIN YOUR JOURNEY</span><h2${ssrRenderAttrs(mergeProps({ class: "classy-h2 light-title" }, ssrGetDirectiveProps(_ctx, vTextReveal)))} data-v-adccb566><span class="reveal-text" data-v-adccb566>Ready to find your sanctuary?</span></h2><p class="cta-desc" data-v-adccb566>Speak with a UrbanNest Properties advisor. No pressure. Just clarity.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
        to: "/contact",
        class: "btn-gold"
      }, ssrGetDirectiveProps(_ctx, vMagnetic)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Book a Private Consultation`);
          } else {
            return [
              createTextVNode("Book a Private Consultation")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const about = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-adccb566"]]);

export { about as default };
//# sourceMappingURL=about-CObWF-Fq.mjs.map
