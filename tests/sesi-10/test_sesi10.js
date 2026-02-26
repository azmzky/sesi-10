const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const firefox = require('selenium-webdriver/firefox');
const { Select } = require('selenium-webdriver/lib/select');

describe('SauceDemo Test - Using beforeEach Only', function () {

    let driver;

    //  pakai beforeEach
    beforeEach(async function () {
        this.timeout(20000);

        let options = new firefox.Options();
        options.addArguments('--private');

        driver = await new Builder()
            .forBrowser('firefox')
            .setFirefoxOptions(options)
            .build();

        await driver.get('https://www.saucedemo.com');

        await driver.wait(
            until.titleIs('Swag Labs'),
            10000
        );
    });

    it('Test Case 1 - Cek Title Homepage', async function () {
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');
        await driver.quit();
    });

    it('Test Case 2 - Login dan Sort A-Z', async function () {

        await driver.findElement(By.css('[data-test="username"]'))
            .sendKeys('standard_user');

        await driver.findElement(By.css('[data-test="password"]'))
            .sendKeys('secret_sauce');

        await driver.findElement(By.css('.submit-button.btn_action'))
            .click();

        await driver.wait(
            until.elementLocated(By.css('[data-test="shopping-cart-link"]')),
            10000
        );

        let dropdownElement = await driver.findElement(
            By.css('[data-test="product-sort-container"]')
        );

        let select = new Select(dropdownElement);
        await select.selectByVisibleText('Name (A to Z)');

        await driver.wait(async function () {
            let firstItem = await driver.findElement(By.className('inventory_item_name')).getText();
            return firstItem === 'Sauce Labs Backpack';
        }, 10000);

        let products = await driver.findElements(By.className('inventory_item_name'));

        let names = [];
        for (let product of products) {
            names.push(await product.getText());
        }

        let sortedNames = [...names].sort();

        assert.deepStrictEqual(names, sortedNames);

        await driver.quit();
    });

});