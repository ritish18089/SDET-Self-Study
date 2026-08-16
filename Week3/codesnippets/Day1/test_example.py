from playwright.sync_api import sync_playwright

def test_login_page():

    with sync_playwright() as p:

        browser = p.chromium.launch(
            headless=False,
            slow_mo=500
        )

        page = browser.new_page()

        page.set_default_timeout(15000)

        page.goto(
            "https://practicetestautomation.com/practice-test-login/",
            timeout=15000
        )

        assert page.title() == "Test Login | Practice Test Automation"

        print("✅ Login page opened successfully")

        page.wait_for_timeout(5000)

        browser.close()