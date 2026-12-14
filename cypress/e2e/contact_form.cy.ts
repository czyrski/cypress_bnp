describe('Formularz kontaktowy', () => {
  it('wyświetla potwierdzenie po poprawnym wypełnieniu formularza', () => {
    cy.visit('http://localhost:3000/forms')

    cy.get('[data-cy="contact-name"]').type('Anna')
    cy.get('[data-cy="contact-email"]').type('anna@example.com')
    cy.get('[data-cy="contact-subject"]').select('Mam pytanie')
    cy.get('[data-cy="contact-message"]').type('Mam pytanie dotyczące szkolenia.')
    cy.get('[data-cy="contact-consent"]').check()
    cy.get('[data-cy="contact-submit"]').click()

    cy.get('[data-cy="contact-success"]')
      .should('be.visible')
      .and('contain', 'Gotowe, Anna!')
  })

  it('wyświetla błędy po próbie wysłania pustego formularza', () => {
    cy.visit('http://localhost:3000/forms')
    cy.get('[data-cy="contact-submit"]').click()

    cy.get('[data-cy="name-error"]')
      .should('be.visible')
      .and('have.text', 'Podaj swoje imię.')
    cy.get('[data-cy="email-error"]')
      .should('be.visible')
      .and('have.text', 'Podaj poprawny adres e-mail.')
    cy.get('[data-cy="subject-error"]')
      .should('be.visible')
      .and('have.text', 'Wybierz temat wiadomości.')
    cy.get('[data-cy="message-error"]')
      .should('be.visible')
      .and('have.text', 'Wpisz treść wiadomości.')
    cy.get('[data-cy="consent-error"]')
      .should('be.visible')
      .and('have.text', 'Zaznacz zgodę, aby wysłać formularz.')
    cy.get('[data-cy="contact-success"]').should('not.exist')
  })
})
