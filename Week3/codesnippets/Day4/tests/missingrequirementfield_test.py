import json
from playwright.sync_api import sync_playwright

API_KEY = "free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy"


def test_missing_requirement_field(api_context):

    response = api_context.post(
        "https://reqres.in/api/register",
        data={
            "email": "eve.holt@reqres.in"
        },
        timeout=5000
    )

    print("Status Code:", response.status)
    print(json.dumps(response.json(), indent=4))

    assert response.status == 400