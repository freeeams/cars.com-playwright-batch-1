import{Locator,Page, expect} from"@playwright/test"
export class HomepageTitle{
    titleText: Locator
constructor(page: Page){
    this.titleText = page.locator('<span>Imagine the possibilities</span>')
}
async mainTitleVisibility(){
    await expect(this.titleText).toHaveText('Imagine the possibilities')
}
}

