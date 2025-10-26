describe('Home Page', () => {
  it('should display the title and description', () => {
    cy.visit('/');
    cy.getByTestId('home-title').should('be.visible').and('contain.text', 'Rsbuild with React');
    cy.getByTestId('home-description')
      .should('be.visible')
      .and('contain.text', 'Start building amazing things with Rsbuild.');
  });
});
