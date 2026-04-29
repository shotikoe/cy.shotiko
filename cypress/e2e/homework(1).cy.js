describe('registration case', () => {
  it('registration', () => {
    cy.visit('http://automationexercise.com');
    cy.get('[href="/login"]').click();
    cy.contains('New User Signup!').should('be.visible');
    cy.get('[data-qa="signup-name"]').type('shotiko');
    cy.get('[data-qa="signup-email"]').type('ururu@gmail.com');
    cy.get('[data-qa="signup-button"]').click();
    cy.contains('Enter Account Information').should('be.visible');
    cy.get("#id_gender1").check();
    cy.get('[data-qa="password"]').type('shotiko123');
    cy.get('[data-qa="days"]').select(22);
    cy.get('[data-qa="months"]').select(8);
    cy.get('[data-qa="years"]').select("2002");
    cy.get('[name="newsletter"]').click();
    cy.get('[name="optin"]').click();
    cy.get('[data-qa="first_name"]').type('Shotiko');
    cy.get('[data-qa="last_name"]').type('Elbakidze');
    cy.get('[data-qa="company"]').type('Smart Academy');
    cy.get('[data-qa="address"]').type('Ilia Chavchavadze Avenue 75');
    cy.get('[data-qa="address2"]').type('Aleksandre Kazbegi street N8');
    cy.get('[data-qa="country"]').select("United States");
    cy.get('[data-qa="state"]').type('Houston');
    cy.get('[data-qa="city"]').type('Conroe');
    cy.get('[data-qa="zipcode"]').type(78931);
    cy.get('[data-qa="mobile_number"]').type(59420401240);
    cy.get('[data-qa="create-account"]').click();
    cy.contains('Account Created!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
    cy.contains('Logged in as shotiko').should('be.visible');
    cy.get('[href="/delete_account"]').click();
    cy.contains('Account Deleted!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();


    ///











  })
})