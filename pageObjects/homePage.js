import { expect } from '@playwright/test';

const locators = {
    input: {
        jobTitleField: 'input[placeholder*="skills"]',
        experienceField: 'input[placeholder*="experience"]',
        locationField: 'input[placeholder*="location"]',
        },

    button: {
       findJobsButton: '.qsbSubmit'
       }
};

class HomePage {

    constructor(page) {

        this.page = page;

        this.jobTitleField = page.locator(locators.input.jobTitleField);
        this.experienceField = page.locator(locators.input.experienceField);
        this.locationField = page.locator(locators.input.locationField);
        this.findJobsButton = page.locator(locators.button.findJobsButton);

    }

    async enterJobTitle(jobTitle) {

        await expect(this.jobTitleField).toBeVisible();
        await this.jobTitleField.fill(jobTitle);
        await expect(this.jobTitleField).toHaveValue(jobTitle);

    }

    async selectExperience(experience) {

        await expect(this.experienceField).toBeVisible();
        await this.experienceField.click();
        const experienceOption = this.page.getByText(experience,{ exact: true });
        await expect(experienceOption).toBeVisible();
        await experienceOption.click();

    }

    async enterLocation(location) {

        await expect(this.locationField).toBeVisible();
        await this.locationField.fill(location);
        await expect(this.locationField).toHaveValue(location);

    }

    async clickFindJobs() {

        await expect(this.findJobsButton).toBeVisible();
        await this.findJobsButton.click();

    }

    async verifySearchResults() {

        await expect(this.page).toHaveURL(/jobs/i);

    }
}
export { HomePage };