# Foerderdatenbank.de Scraper

![banner](https://i.imgur.com/uJUgyK9.png)

Welcome to the Foerderdatenbank.de Scraper! This actor gathers structured funding program data from the official Foerderdatenbank, including program metadata, providers, contacts, and external resources. It is built with Apify Actors and Crawlee (Cheerio) to paginate search results and deliver clean JSON.

<p align="center">
  <img src="https://apify-image-uploads-prod.s3.us-east-1.amazonaws.com/DevbkY3adMTBuoECt-actor-Lg9ScDl5a2c1xPfh4-GjqnxeUloj-Foerderdatenbank-Bund-Laender-EU.jpg" alt="Foerderdatenbank.de Scraper" style="height: 60px; margin-right: 15px;" /><a href="https://apify.com/lexis-solutions/foerderdatenbank-de-scraper" target="_blank">
    <img src="https://img.shields.io/badge/Try%20it%20on-Apify-0066FF?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDA4IiBoZWlnaHQ9IjQwOCIgdmlld0JveD0iMCAwIDQwOCA0MDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8zNDFfNDE1NykiPgo8cGF0aCBkPSJNMjE4LjY5NSAxMDRIMzAwLjk3QzMwMi42NDMgMTA0IDMwNCAxMDUuMzU3IDMwNCAxMDcuMDNWMjMyLjc2NkMzMDQgMjM1Ljc3OCAzMDAuMDgzIDIzNi45NDUgMjk4LjQzNCAyMzQuNDI1TDIxNi4xNTkgMTA4LjY5QzIxNC44NDEgMTA2LjY3NCAyMTYuMjg3IDEwNCAyMTguNjk1IDEwNFoiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0xODkuMzA1IDEwNEgxMDcuMDNDMTA1LjM1NyAxMDQgMTA0IDEwNS4zNTcgMTA0IDEwNy4wM1YyMzIuNzY2QzEwNCAyMzUuNzc4IDEwNy45MTcgMjM2Ljk0NSAxMDkuNTY2IDIzNC40MjVMMTkxLjg0IDEwOC42OUMxOTMuMTU5IDEwNi42NzQgMTkxLjcxMyAxMDQgMTg5LjMwNSAxMDRaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMjAyLjU5MSAyMDQuNjY4TDEwOS4xMjcgMjk4LjgzNUMxMDcuMjI5IDMwMC43NDcgMTA4LjU4MyAzMDQgMTExLjI3OCAzMDRIMjk2LjhDMjk5LjQ4MyAzMDQgMzAwLjg0MiAzMDAuNzcgMjk4Ljk2NyAyOTguODUyTDIwNi45MDggMjA0LjY4NUMyMDUuNzI2IDIwMy40NzUgMjAzLjc4MiAyMDMuNDY4IDIwMi41OTEgMjA0LjY2OFoiIGZpbGw9IndoaXRlIi8+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMzQxXzQxNTciPgo8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0id2hpdGUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwNCAxMDQpIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg==&logoColor=white" alt="Try it on Apify" style="border-radius: 12px; height: 60px;" />
  </a>
</p>


## Introduction

## 📊 Actor Stats

| Stat | Value |
|------|-------|
| **Version** | `0.0.2` |
| **Last Update** | Dec 1, 2025 |

---



The scraper uses the expert search form on Foerderdatenbank.de, follows listing pages, and extracts detail pages. It normalizes contact info, provider links, and descriptive sections so you can monitor German funding programs across federal and state levels.


## 💻 Integration Examples

This repository includes example code showing how to integrate the `foerderdatenbank-de-scraper` actor into your projects.

You can find example implementations in the [`examples/`](./examples) folder:
- **TypeScript/JavaScript**: See [`examples/typescript/`](./examples/typescript) for a complete TypeScript example
- **Python**: See [`examples/python/`](./examples/python) for a complete Python example

Each example includes:
- Ready-to-use code templates
- Setup instructions
- Documentation links

---


## Use Cases

- Funding intelligence and monitoring for federal and state programs
- CRM enrichment for grant advisory or consulting teams
- Alerts and dashboards for newly published or updated programs
- Research on eligibility, regions, and provider levels

## Input

Provide either search parameters or direct URLs:

- `startUrls` (array, optional): Listing or detail URLs on foerderdatenbank.de. Off-domain links are ignored.
- `query` (string, optional): Search text for the expert form. Required if `startUrls` is empty.
- `maxItems` (integer, optional): Maximum items to collect.
- `page` (integer, optional): Starting search page (1-based).
- `sort` (enum, optional): `title` or `date`.
- `sortType` (enum, optional): `asc` or `desc` (default: `desc`).
- `fundingArea` (array, optional): Region codes such as `_bundesweit`, `berlin`, `bayern`, `baden_wuerttemberg`, etc. Accepts multiple values.
- `grwProgram` (array, optional): Values like `grw_foerderung`, `keine_grw_foerderung`.
- `supportArea` (array, optional): Domain focus such as `digitalisierung`, `forschung_innovation_themenoffen`, `energieeffizienz_erneuerbare_energien`, etc.
- `eligibleEntity` (array, optional): `unternehmen`, `privatperson`, `kommune`, `hochschule`, `bildungseinrichtung`, etc.
- `fundingType` (array, optional): Options such as `beteiligung+darlehen`, `beteiligung+zuschuss`, `beteiligung+buergschaft`.
- `fundingProviderLevel` (array, optional): `bund`, `bund+eu`, `bund+land`.
- `companySize` (array, optional): Combinations like `grosses_unternehmen`, `grosses_unternehmen+kleines_unternehmen`, `grosses_unternehmen+mittleres_unternehmen`, etc.
- `documentType` (array, optional): `ContactPoint`, `ContactPoint+FundingProgram`, `ContactPoint+PressRelease`, `ContactPoint+Publication`.
- `filterCategories` (array, optional): Defaults are applied when omitted; accepts `FundingProgram`, `FundingOrganisation`, `in_den_weiteren_inhalten`.
- `proxyConfiguration` (object, optional): Standard Apify proxy settings.

Notes:

- If both `query` and `startUrls` are provided, the scraper queues all valid URLs and also runs the search.
- Pagination is automatic; the crawl stops when `maxItems` is reached or when no more pages are found.
- Proxy is strongly recommended: the site applies IP blocking, so use Apify Proxy or your own proxies to avoid interruptions.

## Input Examples

**Query-based search**

```json
{
  "query": "digitalisierung",
  "page": 2,
  "maxItems": 25,
  "sort": "date",
  "sortType": "desc",
  "fundingArea": ["berlin", "bayern", "_bundesweit"],
  "grwProgram": ["grw_foerderung"],
  "supportArea": ["digitalisierung", "energieeffizienz_erneuerbare_energien"],
  "eligibleEntity": ["unternehmen", "kommune"],
  "fundingType": ["beteiligung+darlehen", "beteiligung+zuschuss"],
  "fundingProviderLevel": ["bund", "bund+land"],
  "companySize": ["grosses_unternehmen+mittleres_unternehmen"],
  "documentType": ["ContactPoint", "ContactPoint+FundingProgram"],
  "filterCategories": [
    "FundingProgram",
    "FundingOrganisation",
    "in_den_weiteren_inhalten"
  ],
  "proxyConfiguration": { "useApifyProxy": true }
}
```

**Start URLs (listing + detail)**

```json
{
  "startUrls": [
    {
      "url": "https://www.foerderdatenbank.de/SiteGlobals/FDB/Forms/Suche/Expertensuche_Formular.html?templateQueryString=digital"
    }, // listing
    { "url": "https://www.foerderdatenbank.de/content/12345" } // detail
  ],
  "maxItems": 50,
  "proxyConfiguration": { "useApifyProxy": false }
}
```

## Output

```json
{
  "title": "Digitalisierung von Produktionsprozessen",
  "url": "https://www.foerderdatenbank.de/content/12345",
  "pageType": "Foerderprogramm",
  "websiteText": "Zur Programmseite",
  "websiteUrl": "https://example-provider.de/programme/xyz",
  "contactName": "Referat Digitalisierung",
  "address": "Invalidenstrasse 44",
  "locality": "10115 Berlin",
  "email": "mailto:info@example-provider.de",
  "telephone": "+49 30 1234567",
  "fax": "+49 30 1234568",
  "externalLinks": [
    {
      "name": "Programm PDF",
      "url": "https://example-provider.de/docs/xyz.pdf"
    }
  ],
  "fundingProvider": [
    {
      "name": "Bundesministerium Beispiel",
      "url": "https://www.foerderdatenbank.de/content/foerdergeber/1001"
    }
  ],
  "contactPoint": [
    {
      "name": "Projekttraeger Beispiel GmbH",
      "url": "https://www.foerderdatenbank.de/content/foerdergeber/2002"
    }
  ],
  "othersData": {
    "foerderart": "Zuschuss",
    "antragsteller": "Unternehmen",
    "foerdergebiet": "bundesweit"
  },
  "descriptions": {
    "beschreibung": "Foerderung der digitalen Transformation in Produktionsbetrieben.",
    "bedingungen": "Keine Rueckforderung bei fristgerechtem Nachweis."
  }
}
```

## Why use the Foerderdatenbank.de Scraper?

- Fast: Expert-search URL builder and automatic pagination
- Structured: Normalized contacts, providers, and dynamic sections
- Flexible: Works with query searches or direct URLs
- Reliable: Built on Apify Actors and Crawlee with retries
- Coverage: Supports federal and state program filters

## How it works

- Validates URLs to stay on foerderdatenbank.de and skips off-domain links.
- Builds expert-search URLs with your filters (region, provider level, program type, etc.).
- Paginates result lists automatically and respects `maxItems`.
- Extracts detail pages into consistent objects, including dynamic sections stored in `othersData` and `descriptions`.

## FAQ

- **How many items can it extract?**  
  Use `maxItems` to cap results. The crawler stops at the cap or when no more pages remain.
- **Can I start from specific program URLs?**  
  Yes. Add them to `startUrls`; listing pages enqueue detail pages automatically.
- **Do I need proxies?**  
  Not always, but you can enable Apify Proxy via `proxyConfiguration`.

## Related scrapers

- [Evergabe Scraper](https://apify.com/lexis-solutions/evergabe-scraper) for tenders and procurement
- [Jobindex.dk Scraper](https://apify.com/lexis-solutions/jobindex-dk-scraper) for Danish job listings
- [VDAB.be Scraper](https://apify.com/lexis-solutions/vdab-be-scraper) for Belgian job postings
- [Jobs.ch Scraper](https://apify.com/lexis-solutions/jobs-ch-scraper) for Swiss job data
- [Jobs.cz Scraper](https://apify.com/lexis-solutions/jobs-cz-scraper) for Czech job data
- [Jobs Ireland Scraper](https://apify.com/lexis-solutions/jobs-ireland-ie-scraper) for Irish job data

---

Need help or a custom data pipeline? Lexis Solutions is an Apify Partner. Contact us at [scraping@lexis.solutions](mailto:scraping@lexis.solutions) or [LinkedIn](https://www.linkedin.com/company/lexis-solutions).

## Support Our Work

If this scraper helps you, a quick review on our [Apify partner page](https://apify.com/partners/find/lexis-solutions/review) and the scrapers you use is appreciated.
