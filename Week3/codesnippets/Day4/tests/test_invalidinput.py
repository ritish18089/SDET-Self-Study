from playwright.sync_api import sync_playwright
import json

API_KEY = "free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy"


def test_invalid_input(api_context):

    response = api_context.post(
        "https://reqres.in/api/register",
        data={
            "email": "invalid-email",
            "password": "password123"
        },
        timeout=5000
    )

    print("\nStatus Code:", response.status)
    print(json.dumps(response.json(), indent=4))

    # Assertion
    assert response.status == 400