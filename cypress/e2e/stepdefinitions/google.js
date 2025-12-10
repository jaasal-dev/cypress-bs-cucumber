import { Given, When, Then, And, After, Before } from 'cypress-cucumber-preprocessor/steps';

Given('Google.com is open', () => {
    cy.visit('https://www.google.com')
    cy.contains('button', 'Hyväksy kaikki').click()
})

When('I type cypress to the search box', () => {
    cy.get('textarea').eq(0).type('cypress')
})
When('I see button for search', () => {
    cy.get('[type="submit"]').should('be.visible')
})