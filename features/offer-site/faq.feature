Feature: FAQ covers DIY, retainer, and list-price honesty
  Jira: MAC-46

  Scenario: FAQ answers the honesty questions
    Given a visitor is on IndexPage
    When they read the FAQ
    Then answers cover why not DIY, one-time stand-up vs retainer, and why list price is not a prior faith close
    And copy stays anonymized and in voice
