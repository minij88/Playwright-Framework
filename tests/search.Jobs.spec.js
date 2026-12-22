
import { test } from '@playwright/test';

import { HomePage } from '../pageObjects/homePage.js';

test('Search Jobs in Naukri', async ({ page }) => {

    const naukri = new HomePage(page);

    const jobTitle = 'Software Testing';
    const experience = '3 years';
    const location = 'Noida';

    await naukri.openWebsite();

    await naukri.enterJobTitle(jobTitle);

    await naukri.selectExperience(experience);

    await naukri.enterLocation(location);

    await naukri.clickFindJobs();

    await naukri.verifySearchResults();

});
