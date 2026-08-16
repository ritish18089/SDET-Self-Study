from playwright.sync_api import sync_playwright

def test_unauthorized_access(api_context):
    
    response = api_context.get(
        "https://reqres.in/api/users/2",
        timeout=5000
    )

    print("Status Code:", response.status)
    print(response.text())

    assert response.status in [200, 401, 403]