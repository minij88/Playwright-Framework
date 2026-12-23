
import { test, expect } from '@playwright/test';

import { HomePage } from '../pageObjects/HomePage';
import { JobsListPage } from '../pageObjects/JobsListPage';

test('Search Jobs in Naukri', async ({ page }) => {

    const naukri = new HomePage(page);
    const jobsList = new JobsListPage(page);

    await page.goto('https://www.naukri.com/', {waitUntil: 'domcontentloaded'});
    await expect(page).toHaveTitle(/Jobs - Recruitment - Job Search/);

    await naukri.enterJobTitle('Software Testing');

    await naukri.selectExperience('3 years');

    await naukri.enterLocation('Noida');

    await naukri.clickFindJobs();

    await naukri.verifySearchResults();

    await jobsList.VerifyJobsListPage();

});
