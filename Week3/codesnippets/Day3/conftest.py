import pytest
from playwright.sync_api import sync_playwright

@pytest.fixture(scope="session")
def api_context():

    with sync_playwright() as p:

        request = p.request.new_context(
            base_url="https://reqres.in",
            extra_http_headers={
                "x-api-key": "free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy"
            }
        )

        yield request

        request.dispose()