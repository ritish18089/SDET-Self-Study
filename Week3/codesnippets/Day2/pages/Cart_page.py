from playwright.sync_api import Page

class CartPage:

    def __init__(self, page: Page):
        self.page = page

    def backpack_visible(self):
        self.page.wait_for_timeout(5000)
        return self.page.locator(".inventory_item_name").text_content()