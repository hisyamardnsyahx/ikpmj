from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})
    page.goto('http://localhost:3001')
    page.wait_for_load_state('networkidle')

    # Take full page screenshot
    page.screenshot(path='D:/ikpmj/screenshot_landing.png', full_page=True)
    print("Screenshot saved to D:/ikpmj/screenshot_landing.png")

    browser.close()
