from playwright.sync_api import Page

class InventoryPage:

    def __init__(self, page: Page):
        self.page = page

    def add_backpack(self):
        self.page.locator("#add-to-cart-sauce-labs-backpack").click()

    def open_cart(self):
        self.page.locator(".shopping_cart_link").click()
        self.page.wait_for_timeout(5000)