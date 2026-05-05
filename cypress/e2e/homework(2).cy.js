import userInfo from "../fixtures/user.json"
describe('modify account information', () => {
  beforeEach(() => {
    cy.login(userInfo.username, userInfo.password)
  })
  it('Change lastName', () => {
    cy.get("#customer_menu_top").should('contain', 'Welcome back ' + userInfo.name)
    cy.contains('Edit account details').click({force: true});
    cy.get('[name="lastname"]').clear().type('Elbakidzee');
    cy.get('[class="btn btn-orange pull-right lock-on-click"]').click();
    cy.contains('Success: Your account has been successfully updated.').should('be.visible');
  })
  it('Change Address',() => {
    cy.get("#customer_menu_top").should('contain', 'Welcome back ' + userInfo.name)
    cy.contains('Manage Address Book').click({force: true});
    cy.get('[title="Edit"]').click();
    cy.get('[name="address_2"]').clear().type('kazbegi 8');
    cy.get('[class="btn btn-orange pull-right lock-on-click"]').click();
    cy.contains('Your address has been successfully updated').should('be.visible');
  })
  it('Change password',() => {
    cy.get("#customer_menu_top").should('contain', 'Welcome back ' + userInfo.name)
    cy.contains('Change password').click({force: true});
    cy.get('[name="current_password"]').type('testtest1');
    cy.get('[name="password"]').type('testtest1');
    cy.get('[name="confirm"]').type('testtest1');
    cy.get('[class="btn btn-orange pull-right"]').click();
    cy.contains('Success: Your password has been successfully updated.').should('be.visible');
  })
})