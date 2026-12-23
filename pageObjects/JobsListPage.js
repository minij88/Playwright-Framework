import { expect } from '@playwright/test';

class JobsListPage {

    constructor(page) {

        this.page = page;
    }

    async VerifyJobsListPage() {

        await expect(this.page).toHaveURL(/naukri\.com\/software-testing-jobs-in-noida/i);
        await expect(this.page).toHaveTitle(/Software Testing Jobs/i);
    }

}

export { JobsListPage };