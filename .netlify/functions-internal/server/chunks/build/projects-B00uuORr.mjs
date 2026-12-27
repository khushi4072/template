import { _ as _export_sfc, a as __nuxt_component_0$2 } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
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

const HERO_IMAGE = "https://images.unsplash.com/photo-1757524492552-d47a66a2b63e?fm=jpg&q=80&w=1920&auto=format&fit=crop";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const projects = projectsData;
    useHead({
      title: "Projects | UrbanNest Properties \u2014 Premium Farmhouse Living",
      meta: [{
        name: "description",
        content: "Browse premium residential plots, farmhouse communities, and investment-focused real estate projects by UrbanNest Properties."
      }]
    });
    const getProjectLocation = (project) => {
      const projectName = project.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ");
      const projectCity = project.city.trim().toLowerCase();
      if (projectName.includes("sunrise") && projectName.includes("farm")) return "Greenfield City";
      if (projectName.includes("lakeview") && projectName.includes("retreat")) return "Lakeside";
      if (projectCity.includes("central corridor")) return "Riverfront";
      return project.city;
    };
    const cities = [.../* @__PURE__ */ new Set([
      ...projects.map(getProjectLocation),
      "Lakeside",
      "Greenfield City",
      "Riverfront"
    ])];
    const categoryTabs = ["All", ...cities];
    const activeTab = ref("All");
    const visibleProjects = computed(
      () => activeTab.value === "All" ? projects : projects.filter((project) => getProjectLocation(project) === activeTab.value)
    );
    const countFor = (tab) => tab === "All" ? projects.length : projects.filter((project) => getProjectLocation(project) === tab).length;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<main${ssrRenderAttrs(mergeProps({ class: "projects-page" }, _attrs))} data-v-c682610e><section class="hero" data-v-c682610e><img class="hero-bg"${ssrRenderAttr("src", HERO_IMAGE)} alt="" fetchpriority="high" data-v-c682610e><div class="container hero-inner" data-v-c682610e><div class="hero-copy" data-v-c682610e><h1 data-v-c682610e>Land and Farmhouses Worth Coming Home To.</h1><p data-v-c682610e> Residential plots and farmhouse communities across Greenfield City, Lakeview Town, Hillcrest and Riverfront, chosen for lifestyle and long-term value. </p></div><div class="finder" data-v-c682610e><label class="finder-field" data-v-c682610e><span data-v-c682610e>Location</span><select data-v-c682610e><!--[-->`);
      ssrRenderList(categoryTabs, (tab) => {
        _push(`<option${ssrRenderAttr("value", tab)} data-v-c682610e${ssrIncludeBooleanAttr(Array.isArray(unref(activeTab)) ? ssrLooseContain(unref(activeTab), tab) : ssrLooseEqual(unref(activeTab), tab)) ? " selected" : ""}>${ssrInterpolate(tab === "All" ? "All locations" : tab)}</option>`);
      });
      _push(`<!--]--></select></label><div class="finder-field static" data-v-c682610e><span data-v-c682610e>Available</span><strong data-v-c682610e>${ssrInterpolate(unref(visibleProjects).length)} ${ssrInterpolate(unref(visibleProjects).length === 1 ? "project" : "projects")}</strong></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-gold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Book a site visit`);
          } else {
            return [
              createTextVNode("Book a site visit")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section><section class="trust" data-v-c682610e><div class="container trust-inner" data-v-c682610e><div data-v-c682610e><strong data-v-c682610e>700+</strong><span data-v-c682610e>farmhouses developed</span></div><div data-v-c682610e><strong data-v-c682610e>${ssrInterpolate(cities.length)}</strong><span data-v-c682610e>high-growth locations</span></div><div data-v-c682610e><strong data-v-c682610e>3</strong><span data-v-c682610e>delivered</span></div><div data-v-c682610e><strong data-v-c682610e>2</strong><span data-v-c682610e>ongoing</span></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/about",
        class: "trust-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Our story`);
          } else {
            return [
              createTextVNode("Our story")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section><section class="listing" data-v-c682610e><div class="container" data-v-c682610e><div class="header-row" data-v-c682610e><h2 data-v-c682610e>Handpicked spaces for modern living</h2><div class="tabs" role="tablist" aria-label="Project locations" data-v-c682610e><!--[-->`);
      ssrRenderList(categoryTabs, (tab) => {
        _push(`<button type="button" role="tab" class="${ssrRenderClass({ on: unref(activeTab) === tab })}"${ssrRenderAttr("aria-selected", unref(activeTab) === tab)} data-v-c682610e>${ssrInterpolate(tab)} <sup data-v-c682610e>${ssrInterpolate(countFor(tab))}</sup></button>`);
      });
      _push(`<!--]--></div></div><div class="project-grid" data-v-c682610e><!--[-->`);
      ssrRenderList(unref(visibleProjects), (project) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: project.slug,
          to: { name: "projects-slug", params: { slug: project.slug } },
          class: "project-card"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="image-wrap" data-v-c682610e${_scopeId}><img${ssrRenderAttr("src", project.cardImage || project.image)}${ssrRenderAttr("alt", project.name)} loading="lazy" data-v-c682610e${_scopeId}><span class="status" data-v-c682610e${_scopeId}>${ssrInterpolate(project.status)}</span><div class="price-tag" data-v-c682610e${_scopeId}><small data-v-c682610e${_scopeId}>Starts from</small><strong data-v-c682610e${_scopeId}>${ssrInterpolate(project.price)}</strong></div></div><div class="project-body" data-v-c682610e${_scopeId}><p class="type" data-v-c682610e${_scopeId}>${ssrInterpolate(project.type)}</p><h3 data-v-c682610e${_scopeId}>${ssrInterpolate(project.name)}</h3><p class="location" data-v-c682610e${_scopeId}><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" data-v-c682610e${_scopeId}><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" data-v-c682610e${_scopeId}></path></svg> ${ssrInterpolate(project.location)}</p><p class="summary" data-v-c682610e${_scopeId}>${ssrInterpolate(project.shortSummary)}</p><div class="footer-row" data-v-c682610e${_scopeId}><span data-v-c682610e${_scopeId}>View details</span><span class="arrow" aria-hidden="true" data-v-c682610e${_scopeId}><svg viewBox="0 0 24 24" width="16" height="16" data-v-c682610e${_scopeId}><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" data-v-c682610e${_scopeId}></path></svg></span></div></div>`);
            } else {
              return [
                createVNode("div", { class: "image-wrap" }, [
                  createVNode("img", {
                    src: project.cardImage || project.image,
                    alt: project.name,
                    loading: "lazy"
                  }, null, 8, ["src", "alt"]),
                  createVNode("span", { class: "status" }, toDisplayString(project.status), 1),
                  createVNode("div", { class: "price-tag" }, [
                    createVNode("small", null, "Starts from"),
                    createVNode("strong", null, toDisplayString(project.price), 1)
                  ])
                ]),
                createVNode("div", { class: "project-body" }, [
                  createVNode("p", { class: "type" }, toDisplayString(project.type), 1),
                  createVNode("h3", null, toDisplayString(project.name), 1),
                  createVNode("p", { class: "location" }, [
                    (openBlock(), createBlock("svg", {
                      viewBox: "0 0 24 24",
                      width: "15",
                      height: "15",
                      "aria-hidden": "true"
                    }, [
                      createVNode("path", {
                        fill: "currentColor",
                        d: "M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"
                      })
                    ])),
                    createTextVNode(" " + toDisplayString(project.location), 1)
                  ]),
                  createVNode("p", { class: "summary" }, toDisplayString(project.shortSummary), 1),
                  createVNode("div", { class: "footer-row" }, [
                    createVNode("span", null, "View details"),
                    createVNode("span", {
                      class: "arrow",
                      "aria-hidden": "true"
                    }, [
                      (openBlock(), createBlock("svg", {
                        viewBox: "0 0 24 24",
                        width: "16",
                        height: "16"
                      }, [
                        createVNode("path", {
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2",
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          d: "M5 12h14m-6-6 6 6-6 6"
                        })
                      ]))
                    ])
                  ])
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c682610e"]]);

export { index as default };
//# sourceMappingURL=projects-B00uuORr.mjs.map
