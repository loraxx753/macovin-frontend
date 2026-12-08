Feature: ProblemSection explains broken ask / whole room
  Jira: MAC-43

  Scenario: Problem section states the room thesis
    Given a visitor is on IndexPage
    When they open "#problem" (ProblemSection)
    Then they see a generalized room thesis: everybody already knows when an ask can't work; usually only one seat says so
    And why-hard / why-now / why-us land in plain English
    And the copy names no person, company, or industry
