Feature: Web search
    Scenario: Buttons are visible
    Given Google.com is open
    When I type cypress to the search box
    Then I see button for search
