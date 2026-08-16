import pytest

@pytest.mark.parametrize(
    "username,password",
    [
        ("student", "Password123"),
        ("wronguser", "Password123"),
        ("student", "WrongPassword"),
        ("", ""),
    ]
)
def test_login(page, username, password):

    page.goto(
        "https://practicetestautomation.com/practice-test-login/",
        timeout=15000
    )

    page.fill("#username", username)
    page.fill("#password", password)
    page.click("#submit")

    print(f"\nTesting: Username = {username}, Password = {password}")

    if username == "student" and password == "Password123":
        assert "Logged In Successfully" in page.text_content("h1")
        print("✅ Login Successful")
    else:
        error = page.locator("#error").text_content()
        print("❌ Error:", error)
        assert error is not None

    # Wait for 5 seconds for every dataset
    page.wait_for_timeout(5000)