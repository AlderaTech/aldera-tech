import { describe, it, expect } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { JsonLd, SoftwareApplicationLd } from "./json-ld";
describe("JSON-LD script boundary", () => {
  it("serializes script terminators safely without changing structured data", () => {
    const data = {
      name: "</script><svg/onload=window.__jsonld=1>",
      description: "line\u2028paragraph\u2029",
    };
    const html = renderToStaticMarkup(<JsonLd data={data} />);
    expect(html.match(/<script/g)).toHaveLength(1);
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(html).not.toContain("<svg");
    expect(
      JSON.parse(
        html.slice(html.indexOf(">") + 1, html.lastIndexOf("</script>"))
      )
    ).toEqual(data);
  });

  it("renders SoftwareApplicationLd with free IDR offer metadata", () => {
    const html = renderToStaticMarkup(
      <SoftwareApplicationLd
        appUrl="https://aldera.tech"
        url="https://aldera.tech/tools/kalkulator-biaya-jualan"
        name="Kalkulator Biaya Jualan"
        description="Hitung margin dan biaya marketplace gratis."
      />
    );
    const parsed = JSON.parse(
      html.slice(html.indexOf(">") + 1, html.lastIndexOf("</script>"))
    );
    expect(parsed["@type"]).toBe("SoftwareApplication");
    expect(parsed.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "IDR",
    });
    expect(parsed.inLanguage).toBe("id-ID");
  });
});
