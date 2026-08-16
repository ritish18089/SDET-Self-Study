from pages.login_page import LoginPage
from pages.Inventory_page import InventoryPage

def test_add_to_cart(page):

    login = LoginPage(page)

    inventory = InventoryPage(page)

    login.open()

    login.login("standard_user", "secret_sauce")

    inventory.add_backpack()

    inventory.open_cart()

    assert page.url.endswith("cart.html")