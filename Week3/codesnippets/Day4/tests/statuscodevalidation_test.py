from playwright.sync_api import sync_playwright

API_KEY = "free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy"

def test_status_code_validation(api_context):
    
    response = api_context.post(
        "https://reqres.in/api/register",
        data={
            "email": "eve.holt@reqres.in"
        },
        timeout=5000
    )

    print("Actual Status:", response.status)

    assert response.status == 400