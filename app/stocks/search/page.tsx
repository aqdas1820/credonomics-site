import type { Metadata } from "next";
import StockSearchClient from "./StockSearchClient";
import SiteFrame from "../../components/SiteFrame";
import { pageMetadata } from "../../seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Indian Stock Search",
  description: "Search verified Indian listed-company records by company, NSE symbol, BSE code or ISIN when a market-data provider is connected.",
  path: "/stocks/search",
  openGraphTitle: "Indian Stock Search | CredoNomics",
  openGraphDescription: "Provider-ready Indian equity search with explicit data availability.",
});

export default function StockSearchPage() {
  return <SiteFrame><StockSearchClient /></SiteFrame>;
}
