import { expect } from '@playwright/test';

class HomePage {

    constructor(page) {

        this.page = page;

        this.jobTitleField = page.locator('input[placeholder*="skills"]');
        this.experienceField = page.locator('input[placeholder*="experience"]');
        this.locationField = page.locator('input[placeholder*="location"]');
        this.findJobsButton = page.locator('.qsbSubmit');

    }

    async openWebsite() {

        await this.page.goto('https://www.naukri.com/', {waitUntil: 'domcontentloaded'});
        await expect(this.page).toHaveTitle(/Jobs - Recruitment - Job Search/);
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