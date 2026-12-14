describe('Pierwsze kliknięcie', () => {
  it('wyświetla komunikat po kliknięciu przycisku', () => {
    cy.visit('http://localhost:3000/click')
    cy.location('pathname').should('eq', '/click')
    cy.get('[data-cy="click-page"]').should('be.visible')

    cy.get('[data-cy="click-result"]').should('not.exist')
    cy.get('[data-cy="click-button"]').click()

    cy.get('[data-cy="click-result"]')
      .should('be.visible')
      .and('have.text', 'Brawo! Udało się kliknąć w przycisk!')
  })

  it('celowo nie przechodzi: komunikat nie pojawia się po kliknięciu nagłówka', () => {
    cy.visit('http://localhost:3000/click')
    cy.contains('h2', 'Kliknij przycisk').click()

    cy.get('[data-cy="click-result"]').should('be.visible')
  })
})
