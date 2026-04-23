import com.microsoft.playwright.*;
import com.microsoft.playwright.options.*;
import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;
import java.util.*;

public class Example {
  public static void main(String[] args) {
    try (Playwright playwright = Playwright.create()) {
      Browser browser = playwright.chromium().launch(new BrowserType.LaunchOptions()
        .setHeadless(false));
      BrowserContext context = browser.newContext();
      Page page = context.newPage();
      page.navigate("https://imi.games/");
      page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Accept")).click();
      page.getByText("Modular white-label gamified").click();
      page.getByText("IMI Games enables agencies").click();
      page.getByText("Case StudyKeells").click();
      page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Keells Millionaire").setExact(true)).click();
      page.locator("video").click();
      page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Toggle Video")).click();
      page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Make an Enquiry")).click();
      page.locator("#root > div:nth-child(6)").click();
      page.locator("[data-test-id=\"embedded-form-8f8d3312-35bf-45fa-80c2-2e09fef8113c\"]").contentFrame().locator("div").nth(4).click();
      page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Close Contact Form")).nth(1).click();
    }
  }
}