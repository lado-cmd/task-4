describe('registration', () => {
  it('valid datas', () => {
// 1. ქრომიდან ვხსნით https://testzootopia.loremipsum.ge/ka
    cy.visit('https://testzootopia.loremipsum.ge/ka')

// 2. ზედა მარჯვენა კუთხეში ვაწვებით შესვლას
    cy.get('.menu-pop > .rprof').click()

// 3. ვადასტურებთ, ავტორიზაციის პოპაპის არსებობას
    cy.get('.avtorization > .input-shablon').should('be.visible')

// 4. ვეძებთ რეგისტრაციის ტექსტს: 'გაიარეთ რეგისტრაცია'
    cy.contains('გაიარეთ რეგისტრაცია').should('be.visible')

// 5. ვაწვებით რეგისტრაციის ტექსტს: 'გაიარეთ რეგისტრაცია'
    cy.contains('გაიარეთ რეგისტრაცია').click()

// 6. შეგვყავს სახელი გვარი
    cy.get('[name="first_name"]').type('asd das')

// 7. შეგვყავს ელ.ფოსტა
    cy.get('[name="reg_email"]').type('asd@das.asd.dsa')

// 8. შეგვყავს პირადი ნომერი
    cy.get('[name="personal_id"]').type('123321') 

// 9. შეგვყავს ტელეფონის ნომერი
    cy.get('[name="phone"]').type('123321')

// 10. შეგვყავს პაროლი
    cy.get('[name="reg_password"]').type(123321)

// 11. ვიმეორებთ პაროლს
    cy.get('[name="reg_password_confirmation"]').type(123321)


// 12. ვჩექავთ ვეთანხმები პირობების
    cy.get('#Rectangle_517').click({ force: true })

// 13. ვაწვებით რეგისტრაციას
    cy.get('.regsub').click()

//რეგისტრაციის ღილაკზე დაჭერის შემდეგ საიტი იქრეშება 404 -ზე გადის.
//სხვა შემთხვევაში რეგისტრაციის დადასტურებას გავაკეთებდი .shoould()-ით

  })
})