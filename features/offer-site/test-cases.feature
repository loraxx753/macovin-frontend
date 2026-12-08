Feature: TestCases section shows three anonymized shoppable cases
  Jira: MAC-45

  Scenario: Three CaseCards cover S/M/L shapes
    Given a visitor is on IndexPage
    When they open "#cases" (TestCases)
    Then three CaseCards appear: personal voice (S), notes to lasting site (M), brand that holds (L)
    And each card covers problem, why not DIY, what they buy, proof shape, and list price
    And no named people, companies, or industries appear
