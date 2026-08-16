from pages.login_page import LoginPage
from pages.Inventory_page import InventoryPage
from pages.Cart_page import CartPage

def test_cart_verification(page):

    login = LoginPage(page)

    inventory = InventoryPage(page)

    cart = CartPage(page)

    login.open()

    login.login("standard_user", "secret_sauce")

    inventory.add_backpack()

    inventory.open_cart()

    assert cart.backpack_visible() == "Sauce Labs Backpack"