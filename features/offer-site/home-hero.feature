Feature: Home hero states the Macovin offer
  Jira: MAC-42

  Scenario: IndexPage hero shows brand, offer, and CTA
    Given a visitor opens macovin.com
    When the IndexPage hero loads
    Then Macovin is the hero-level brand signal
    And one headline states the offer (messy expertise / drifting specs into client-owned repos and sites)
    And one short supporting sentence and a CTA group appear
    And no named people, companies, or industries appear in the copy
