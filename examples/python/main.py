"""
Example: How to call the foerderdatenbank-de-scraper actor using Apify API Client

For full documentation of the Apify Client for Python, see: https://docs.apify.com/api/client/python
For full documentation of the actor, see: https://apify.com/lexis-solutions/foerderdatenbank-de-scraper

Note: This example uses the Apify API Client (apify-client) to call actors from external code.
If you want to create Actors, use the Apify SDK (apify) instead:
https://docs.apify.com/sdk/python/docs/overview/introduction
"""

import os
from apify_client import ApifyClient


def run_actor():
    """Run the foerderdatenbank-de-scraper actor and retrieve results."""
    # Initialize the ApifyClient with your API token
    # Get your API token from https://console.apify.com/account/integrations
    client = ApifyClient(token=os.getenv("APIFY_TOKEN", "YOUR_APIFY_TOKEN"))

    # Start the actor run and wait for it to finish
    # The .call() method starts the actor and waits for completion automatically
    actor_id = "lexis-solutions/foerderdatenbank-de-scraper"
    print(f"Starting actor: {actor_id}")

    run = client.actor(actor_id).call(
        run_input={
            "startUrls": [{"url":"https://www.foerderdatenbank.de/SiteGlobals/FDB/Forms/Suche/Expertensuche_Formular.html?input_=bd101467-e52a-4850-931d-5e2a691629e5&gtp=%2526816beae2-d57e-4bdc-b55d-392bc1e17027_list%253D2&filterCategories.GROUP=1&submit=Suchen&resourceId=c4b4dbf3-4c29-4e70-9465-1f1783a8f117&filterCategories=FundingProgram&filterCategories=FundingOrganisation&filterCategories=in_den_weiteren_inhalten&templateQueryString=c&pageLocale=de"}],
            "maxItems": 10,
            "proxyConfiguration": {"useApifyProxy":True},
            "page": 1,
        }
    )

    # Get the dataset ID from the completed run
    dataset_id = run["defaultDatasetId"]
    print(f"Actor run completed! Dataset ID: {dataset_id}")

    # Get the results from the dataset
    dataset_items = client.dataset(dataset_id).list_items()
    items = dataset_items.items
    print(f"Retrieved {len(items)} items from the dataset.")
    print("Results:", items)
    return items


if __name__ == "__main__":
    run_actor()
