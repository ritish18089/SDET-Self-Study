from playwright.sync_api import sync_playwright
import time

API_KEY = "free_user_3GEMMkLDTpMhgIXJ3mm2j45TdSy"

def test_response_time_validation(api_context):

    start = time.perf_counter()

    response = api_context.get(
        "https://reqres.in/api/users/2",
        timeout=5000
    )

    end = time.perf_counter()

    response_time = (end - start) * 1000

    print("Status Code:", response.status)
    print(f"Response Time: {response_time:.2f} ms")

    assert response_time <= 5000