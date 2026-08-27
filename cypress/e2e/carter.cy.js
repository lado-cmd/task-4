import '../support/commands'

describe('add to cart', () => {
  before(() => {
    
    // Custom Command ავტორიზაციას აკეთებს
    cy.autorization()
  })

  it('in stock', () => {

    
// სერჩის ღილაკზე ვაწვებით
    cy.get('.popsrch').click()

// სერჩშის ტექსტბოქსში ვწერთ პროდუქტის სახელს და ვაწვებით enter-ს 
    cy.get('input[placeholder="ძებნა"]').type('Bosch HPC Soft Mini Wachtel & Potato1 kg{enter}')
    
//პროდუქტის დამატება კალათაში
    cy.get('.product-cart[data-id="51"]').should('be.visible').click({ force: true })

// კალათის გვერდზე გადასვლა
    cy.visit('https://testzootopia.loremipsum.ge/ka/cart')

// ვადასტურებთ, რომ პროდუქტი კალათაში დაემატა
    cy.contains('Bosch HPC Soft Mini Wachtel & Potato1 kg').should('be.visible')
    cy.get('.product-cart[data-id="51"]').should('not.be.visible')

})

it('not in stock', () => {

/// სერჩის ღილაკზე ვაწვებით
    cy.get('.popsrch').click()

// სერჩშის ტექსტბოქსში ვწერთ პროდუქტის სახელს და ვაწვებით enter-ს 
    cy.get('input[placeholder="ძებნა"]').type('Versele-Laga Classic Canaries 20 kg{enter}')
    
// ვადასტურებთ რომ ჩანს ტექსტი არ არის მარაგში
    cy.contains('არ არის მარაგში').should('be.visible')


})

})
