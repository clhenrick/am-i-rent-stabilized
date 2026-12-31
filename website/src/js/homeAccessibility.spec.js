import home from "../_layouts/home.hbs";
import en from "../_data/locales/main-en.json";
import es from "../_data/locales/main-es.json";
import zh from "../_data/locales/main-zh.json";

test.each([
  ["en", en, "slide", (n) => `${n} of 9`, "close", "rent stabilized"],
  ["es", es, "diapositiva", (n) => `${n} de 9`, "cerrar", "renta estabilizada"],
  ["zh", zh, "幻灯片", (n) => `第${n}张，共9张`, "关闭", "租金稳定"],
])(
  "localizes homepage slide positions and rent history in %s",
  (_lang, main, role, position, close, meaning) => {
    const template = document.createElement("template");
    template.innerHTML = home({ main });
    const page = template.content;

    const slides = page.querySelectorAll(".slides > .slide");
    expect(slides).toHaveLength(9);
    slides.forEach((slide, i) => {
      expect(slide.getAttribute("aria-roledescription")).toBe(role);
      expect(slide.getAttribute("aria-label")).toBe(position(i + 1));
    });

    const alt = page.querySelector("img.rent-history").getAttribute("alt");
    expect(alt).toContain("RS");
    expect(alt).toContain("Apartment Status");
    expect(alt).toContain(meaning);
    const dialog = page.querySelector(".modal--rent-history");
    expect(dialog.querySelector("img").getAttribute("alt")).toBe(alt);
    expect(
      dialog.querySelector(".modal--close").getAttribute("aria-label")
    ).toBe(close);
  }
);
