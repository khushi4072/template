import { _ as _export_sfc, a as __nuxt_component_0$2 } from './server.mjs';
import { defineComponent, ref, computed, watch, nextTick, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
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
  __name: "gallery",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Gallery | UrbanNest Properties",
      meta: [{ name: "description", content: "Moments from the UrbanNest Properties family: awards, events, celebrations and team trips." }]
    });
    const DUMMY_IMAGES = [
      "photo-1600585154340-be6161a56a0c",
      "photo-1512917774080-9991f1c4c750",
      "photo-1600607687920-4e2a09cf159d",
      "photo-1600596542815-ffad4c1539a9"
    ];
    const shots = [
      { src: "01", w: 1280, h: 853, cat: "Awards", caption: "Award presentation at a team event", alt: "Two colleagues holding a star-shaped award trophy" },
      { src: "10", w: 1200, h: 1600, cat: "Celebrations", caption: "Birthday celebration at the office", alt: "Team members smiling around a colleague covered in cake" },
      { src: "15", w: 960, h: 1280, cat: "Events", caption: "Team outside the office entrance", alt: "Six colleagues posing in front of an office door" },
      { src: "03", w: 1280, h: 847, cat: "Trips", caption: "Team trip in the mountains", alt: "Team jumping with raised hands on a hill meadow" },
      { src: "29", w: 960, h: 1280, cat: "Awards", caption: "Golden Bravo award for highest selling", alt: "Three colleagues holding a framed Golden Bravo certificate" },
      { src: "14", w: 1200, h: 1600, cat: "Celebrations", caption: "Team photo after the celebration", alt: "Office team posing together after a birthday celebration" },
      { src: "17", w: 960, h: 1280, cat: "Events", caption: "Ribbon-cutting ceremony", alt: "A man cutting a red ribbon at an office doorway with colleagues behind" },
      { src: "05", w: 576, h: 1280, cat: "Trips", caption: "Boating day by the water", alt: "Four colleagues in life jackets on a floating dock" },
      { src: "19", w: 1200, h: 1600, cat: "Awards", caption: "Monthly sales champion award", alt: "A framed certificate being presented at an award ceremony" },
      { src: "13", w: 1600, h: 1200, cat: "Celebrations", caption: "Cake time at the office", alt: "Team standing with a birthday cake and party decorations" },
      { src: "27", w: 1280, h: 853, cat: "Events", caption: "Evening event with guests", alt: "Group of men in formal wear posing at an evening venue" },
      { src: "06", w: 1280, h: 960, cat: "Trips", caption: "Travel day with the team", alt: "Group selfie of team members in winter wear" },
      { src: "25", w: 1333, h: 1600, cat: "Celebrations", caption: "Sharing cake with colleagues", alt: "A colleague being fed cake in an office decorated with flags and balloons" },
      { src: "11", w: 933, h: 1555, cat: "Celebrations", caption: "The whole office joins in", alt: "Large group of colleagues posing in the office" },
      { src: "16", w: 960, h: 1280, cat: "Events", caption: "A warm welcome", alt: "Colleagues welcoming a guest with orange scarves" },
      { src: "22", w: 1200, h: 1600, cat: "Awards", caption: "Monthly excellence in sales award", alt: "A framed award being presented in front of the team" },
      { src: "07", w: 960, h: 1280, cat: "Trips", caption: "Late-night highway stop", alt: "Three friends posing in front of a car on a night highway" },
      { src: "30", w: 1280, h: 960, cat: "Awards", caption: "Team celebrates award certificates", alt: "Large office team cheering with two framed certificates" },
      { src: "12", w: 1156, h: 520, cat: "Celebrations", caption: "Cheers and applause", alt: "Colleagues clapping as a teammate cuts a cake" },
      { src: "28", w: 1280, h: 853, cat: "Awards", caption: "Trophy presentation", alt: "Two colleagues holding a gold and blue trophy" },
      { src: "09", w: 1280, h: 960, cat: "Trips", caption: "Team selfie before the trip", alt: "Five colleagues taking a selfie in a hotel lobby" },
      { src: "26", w: 1333, h: 1600, cat: "Celebrations", caption: "Cheers at the cake cutting", alt: "A colleague cutting a small cake while teammates applaud" },
      { src: "18", w: 1200, h: 1600, cat: "Events", caption: "Group photo in the office", alt: "Seven people posing together in a wood-panelled office" },
      { src: "23", w: 1200, h: 1600, cat: "Awards", caption: "Award for outstanding sales performance", alt: "Three colleagues holding a framed award certificate" },
      { src: "02", w: 1200, h: 1600, cat: "Trips", caption: "A drive through the hills", alt: "Man in a blue jacket standing in front of an SUV on a hill road" },
      { src: "31", w: 1600, h: 1200, cat: "Celebrations", caption: "Smiles after the celebration", alt: "Office team with cake on their faces posing together" },
      { src: "20", w: 960, h: 1280, cat: "Events", caption: "Welcome with a bouquet", alt: "A man receiving a bouquet of flowers in an office" },
      { src: "32", w: 960, h: 1280, cat: "Awards", caption: "Certificate presentation", alt: "Four colleagues presenting a framed certificate" },
      { src: "08", w: 960, h: 1280, cat: "Trips", caption: "Road trip pose", alt: "Three friends leaning on a car at night" },
      { src: "21", w: 1200, h: 1600, cat: "Awards", caption: "Presenting the monthly sales award", alt: "A framed certificate handed over during an award ceremony" },
      { src: "04", w: 960, h: 1280, cat: "Trips", caption: "Colleagues at the hotel lobby", alt: "Two colleagues taking a selfie in a hotel lobby" },
      { src: "33", w: 960, h: 1280, cat: "Awards", caption: "Certificate of sales excellence", alt: "A colleague receiving a framed certificate with the team applauding" },
      { src: "24", w: 1200, h: 1600, cat: "Awards", caption: "Monthly excellence in sales", alt: "A colleague holding a gold-framed award with the director" }
    ];
    const cats = ["All", "Awards", "Events", "Celebrations", "Trips"];
    const current = ref("All");
    const list = computed(() => current.value === "All" ? shots : shots.filter((shot) => shot.cat === current.value));
    const countFor = (category) => category === "All" ? shots.length : shots.filter((shot) => shot.cat === category).length;
    const url = (shot) => {
      const index = Number.parseInt(shot.src, 10) % DUMMY_IMAGES.length;
      return `https://images.unsplash.com/${DUMMY_IMAGES[index]}?auto=format&fit=crop&w=1600&q=80`;
    };
    const active = ref(null);
    const closeBtn = ref(null);
    const close = () => {
      active.value = null;
    };
    watch(active, async (value) => {
      var _a;
      (void 0).body.style.overflow = value === null ? "" : "hidden";
      if (value !== null) {
        await nextTick();
        (_a = closeBtn.value) == null ? void 0 : _a.focus();
      }
    });
    watch(current, close);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "gallery-page" }, _attrs))} data-v-21125b39><section class="g-hero" data-v-21125b39><div class="container g-hero-inner" data-v-21125b39><nav class="crumbs" aria-label="Breadcrumb" data-v-21125b39>`);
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
      _push(`<span data-v-21125b39>/</span><span class="current" data-v-21125b39>Gallery</span></nav><div class="g-hero-grid" data-v-21125b39><h1 data-v-21125b39>Life at<br data-v-21125b39>UrbanNest Properties</h1><p data-v-21125b39>Awards, events, celebrations and team trips. A look at the people and the moments behind the work.</p></div></div></section><section class="g-wall" data-v-21125b39><div class="container" data-v-21125b39><div class="filters" role="tablist" aria-label="Filter photos" data-v-21125b39><!--[-->`);
      ssrRenderList(cats, (category) => {
        _push(`<button type="button" role="tab" class="${ssrRenderClass([{ on: unref(current) === category }, "chip"])}"${ssrRenderAttr("aria-selected", unref(current) === category)} data-v-21125b39>${ssrInterpolate(category)} <small data-v-21125b39>${ssrInterpolate(countFor(category))}</small></button>`);
      });
      _push(`<!--]--></div><div class="masonry" data-v-21125b39><!--[-->`);
      ssrRenderList(unref(list), (shot, index) => {
        _push(`<button type="button" class="tile"${ssrRenderAttr("aria-label", `Open photo: ${shot.caption}`)} data-v-21125b39><img${ssrRenderAttr("src", url(shot))}${ssrRenderAttr("alt", shot.alt)}${ssrRenderAttr("width", shot.w)}${ssrRenderAttr("height", shot.h)}${ssrRenderAttr("loading", index < 4 ? "eager" : "lazy")} decoding="async" data-v-21125b39><span class="cap" data-v-21125b39>${ssrInterpolate(shot.caption)}</span></button>`);
      });
      _push(`<!--]--></div></div></section><section class="g-cta" data-v-21125b39><div class="container g-cta-inner" data-v-21125b39><h2 data-v-21125b39>Want to be part of the family?</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "g-btn"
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
      if (unref(active) !== null && unref(list)[unref(active)]) {
        _push(`<div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" data-v-21125b39><button class="lb-close" type="button" aria-label="Close" data-v-21125b39>\xD7</button><button class="lb-nav prev" type="button" aria-label="Previous photo" data-v-21125b39>\u2039</button><figure data-v-21125b39><img${ssrRenderAttr("src", url(unref(list)[unref(active)]))}${ssrRenderAttr("alt", unref(list)[unref(active)].alt)} data-v-21125b39><figcaption data-v-21125b39><span data-v-21125b39>${ssrInterpolate(unref(list)[unref(active)].caption)}</span><small data-v-21125b39>${ssrInterpolate(unref(active) + 1)} / ${ssrInterpolate(unref(list).length)}</small></figcaption></figure><button class="lb-nav next" type="button" aria-label="Next photo" data-v-21125b39>\u203A</button></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/gallery.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const gallery = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-21125b39"]]);

export { gallery as default };
//# sourceMappingURL=gallery-DnMNGCo7.mjs.map
