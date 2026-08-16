import json
from playwright.sync_api import sync_playwright

API_KEY = "free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy"

def test_response_body_validation(api_context):

    response = api_context.post(
        "https://reqres.in/api/register",
        data={
            "email": "eve.holt@reqres.in"
        },
        timeout=5000
    )

    body = response.json()

    print(json.dumps(body, indent=4))

    assert "error" in body