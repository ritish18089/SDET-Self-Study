from playwright.sync_api import sync_playwright

API_KEY = "free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy"

def test_response_header_validation(api_context):
    
    response = api_context.get(
        "https://reqres.in/api/users/2",
        timeout=5000
    )

    print("Status Code:", response.status)

    print("\nHeaders")

    for key, value in response.headers.items():
        print(f"{key}: {value}")

    assert "content-type" in response.headers