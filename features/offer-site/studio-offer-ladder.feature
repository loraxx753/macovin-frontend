Feature: StudioTrack OfferLadder shows S/M/L list prices
  Jira: MAC-44

  Scenario: Studio sizes appear with list prices
    Given a visitor is on IndexPage
    When they open "#offers" and view StudioTrack on OfferLadder
    Then Small, Medium, and Large appear with list prices $7,500 / $12,000 / $30,000
    And each size states what walks away owned (voice repo / site stamp / brand system)
    And XXL is not listed
