Feature: EngineeringTrack XL section on home
  Jira: MAC-47

  Scenario: XL rails appear under offers
    Given a visitor is on IndexPage
    When they view EngineeringTrack on OfferLadder (or the XL block under "#offers")
    Then XL is listed at $100,000
    And paid discovery at 10–15% credited toward the build is stated
    And rails are named in plain English (shared DSL, Gherkin, Storybook, Playwright, WCAG, CI)
    And Day-2 ownership / clean exit is stated
    And XXL is not a cold menu item
