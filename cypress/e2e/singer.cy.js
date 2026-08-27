describe('authorization', () => {
  it('valid data', () => {

// 1. ქრომიდან ვხსნით https://testzootopia.loremipsum.ge/ka
    cy.visit('https://testzootopia.loremipsum.ge/ka')

// 2. ზედა მარჯვენა კუთხეში ვაწვებით შესვლას
    cy.get('.menu-pop > .rprof').click()

// 3. ვადასტურებთ, ავტორიზაციის პოპაპის არსებობას
    cy.get('.avtorization > .input-shablon').should('be.visible')

// 4. fixture ფაილიდან ვიღებთ სწორ ელ.ფოსტას და პაროლს
  cy.fixture('user').then((user) => {
      cy.get('[name="login_email"]').type(user.email)
      cy.get('[name="login_password"]').type(user.password)
    })

// 5. ვაწვებით ავტორიზაციას
  cy.get('.avtorization > .input-shablon > .form-button').click()

// 6. ვადასტურებთ, რომ ავტორიზაცია წარმატებით დასრულდა
  cy.contains('პროფილი').should('be.visible')
  })

it('invalid data', () => {
// 1. ქრომიდან ვხსნით https://testzootopia.loremipsum.ge/ka
  cy.visit('https://testzootopia.loremipsum.ge/ka')

// 2. ზედა მარჯვენა კუთხეში ვაწვებით შესვლას
  cy.get('.menu-pop > .rprof').click()

// 3. fixture ფაილიდან ვიღებთ სწორ ელ.ფოსტას და პაროლს
cy.fixture('invalid_user').then((invalid_user) => {
  cy.get('[name="login_email"]').type(invalid_user.email)
  cy.get('[name="login_password"]').type(invalid_user.password)
})

// 4. ვაწვებით ავტორიზაციას
  cy.get('.avtorization > .input-shablon > .form-button').click()
// 5. ვადასტურებთ, რომ ავტორიზაცია ვერ განხორციელდა
  cy.get('.input-div.alert > .alert > img').should('be.visible')


  })

})
