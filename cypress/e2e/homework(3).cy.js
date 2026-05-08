import userInfo from "../fixtures/user2.json"
describe('Automation Exercise Tests', () => {
  it('Test Case 1: Register User', () => {
    cy.visit("https://automationexercise.com/"),
    cy.get('body').should('be.visible'),
    cy.contains(' Signup / Login').click(),
    cy.contains('New User Signup!').should('be.visible'),
    cy.get('[data-qa="signup-name"]').type(userInfo.Name),
    cy.get('[data-qa="signup-email"]').type(userInfo.Email),
    cy.get('[data-qa="signup-button"]').click()
    cy.contains('Enter Account Information').should('be.visible'),
    cy.get('#id_gender1').click(),
    cy.get('[data-qa="password"]').type(userInfo.Password),
    cy.get('[data-qa="days"]').type(userInfo.days),
    cy.get('[data-qa="months"]').type(userInfo.months),
    cy.get('[data-qa="years"]').type(userInfo.years),
    cy.get('#newsletter').check(),
    cy.get('#optin').check(),
    cy.get('[data-qa="first_name"]').type(userInfo.FirstName),
    cy.get('[data-qa="last_name"]').type(userInfo.LastName),
    cy.get('[data-qa="company"]').type(userInfo.Company),
    cy.get('[data-qa="address"]').type(userInfo.Address),
    cy.get('[data-qa="address2"]').type(userInfo.Address2),
    cy.get('#country').select(userInfo.Country),
    cy.get('[data-qa="state"]').type(userInfo.State),
    cy.get('[data-qa="city"]').type(userInfo.City),
    cy.get('[data-qa="zipcode"]').type(userInfo.Zipcode),
    cy.get('[data-qa="mobile_number"]').type(userInfo.Number),
    cy.get('[data-qa="create-account"]').click(),
    cy.contains('Account Created!').should('be.visible'),
    cy.get('[data-qa="continue-button"]').click(),
    cy.contains('Logged in as ' + userInfo.Name).should('be.visible')
})
it('test case 2: login', () => {
    cy.loginUser(userInfo.Email,userInfo.Password),
    cy.contains('Logged in as ' + userInfo.Name).should('be.visible')
})
it('Login with incorrect credintials', () => {
    cy.loginUser('shotiko@gmail.com','paroli123'),
    cy.contains('Your email or password is incorrect!').should('be.visible')
})
})