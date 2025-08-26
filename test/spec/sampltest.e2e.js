describe('Google Search', () => {
    it('should open Google and check title', async () => {
        await browser.url('https://google.com');
        await expect(browser).toHaveTitleContaining('Google');
    });
});
