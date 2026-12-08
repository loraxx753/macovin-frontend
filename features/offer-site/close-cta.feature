Feature: Home close CTA points to Contact without XXL menu
  Jira: MAC-48

  Scenario: Close CTA goes to Contact
    Given a visitor finishes the offer home sections
    When they reach the close CTA
    Then they can go to Contact
    And no XXL / Quorum / Founder OS / Cosmic Hospital items appear as cold offers
