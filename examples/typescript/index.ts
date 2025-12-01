import { ApifyClient } from 'apify-client';

/**
 * Example: How to call the foerderdatenbank-de-scraper actor using Apify API Client
 *
 * For full documentation of the Apify Client for JavaScript, see: https://docs.apify.com/api/client/js
 * For full documentation of the actor, see: https://apify.com/lexis-solutions/foerderdatenbank-de-scraper
 *
 * Note: This example uses the Apify API Client (apify-client) to call actors from external code.
 * If you want to create Actors, use the Apify SDK (apify) instead.
 */
async function runActor() {
  // Initialize the ApifyClient with your API token
  // Get your API token from https://console.apify.com/account/integrations
  const client = new ApifyClient({
    token: process.env.APIFY_TOKEN || 'YOUR_APIFY_TOKEN',
  });

  // Start the actor run and wait for it to finish
  // The .call() method starts the actor and waits for completion automatically
  const actorId = `lexis-solutions/foerderdatenbank-de-scraper`;
  console.log(`Starting actor: ${actorId}`);

  const { defaultDatasetId } = await client.actor(actorId).call({
    startUrls: [
      {
        "url": "https://www.foerderdatenbank.de/SiteGlobals/FDB/Forms/Suche/Expertensuche_Formular.html?input_=bd101467-e52a-4850-931d-5e2a691629e5&gtp=%2526816beae2-d57e-4bdc-b55d-392bc1e17027_list%253D2&filterCategories.GROUP=1&submit=Suchen&resourceId=c4b4dbf3-4c29-4e70-9465-1f1783a8f117&filterCategories=FundingProgram&filterCategories=FundingOrganisation&filterCategories=in_den_weiteren_inhalten&templateQueryString=c&pageLocale=de"
      }
    ],
    maxItems: 10,
    proxyConfiguration: {
      "useApifyProxy": true
    },
    page: 1,
  });

  console.log(`Actor run completed! Dataset ID: ${defaultDatasetId}`);

  // Get the results from the dataset
  const { items } = await client.dataset(defaultDatasetId).listItems();
  console.log(`Retrieved ${items.length} items from the dataset.`);
  console.log('Results:', items);
  return items;
}

// Run the example
if (require.main === module) {
  runActor()
    .then(() => {
      console.log('Example completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Error running example:', error);
      process.exit(1);
    });
}

export { runActor };
