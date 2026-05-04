describe('modify account information', () => {
  it('modification', () => {
    cy.visit('https://automationteststore.com/');
    cy.get('a[href="https://automationteststore.com/index.php?rt=account/login"]').eq(0).click();
    cy.get('[name="loginname"]').type('shotiko');
    cy.get('[name="password"]').type('Rururu123');
    cy.get('[type="submit"]').eq(1).click();
    cy.get('[class="menu_text"]');
    cy.get('[href="https://automationteststore.com/index.php?rt=account/edit"]').eq(2).click();
    cy.get('[name="firstname"]').click().clear('shotiko').type('shoti');
    cy.get('[type="submit"]').eq(0).click();
    cy.get('[href="https://automationteststore.com/index.php?rt=account/address"]').eq(0).click({force: true});
    cy.get('[class="btn button btn-primary"]').eq(0).click();
    cy.get('[name="address_2"]').clear().type('kavtaradze 23');
    cy.get('[class="btn btn-orange pull-right lock-on-click"]').click();
    cy.get('[href="https://automationteststore.com/index.php?rt=account/password"]').eq(0).click({force: true});
    cy.get('[name="current_password"]').type('Rururu123');
    cy.get('[name="password"]').type('Rururu123');
    cy.get('[name="confirm"]').type('Rururu123');
    cy.get('[class="btn btn-orange pull-right"]').click();

      })
})