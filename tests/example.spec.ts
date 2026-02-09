import { test, expect } from '@playwright/test';

test('stay informed form fill - happy', async ({ page }) => {
  
  const acceptAllCookiesButton = page.getByRole('button', { name: 'Accept All' });
  const firstNameInput = page.locator('//input[@name="firstname"]');
  const lastNameInput = page.locator('//input[@name="lastname"]');
  const organizationInput = page.locator('//input[@name="company"]');
  const emailInput = page.locator('//input[@name="email"]');
  const submitButton = page.locator('//input[@type="submit"]');

  await page.goto('https://www.mapyourshow.com/');
  await acceptAllCookiesButton.click();
  await expect(page.getByRole('heading', { name: 'Your Trade Show Technology Partner' })).toBeVisible();

  await firstNameInput.fill('Steve');
  await lastNameInput.fill('Dave'); 
  await organizationInput.fill('Automation Demo Co.');
  await emailInput.fill('a@chase.com');
  await submitButton.click();
  await expect(page.getByText('Thanks for submitting the form')).toBeVisible();


});

test('stay informed for fill - error handeling', async ({ page }) => {

  const acceptAllCookiesButton = page.getByRole('button', { name: 'Accept All' });
  const firstNameInput = page.locator('//input[@name="firstname"]');
  const lastNameInput = page.locator('//input[@name="lastname"]');
  const organizationInput = page.locator('//input[@name="company"]');
  const emailInput = page.locator('//input[@name="email"]');
  const submitButton = page.locator('//input[@type="submit"]');

  await page.goto('https://www.mapyourshow.com/');
  await acceptAllCookiesButton.click();
  await expect(page.getByRole('heading', { name: 'Your Trade Show Technology Partner' })).toBeVisible();

  await firstNameInput.fill('Steve');
  await lastNameInput.fill('Dave'); 
  await organizationInput.fill('Automation Demo Co.');
  await emailInput.fill('a@a.com');
  await submitButton.click();
  await expect(page.getByText('Please enter a valid email address.')).toBeVisible();

});

test('get a demo form: fill', async ({ page }) => {

  const acceptAllCookiesButton = page.getByRole('button', { name: 'Accept All' });
  const productsDropdown = page.locator('//body/div[4]/div[1]/header/div[2]/div/div/div/div/div[2]/div/div[1]/div/header/nav/div[2]/ul/li[1]');
  const floorBuilderLink = page.getByRole('link', { name: 'Floor Builder', exact: true });
  const demoButton = page.getByRole('link', { name: 'Get a Demo' }).nth(0);
  const firstNameInput = page.locator('//input[@name="firstname"]').nth(0);
  const lastNameInput = page.locator('//input[@name="lastname"]').nth(0);
  const emailInput = page.locator('//input[@name="email"]').nth(0);
  const phoneNumberInput = page.locator('//input[@name="phone"]');
  const currentMYPCustomerNo = page.locator('//input[@type="checkbox"]').nth(1);
  const urlForEventInput = page.locator('//input[@name="website"]');
  const nameOfCompanyInput = page.locator('//input[@name="name_of_company_or_association"]');
  const selectRegionDropDown = page.locator('//select[@name="country_dropdown"]');
  const selectStateDropDown = page.locator('//select[@name="state_drop_down"]');
  const nameOfEventInput = page.locator('//input[@name="name_of_event__c"]');
  const additionalDetailsInput = page.locator('//textarea[@name="message"]');
  const legalConsentCheckbox = page.locator('//input[@type="checkbox"]').nth(2);


  await page.goto('https://www.mapyourshow.com/');
  await acceptAllCookiesButton.click();
  await expect(page.getByRole('heading', { name: 'Your Trade Show Technology Partner' })).toBeVisible();
  
  await productsDropdown.hover();
  await floorBuilderLink.click();

  await demoButton.click();
  await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();

  await firstNameInput.fill('Steve');
  await lastNameInput.fill('Dave');
  await emailInput.fill('a@a.com');
  await phoneNumberInput.fill('4403914991');
  await currentMYPCustomerNo.check();
  await urlForEventInput.fill('https://www.testurl.org');
  await nameOfCompanyInput.fill('Automation Demo Co.');
  await selectRegionDropDown.selectOption('United States');
  await selectStateDropDown.selectOption('Ohio');
  await nameOfEventInput.pressSequentially('Testapalooza');
  await additionalDetailsInput.pressSequentially('Test Message Input');
  await legalConsentCheckbox.check();

});

test('get a demo form: error messaging', async ({ page }) => {

  const acceptAllCookiesButton = page.getByRole('button', { name: 'Accept All' });
  const productsDropdown = page.locator('//body/div[4]/div[1]/header/div[2]/div/div/div/div/div[2]/div/div[1]/div/header/nav/div[2]/ul/li[1]');
  const floorBuilderLink = page.getByRole('link', { name: 'Floor Builder', exact: true });
  const demoButton = page.getByRole('link', { name: 'Get a Demo' }).nth(0);
  const firstNameErrorMsg = page.locator('//label[text()="Please complete this required field."]').nth(0);
  const lastNameErrorMsg = page.locator('//label[text()="Please complete this required field."]').nth(1);
  const emailErrorMsgEmpty = page.locator('//label[text()="Please complete this required field."]').nth(2);
  const currentMYPCustomerErrorMsg = page.locator('//label[text()="Please complete this required field."]').nth(3);
  const urlForEventErrorMsg = page.locator('//label[text()="Please complete this required field."]').nth(4);
  const nameOfCompanyErrorMsg = page.locator('//label[text()="Please complete this required field."]').nth(5);
  const selectRegionDropDownErrorMsg = page.locator('//label[text()="Please complete this required field."]').nth(6);
  const scheduleADemoButton = page.locator('//input[@value="Schedule A Demo"]');
  const phoneNumberInput = page.locator('//input[@name="phone"]');
  const phoneNumberLetterErrorMsg = page.locator('//label[text()="A valid phone number may only contain numbers, +()-. or x"]');
  const phoneNumberLengthErrorMsg = page.locator('//label[text()="The number you entered is not in range."]');

  await page.goto('https://www.mapyourshow.com/');
  await acceptAllCookiesButton.click();
  await expect(page.getByRole('heading', { name: 'Your Trade Show Technology Partner' })).toBeVisible();
  
  await productsDropdown.hover();
  await floorBuilderLink.click();

  await demoButton.click();
  await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();

  await scheduleADemoButton.click();

  await expect(firstNameErrorMsg).toBeVisible();
  await expect(lastNameErrorMsg).toBeVisible();
  await expect(emailErrorMsgEmpty).toBeVisible();
  await expect(currentMYPCustomerErrorMsg).toBeVisible();
  await expect(urlForEventErrorMsg).toBeVisible();
  await expect(nameOfCompanyErrorMsg).toBeVisible();
  await expect(selectRegionDropDownErrorMsg).toBeVisible();
  
  await phoneNumberInput.fill('abcd');
  await expect(phoneNumberLetterErrorMsg).toBeVisible();
  await phoneNumberInput.fill('123456');
  await expect(phoneNumberLengthErrorMsg).toBeVisible();
  await phoneNumberInput.fill('123456789012345678901');
  await expect(phoneNumberLengthErrorMsg).toBeVisible();


  });