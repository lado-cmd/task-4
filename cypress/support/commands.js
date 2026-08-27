// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('autorization', () => {
// 1. ქრომიდან ვხსნით https://testzootopia.loremipsum.ge/ka
    cy.visit('https://testzootopia.loremipsum.ge/ka')

// 2. ზედა მარჯვენა კუთხეში ვაწვებით შესვლას
    cy.get('.menu-pop > .rprof').click()

// 3. ვადასტურებთ, ავტორიზაციის პოპაპის არსებობას
    cy.get('.avtorization > .input-shablon').should('be.visible')

// 4. შეგვყავს მონაცემები
  cy.get('[name="login_email"]').type('mof.acad@gmail.com')
  cy.get('[name="login_password"]').type('213141')

// 5. ვაწვებით ავტორიზაციას
  cy.get('.avtorization > .input-shablon > .form-button').click()

// 6. ვადასტურებთ, რომ ავტორიზაცია წარმატებით დასრულდა
  cy.contains('პროფილი').should('be.visible')
  })