// Per-training after-training pages: /pl/po-szkoleniu/<slug>/ (+ short alias /po/<slug>/).
// Each material file lives once in site/materialy/; trainings reference it by key.
const materials = {
  "ul-cheatsheet": {
    label: "Pytania, które pomagają budować Ubiquitous Language (PDF)",
    href: "/materialy/ubiquitous-language-cheatsheet.pdf",
  },
  "bc-cheatsheet": {
    label: "Pytania, które pomagają znaleźć Bounded Contexts (PDF)",
    href: "/materialy/bounded-contexts-cheatsheet.pdf",
  },
  "cm-cheatsheet": {
    label: "Context Mapping: pytania, które pomagają wybrać wzorzec (PDF)",
    href: "/materialy/context-mapping-cheatsheet.pdf",
  },
  "wt-cheatsheet": {
    label: "Wzorce taktyczne: dziewięć klocków modelu (PDF)",
    href: "/materialy/tactical-patterns-cheatsheet.pdf",
  },
  "rest-collection": {
    label: "Kolekcja Postman ze szkolenia: wszystkie testy (JSON)",
    href: "/materialy/rest-postman/rest-postman.postman_collection.json",
  },
  "rest-environment": {
    label: "Środowisko Postman dla demo API, wpisz swój klucz (JSON)",
    href: "/materialy/rest-postman/rest-postman.postman_environment.json",
  },
  "rest-csv": {
    label: "Dane do testów data-driven (CSV)",
    href: "/materialy/rest-postman/projects.csv",
  },
  "rest-openapi": {
    label: "Specyfikacja OpenAPI demo API, do importu w Postmanie (YAML)",
    href: "/materialy/rest-postman/openapi.yaml",
  },
  "rest-batch": {
    label: "Skrypt wsadowy bez CSV (darmowe konto): doing → done dla listy ID (JS)",
    href: "/materialy/rest-postman/batch-doing-to-done.js",
  },
  "rfc-9110": {
    label: "RFC 9110: HTTP Semantics (metody, statusy, nagłówki)",
    href: "https://www.rfc-editor.org/rfc/rfc9110",
    external: true,
  },
  "rfc-9457": {
    label: "RFC 9457: Problem Details, standard formatu błędów",
    href: "https://www.rfc-editor.org/rfc/rfc9457",
    external: true,
  },
  "fowler-rmm": {
    label: "Martin Fowler: Richardson Maturity Model",
    href: "https://martinfowler.com/articles/richardsonMaturityModel.html",
    external: true,
  },
  "zalando-guidelines": {
    label: "Zalando RESTful API Guidelines",
    href: "https://opensource.zalando.com/restful-api-guidelines/",
    external: true,
  },
  "postman-scripts": {
    label: "Postman Learning Center: skrypty i testy",
    href: "https://learning.postman.com/docs/tests-and-scripts/tests-and-scripts/",
    external: true,
  },
  "newman": {
    label: "Newman: uruchamianie kolekcji w terminalu i CI",
    href: "https://github.com/postmanlabs/newman",
    external: true,
  },
};

const trainings = [
  { slug: "ddd", name: "Event Storming + DDD", materials: ["ul-cheatsheet", "bc-cheatsheet", "cm-cheatsheet", "wt-cheatsheet"] },
  {
    slug: "rest",
    name: "Podstawy REST API i Postman",
    materials: ["rest-collection", "rest-environment", "rest-csv", "rest-openapi", "rest-batch"],
    links: ["rfc-9110", "rfc-9457", "fowler-rmm", "zalando-guidelines", "postman-scripts", "newman"],
  },
];

const resolve = (t, keys = []) =>
  keys.map((key) => {
    if (!materials[key]) throw new Error(`afterTrainings: unknown material "${key}" in "${t.slug}"`);
    return materials[key];
  });

module.exports = trainings.map((t) => ({
  ...t,
  materials: resolve(t, t.materials),
  links: resolve(t, t.links),
}));
