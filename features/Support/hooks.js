const playwright = require('@playwright/test');
const {POManager}= require('../../PageObject/POManager');
const { Before,After, AfterStep } = require('@cucumber/cucumber');
const { BeforeStep,Status} = require('@cucumber/cucumber');
Before(async function(){
    const browser = await playwright.chromium.launch({ headless: false});
     
      const context = await browser.newContext();
      this.page = await  context.newPage();
       this.poManager = new POManager(this.page);
});

After(async function(){
    console.log("I am the last to execute ");
})

BeforeStep( function(){

});

AfterStep(async function({result}){
if(result.status== Status.FAILED){
    await this.page.screenshot({path:'screenshot1.png'});
}

})